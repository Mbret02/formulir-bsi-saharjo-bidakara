(function () {
  const DATA = window.CPNS_DATA;
  const STORAGE_KEY = 'cpns_psti_ma_state_v1';
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  // State
  let activeTab = 'tryout';
  let activeFilter = 'ALL'; // ALL | TWK | TIU | TKP | WRONG
  let filteredQuestions = [];
  let currentIdx = 0;
  let answers = {}; // { [questionId]: optionIndex }
  let planDone = {}; // { [planId]: true }
  let elapsedSec = 0;
  let timerHandle = null;

  // DOM Elements
  const tabBtns = document.querySelectorAll('.tab-btn');
  const panels = {
    tryout: document.getElementById('panel-tryout'),
    materi: document.getElementById('panel-materi')
  };
  const filterChips = document.querySelectorAll('.filter-chip');
  const timerDisplay = document.getElementById('timer-display');
  const btnRetryWrong = document.getElementById('btn-retry-wrong');
  const btnShowSummary = document.getElementById('btn-show-summary');
  const btnResetQuiz = document.getElementById('btn-reset-quiz');

  const scoreTwkEl = document.getElementById('score-twk');
  const statTwkEl = document.getElementById('stat-twk');
  const scoreTiuEl = document.getElementById('score-tiu');
  const statTiuEl = document.getElementById('stat-tiu');
  const scoreTkpEl = document.getElementById('score-tkp');
  const statTkpEl = document.getElementById('stat-tkp');
  const scoreSkbEl = document.getElementById('score-skb');
  const statSkbEl = document.getElementById('stat-skb');
  const scoreTotalEl = document.getElementById('score-total');
  const statProgressEl = document.getElementById('stat-progress');

  const qCatBadge = document.getElementById('q-cat-badge');
  const qTopicBadge = document.getElementById('q-topic-badge');
  const qNumberEl = document.getElementById('q-number');
  const qTextEl = document.getElementById('q-text');
  const qVisualEl = document.getElementById('q-visual');
  const qOptionsEl = document.getElementById('q-options');

  const corrBox = document.getElementById('correction-box');
  const corrStatusPill = document.getElementById('corr-status-pill');
  const corrPointsEl = document.getElementById('corr-points');
  const corrAnswerLine = document.getElementById('corr-answer-line');
  const corrExplanation = document.getElementById('corr-explanation');
  const tkpBreakdown = document.getElementById('tkp-breakdown');

  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const numGrid = document.getElementById('num-grid');

  const summaryModal = document.getElementById('summary-modal');
  const summaryBody = document.getElementById('summary-body');

  /* ================= PERSISTENCE ================= */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.answers) answers = parsed.answers;
      if (parsed.planDone) planDone = parsed.planDone;
      if (typeof parsed.elapsedSec === 'number') elapsedSec = parsed.elapsedSec;
    } catch (_) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, planDone, elapsedSec }));
    } catch (_) {}
  }

  /* ================= EVALUATION HELPERS ================= */
  function evalQuestion(q, pickedIdx) {
    if (pickedIdx === undefined || pickedIdx === null) {
      return { answered: false, isBest: false, points: 0, bestIndex: 0 };
    }
    if (q.category === 'TKP') {
      const points = q.tkpScores[pickedIdx] || 0;
      const bestIndex = q.tkpScores.indexOf(5);
      return {
        answered: true,
        isBest: points === 5,
        points,
        bestIndex
      };
    }
    const isBest = pickedIdx === q.correctIndex;
    return {
      answered: true,
      isBest,
      points: isBest ? 5 : 0,
      bestIndex: q.correctIndex
    };
  }

  function computeStats() {
    const stats = {
      TWK: { total: 0, answered: 0, correct: 0, score: 0 },
      TIU: { total: 0, answered: 0, correct: 0, score: 0 },
      TKP: { total: 0, answered: 0, best: 0, score: 0 },
      SKB: { total: 0, answered: 0, correct: 0, score: 0 },
      wrongIds: []
    };

    DATA.questions.forEach((q) => {
      const s = stats[q.category];
      if (!s) return;
      s.total += 1;
      const picked = answers[q.id];
      const res = evalQuestion(q, picked);
      if (res.answered) {
        s.answered += 1;
        s.score += res.points;
        if (q.category === 'TKP') {
          if (res.isBest) s.best += 1;
          else stats.wrongIds.push(q.id);
        } else {
          if (res.isBest) s.correct += 1;
          else stats.wrongIds.push(q.id);
        }
      }
    });

    const totalAnswered = stats.TWK.answered + stats.TIU.answered + stats.TKP.answered + stats.SKB.answered;
    const totalSkdScore = stats.TWK.score + stats.TIU.score + stats.TKP.score;
    return { stats, totalAnswered, totalSkdScore };
  }

  function updateScoreboard() {
    const { stats, totalAnswered, totalSkdScore } = computeStats();
    scoreTwkEl.textContent = stats.TWK.score;
    statTwkEl.textContent = `${stats.TWK.correct}/${stats.TWK.total} benar`;
    scoreTiuEl.textContent = stats.TIU.score;
    statTiuEl.textContent = `${stats.TIU.correct}/${stats.TIU.total} benar`;
    scoreTkpEl.textContent = stats.TKP.score;
    statTkpEl.textContent = `${stats.TKP.answered}/${stats.TKP.total} terjawab`;
    if (scoreSkbEl) scoreSkbEl.textContent = stats.SKB.score;
    if (statSkbEl) statSkbEl.textContent = `${stats.SKB.correct}/${stats.SKB.total} benar`;
    scoreTotalEl.textContent = totalSkdScore;
    statProgressEl.textContent = `${totalAnswered}/${DATA.questions.length} dijawab`;

    if (stats.wrongIds.length > 0) {
      btnRetryWrong.hidden = false;
      btnRetryWrong.textContent = `Ulangi yang Salah (${stats.wrongIds.length})`;
    } else {
      btnRetryWrong.hidden = true;
    }
  }

  /* ================= FILTERING & RENDERING ================= */
  function applyFilter(filter) {
    activeFilter = filter;
    filterChips.forEach((c) => c.classList.toggle('is-active', c.dataset.filter === filter));

    if (filter === 'ALL') {
      filteredQuestions = DATA.questions.filter((q) => q.category !== 'SKB');
    } else if (filter === 'WRONG') {
      const { stats } = computeStats();
      filteredQuestions = DATA.questions.filter((q) => stats.wrongIds.includes(q.id));
      if (filteredQuestions.length === 0) {
        filteredQuestions = DATA.questions.filter((q) => q.category !== 'SKB');
        activeFilter = 'ALL';
        filterChips.forEach((c) => c.classList.toggle('is-active', c.dataset.filter === 'ALL'));
      }
    } else {
      filteredQuestions = DATA.questions.filter((q) => q.category === filter);
    }

    currentIdx = 0;
    renderAll();
  }

  function renderNavigator() {
    numGrid.innerHTML = '';
    filteredQuestions.forEach((q, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'num-btn';
      btn.textContent = idx + 1;
      if (idx === currentIdx) btn.classList.add('is-current');

      const res = evalQuestion(q, answers[q.id]);
      if (res.answered) {
        btn.classList.add(res.isBest ? 'is-correct' : 'is-wrong');
      }

      btn.addEventListener('click', () => {
        currentIdx = idx;
        renderQuestion();
        renderNavigator();
      });
      numGrid.appendChild(btn);
    });
  }

  function renderQuestion() {
    const q = filteredQuestions[currentIdx];
    if (!q) return;

    qCatBadge.textContent = q.category === 'SKB' ? 'SKB PSTI' : q.category;
    qTopicBadge.textContent = q.topic;
    qNumberEl.textContent = `Soal ${currentIdx + 1} dari ${filteredQuestions.length}`;
    qTextEl.textContent = q.question;

    if (qVisualEl) {
      if (q.svg) {
        qVisualEl.innerHTML = q.svg;
        qVisualEl.hidden = false;
      } else {
        qVisualEl.innerHTML = '';
        qVisualEl.hidden = true;
      }
    }

    const picked = answers[q.id];
    const res = evalQuestion(q, picked);

    qOptionsEl.innerHTML = '';
    q.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'opt-btn';

      let tagHtml = '';
      if (res.answered) {
        btn.disabled = true;
        if (idx === res.bestIndex) {
          btn.classList.add('is-correct');
          tagHtml = q.category === 'TKP'
            ? '<span class="opt-tag">Paling Tepat (Skor 5)</span>'
            : '<span class="opt-tag">Jawaban Benar (+5)</span>';
        } else if (idx === picked && !res.isBest) {
          btn.classList.add('is-wrong');
          tagHtml = q.category === 'TKP'
            ? `<span class="opt-tag">Kurang Tepat (Skor ${res.points})</span>`
            : '<span class="opt-tag">Jawaban Anda Salah</span>';
        } else {
          btn.classList.add('is-dim');
        }
      }

      btn.innerHTML = `
        <span class="opt-letter">${LETTERS[idx]}</span>
        <span class="opt-content">${optText}</span>
        ${tagHtml}
      `;

      btn.addEventListener('click', () => {
        if (answers[q.id] !== undefined) return;
        answers[q.id] = idx;
        saveState();
        updateScoreboard();
        renderQuestion();
        renderNavigator();
      });

      qOptionsEl.appendChild(btn);
    });

    // Render instant correction box
    if (res.answered) {
      corrBox.hidden = false;
      corrBox.classList.remove('is-correct-box', 'is-wrong-box');
      corrBox.classList.add(res.isBest ? 'is-correct-box' : 'is-wrong-box');

      if (q.category === 'TKP') {
        corrStatusPill.textContent = res.isBest
          ? 'Paling Tepat!'
          : `Kurang Tepat — Pilihan Anda bernilai ${res.points} dari 5`;
        corrPointsEl.textContent = `+${res.points} Poin`;
        corrAnswerLine.textContent = res.isBest
          ? `Anda memilih opsi paling tepat: ${LETTERS[res.bestIndex]}.`
          : `Koreksi: Jawaban paling tepat bernilai 5 adalah ${LETTERS[res.bestIndex]} ("${q.options[res.bestIndex]}").`;

        tkpBreakdown.hidden = false;
        tkpBreakdown.innerHTML = q.tkpScores
          .map((sc, i) => {
            const cls = [
              'tkp-chip',
              sc === 5 ? 'is-best' : '',
              i === picked ? 'is-picked' : ''
            ].filter(Boolean).join(' ');
            return `<span class="${cls}">${LETTERS[i]}: Skor ${sc}${i === picked ? ' (Pilihan Anda)' : ''}</span>`;
          })
          .join('');
      } else {
        corrStatusPill.textContent = res.isBest ? 'Jawaban Benar!' : 'Jawaban Salah!';
        corrPointsEl.textContent = res.isBest ? '+5 Poin' : '0 Poin';
        corrAnswerLine.textContent = res.isBest
          ? `Tepat! Jawaban benar adalah ${LETTERS[res.bestIndex]}.`
          : `Koreksi: Anda memilih ${LETTERS[picked]} (Salah). Jawaban yang benar adalah ${LETTERS[res.bestIndex]}.`;
        tkpBreakdown.hidden = true;
        tkpBreakdown.innerHTML = '';
      }

      corrExplanation.textContent = q.explanation;
    } else {
      corrBox.hidden = true;
    }

    btnPrev.disabled = currentIdx === 0;
    btnNext.disabled = currentIdx === filteredQuestions.length - 1;
  }

  function renderAll() {
    updateScoreboard();
    renderQuestion();
    renderNavigator();
  }

  /* ================= TIMER ================= */
  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function startTimer() {
    timerDisplay.textContent = formatTime(elapsedSec);
    clearInterval(timerHandle);
    timerHandle = setInterval(() => {
      if (activeTab !== 'tryout') return;
      elapsedSec += 1;
      timerDisplay.textContent = formatTime(elapsedSec);
      if (elapsedSec % 5 === 0) saveState();
    }, 1000);
  }

  /* ================= MATERI & 30-DAY PLAN ================= */
  function renderMateri() {
    const prioGrid = document.getElementById('priority-grid');
    prioGrid.innerHTML = DATA.priorities.map((p) => `
      <div class="prio-card">
        <div class="prio-pct">${p.pct}%</div>
        <div class="prio-title">${p.title}</div>
        <div class="prio-bar"><span style="width:${p.pct}%"></span></div>
      </div>
    `).join('');

    const modGrid = document.getElementById('modules-grid');
    modGrid.innerHTML = DATA.modules.map((m) => `
      <div class="mod-card">
        <div class="mod-head">
          <div class="mod-title">${m.title}</div>
          <span class="mod-tag">${m.tag}</span>
        </div>
        <ul class="mod-list">
          ${m.items.map((it) => `<li>${it}</li>`).join('')}
        </ul>
      </div>
    `).join('');

    renderPlan();
  }

  function renderPlan() {
    const listEl = document.getElementById('plan-list');
    let doneCount = 0;
    listEl.innerHTML = '';

    DATA.studyPlan.forEach((item) => {
      const checked = !!planDone[item.id];
      if (checked) doneCount += 1;
      const row = document.createElement('label');
      row.className = `plan-item${checked ? ' is-done' : ''}`;
      row.innerHTML = `
        <input type="checkbox" ${checked ? 'checked' : ''} />
        <span class="plan-day">${item.days}</span>
        <span class="plan-topic">${item.topic}</span>
      `;
      row.querySelector('input').addEventListener('change', (e) => {
        planDone[item.id] = e.target.checked;
        saveState();
        renderPlan();
      });
      listEl.appendChild(row);
    });

    const pct = Math.round((doneCount / DATA.studyPlan.length) * 100);
    document.getElementById('plan-progress-text').textContent = `${doneCount} / ${DATA.studyPlan.length} Topik (${pct}%)`;
    document.getElementById('plan-progress-fill').style.width = `${pct}%`;
  }

  /* ================= SUMMARY MODAL ================= */
  function openSummary() {
    const { stats, totalAnswered, totalSkdScore } = computeStats();
    summaryBody.innerHTML = `
      <div class="sum-row"><span>TWK (${stats.TWK.correct}/${stats.TWK.total} benar)</span><span>${stats.TWK.score} / ${stats.TWK.total * 5}</span></div>
      <div class="sum-row"><span>TIU (${stats.TIU.correct}/${stats.TIU.total} benar)</span><span>${stats.TIU.score} / ${stats.TIU.total * 5}</span></div>
      <div class="sum-row"><span>TKP (${stats.TKP.best}/${stats.TKP.total} skor 5)</span><span>${stats.TKP.score} / ${stats.TKP.total * 5}</span></div>
      <div class="sum-row"><span>SKB PSTI (${stats.SKB.correct}/${stats.SKB.total} benar)</span><span>${stats.SKB.score} / ${stats.SKB.total * 5}</span></div>
      <div class="sum-row" style="background:#0b4634; color:#ffffff;"><span>Total Skor SKD (${totalAnswered}/${DATA.questions.length} dijawab)</span><span style="color:#f0b83a;">${totalSkdScore}</span></div>
      <p style="font-size:12.5px; color:#52635d;">
        Jumlah soal yang masih salah / belum skor maksimal: <strong>${stats.wrongIds.length} soal</strong>.
        Gunakan tombol <strong>Ulangi Soal yang Salah</strong> untuk mengoreksi dan mengulang hanya bagian yang keliru.
      </p>
    `;
    document.getElementById('btn-modal-retry-wrong').hidden = stats.wrongIds.length === 0;
    summaryModal.hidden = false;
  }

  /* ================= EVENTS ================= */
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab;
      tabBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      Object.entries(panels).forEach(([k, el]) => {
        const on = k === activeTab;
        el.classList.toggle('is-active', on);
        el.hidden = !on;
      });
    });
  });

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => applyFilter(chip.dataset.filter));
  });

  btnPrev.addEventListener('click', () => {
    if (currentIdx > 0) {
      currentIdx -= 1;
      renderQuestion();
      renderNavigator();
    }
  });

  btnNext.addEventListener('click', () => {
    if (currentIdx < filteredQuestions.length - 1) {
      currentIdx += 1;
      renderQuestion();
      renderNavigator();
    }
  });

  btnRetryWrong.addEventListener('click', () => {
    const { stats } = computeStats();
    if (!stats.wrongIds.length) return;
    stats.wrongIds.forEach((id) => delete answers[id]);
    saveState();
    filteredQuestions = DATA.questions.filter((q) => stats.wrongIds.includes(q.id));
    activeFilter = 'WRONG';
    filterChips.forEach((c) => c.classList.remove('is-active'));
    currentIdx = 0;
    renderAll();
  });

  btnResetQuiz.addEventListener('click', () => {
    if (!confirm('Reset seluruh jawaban dan ulangi Tryout SKD dari awal?')) return;
    answers = {};
    elapsedSec = 0;
    saveState();
    applyFilter('ALL');
  });

  btnShowSummary.addEventListener('click', openSummary);
  document.getElementById('btn-close-summary').addEventListener('click', () => { summaryModal.hidden = true; });
  document.getElementById('btn-modal-ok').addEventListener('click', () => { summaryModal.hidden = true; });
  document.getElementById('btn-modal-retry-wrong').addEventListener('click', () => {
    summaryModal.hidden = true;
    btnRetryWrong.click();
  });
  summaryModal.addEventListener('click', (e) => {
    if (e.target === summaryModal) summaryModal.hidden = true;
  });

  // Init
  loadState();
  renderMateri();
  applyFilter('ALL');
  startTimer();
})();
