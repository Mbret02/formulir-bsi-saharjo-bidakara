(() => {
  'use strict';

  const STORAGE_KEY = 'bsi_saharjo_bidakara_jadwal_v1';

  const ROLES = [
    {
      key: 'mc',
      order: 1,
      label: 'MC',
      fullTitle: 'MC (Pembawa Acara)',
      duration: '± 2–3 menit',
      noteLabel: '',
      placeholder: 'Pembukaan, salam, dan memandu jalannya briefing pagi.',
    },
    {
      key: 'doa',
      order: 2,
      label: 'Pembaca Doa',
      fullTitle: 'Pembaca Doa',
      duration: '± 3–5 menit',
      noteLabel: '',
      placeholder: 'Memimpin doa pembuka kerja agar aktivitas hari ini diberkahi.',
    },
    {
      key: 'quran',
      order: 3,
      label: 'Baca Quran',
      fullTitle: 'Baca Quran (Tilawah)',
      duration: '± 5–7 menit',
      noteLabel: 'Surat / Ayat',
      placeholder: 'Tilawah Al-Qur’an bersama atau perwakilan petugas.',
    },
    {
      key: 'tausiah',
      order: 4,
      label: 'Tausiah',
      fullTitle: 'Tausiah',
      duration: '± 7–10 menit',
      noteLabel: 'Tema',
      placeholder: 'Penyampaian pesan kebaikan, nilai islami, dan motivasi kerja.',
    },
    {
      key: 'yelyel',
      order: 5,
      label: 'Yel-yel',
      fullTitle: 'Yel-yel',
      duration: '± 2–3 menit',
      noteLabel: 'Keterangan',
      placeholder: 'Sesi semangat penutup bersama seluruh pegawai di akhir kegiatan.',
    },
  ];

  const DEFAULT_STAFF = [
    { id: 's1', name: 'Hendra Wijaya', role: 'Branch Manager' },
    { id: 's2', name: 'Siti Rahmawati', role: 'Branch Operation & Service Manager' },
    { id: 's3', name: 'Ahmad Fauzi', role: 'Customer Service' },
    { id: 's4', name: 'Nadia Putri', role: 'Customer Service' },
    { id: 's5', name: 'Rizky Pratama', role: 'Teller' },
    { id: 's6', name: 'Dewi Lestari', role: 'Teller' },
    { id: 's7', name: 'Fajar Nugroho', role: 'Relationship Manager' },
    { id: 's8', name: 'Aulia Rahman', role: 'Sales / Marketing' },
    { id: 's9', name: 'Budi Santoso', role: 'Back Office / Admin' },
    { id: 's10', name: 'M. Iqbal Hakim', role: 'Security / Pramubakti' },
  ];

  const DEFAULT_GUIDES = {
    mc: [
      '1. Salam pembuka: Assalamu’alaikum Warahmatullahi Wabarakatuh.',
      '2. Sapa pimpinan dan seluruh Insan BSI Saharjo Bidakara.',
      '3. Sampaikan susunan kegiatan pagi hari ini:',
      '   • Pembacaan Doa',
      '   • Baca Quran (Tilawah)',
      '   • Tausiah Singkat',
      '   • Yel-yel Semangat Pagi (penutup)',
      '4. Persilakan petugas berikutnya sesuai jadwal.',
    ].join('\n'),
    doa: 'Catatan tambahan doa cabang: memohon kelancaran layanan nasabah, keberkahan target, kesehatan seluruh tim, serta keselamatan dalam bertugas.',
    quran: [
      '• Sebelum membaca, diawali dengan Ta’awudz dan Basmalah.',
      '• Membaca 5–10 ayat secara tartil (melanjutkan bacaan hari sebelumnya).',
      '• Usulan ayat pilihan: QS. Al-Mulk, QS. Al-Waqi’ah, QS. Ar-Rahman, atau Juz 30.',
      '• Ditutup dengan membaca: Sadaqallahul ‘azim.',
    ].join('\n'),
    tausiah: [
      '• Durasi ringkas 5–10 menit agar tidak melewati jam layanan.',
      '• Usulan tema: Amanah & Integritas, Pelayanan Prima (Service Excellence), Syukur & Keikhlasan, Kerja Sama Tim, dan Nilai AKHLAK.',
      '• Tutup dengan kalimat motivasi singkat dan salam.',
    ].join('\n'),
    yelyel: [
      'Pemimpin: "Selamat pagi, BSI Saharjo Bidakara!"',
      'Semua: "Pagi, pagi, pagi! Luar biasa! Berkah, Berkah, Berkah!"',
      '',
      'Pemimpin: "Siapa kita?"',
      'Semua: "Insan BSI! Amanah, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif!"',
      '',
      'Pemimpin: "Layanan hari ini?"',
      'Semua: "Terbaik, Cepat, Ramah, Syariah! Bismillah, SIAP MELAYANI!"',
    ].join('\n'),
  };

  const SAMPLE_QURAN_NOTES = [
    'QS. Al-Fatihah & Al-Baqarah 1–5',
    'QS. Al-Mulk 1–10',
    'QS. Ar-Rahman 1–16',
    'QS. Luqman 12–19',
    'QS. Al-Asr & Al-Insyirah',
  ];

  const SAMPLE_TAUSIAH_NOTES = [
    'Niat Bekerja sebagai Ibadah',
    'Amanah & Kejujuran Melayani Nasabah',
    'Menjaga Keharmonisan & Kerja Sama Tim',
    'Keutamaan Bersyukur di Pagi Hari',
    'Semangat Melayani dengan Senyum & Ikhlas',
  ];

  const SAMPLE_YELYEL_NOTES = [
    'Yel-yel BSI & AKHLAK',
    'Yel-yel Semangat Pagi Cabang',
    'Yel-yel Service Excellence',
    'Yel-yel Kompak Saharjo Bidakara',
    'Yel-yel Penutup Jumat Berkah',
  ];

  // ============== DATE HELPERS ==============
  const DAY_NAMES = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const MONTH_NAMES = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ];

  function toDateKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function parseDateKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function formatFullDate(date) {
    return `${DAY_NAMES[date.getDay()]}, ${date.getDate()} ${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}`;
  }

  function formatShortDate(date) {
    return `${date.getDate()} ${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}`;
  }

  function getNearestWorkday(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    if (d.getDay() === 6) d.setDate(d.getDate() + 2); // Saturday -> Monday
    if (d.getDay() === 0) d.setDate(d.getDate() + 1); // Sunday -> Monday
    return d;
  }

  function getMondayOfWeek(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const day = d.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    d.setDate(d.getDate() + diff);
    return d;
  }

  function getWeekWorkdays(mondayDate) {
    const days = [];
    for (let i = 0; i < 5; i += 1) {
      const d = new Date(mondayDate);
      d.setDate(mondayDate.getDate() + i);
      days.push(d);
    }
    return days;
  }

  function shiftWorkday(date, delta) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    let remaining = Math.abs(delta);
    const step = delta >= 0 ? 1 : -1;
    while (remaining > 0) {
      d.setDate(d.getDate() + step);
      if (d.getDay() !== 0 && d.getDay() !== 6) remaining -= 1;
    }
    return d;
  }

  function formatTimeDot(hhmm) {
    return (hhmm || '07:30').replace(':', '.');
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getInitials(name) {
    const parts = String(name || '?').trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  // ============== STATE & STORAGE ==============
  let state = loadState();
  const realToday = new Date();
  const todayKey = toDateKey(realToday);
  let selectedDate = getNearestWorkday(realToday);
  let activeWeekMonday = getMondayOfWeek(selectedDate);
  let activeCalendarYear = selectedDate.getFullYear();
  let activeCalendarMonth = selectedDate.getMonth();

  // Timer state
  let timerSeconds = 0;
  let timerInterval = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          staff: Array.isArray(parsed.staff) && parsed.staff.length ? parsed.staff : [...DEFAULT_STAFF],
          schedules: parsed.schedules && typeof parsed.schedules === 'object' ? parsed.schedules : {},
          checks: parsed.checks && typeof parsed.checks === 'object' ? parsed.checks : {},
          guides: { ...DEFAULT_GUIDES, ...(parsed.guides || {}) },
        };
      }
    } catch {
      // Fallback to default state if storage is unavailable or corrupted
    }
    return {
      staff: [...DEFAULT_STAFF],
      schedules: {},
      checks: {},
      guides: { ...DEFAULT_GUIDES },
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast('Gagal menyimpan ke penyimpanan browser.');
    }
  }

  function generateBalancedWeekSchedule(mondayDate, shuffle = false) {
    const names = state.staff.map((s) => s.name);
    const pool = names.length ? [...names] : ['Petugas 1', 'Petugas 2', 'Petugas 3', 'Petugas 4', 'Petugas 5'];
    const workdays = getWeekWorkdays(mondayDate);

    // Track how many times each person is assigned during this week for fairness
    const counts = new Map(pool.map((n) => [n, 0]));

    function pickPerson(usedToday, offsetSeed) {
      const available = pool.filter((n) => !usedToday.has(n));
      const candidates = available.length ? available : pool;
      let minCount = Infinity;
      candidates.forEach((n) => {
        const c = counts.get(n) || 0;
        if (c < minCount) minCount = c;
      });
      const leastUsed = candidates.filter((n) => (counts.get(n) || 0) === minCount);
      const idx = shuffle
        ? Math.floor(Math.random() * leastUsed.length)
        : offsetSeed % leastUsed.length;
      const chosen = leastUsed[idx];
      counts.set(chosen, (counts.get(chosen) || 0) + 1);
      usedToday.add(chosen);
      return chosen;
    }

    workdays.forEach((day, dayIdx) => {
      const key = toDateKey(day);
      const usedToday = new Set();
      state.schedules[key] = {
        timeStart: '07:30',
        timeEnd: '08:00',
        mc: pickPerson(usedToday, dayIdx),
        doa: pickPerson(usedToday, dayIdx + 1),
        quran: pickPerson(usedToday, dayIdx + 2),
        quranNote: SAMPLE_QURAN_NOTES[dayIdx % SAMPLE_QURAN_NOTES.length],
        tausiah: pickPerson(usedToday, dayIdx + 3),
        tausiahNote: SAMPLE_TAUSIAH_NOTES[dayIdx % SAMPLE_TAUSIAH_NOTES.length],
        yelyel: pickPerson(usedToday, dayIdx + 4),
        yelyelNote: SAMPLE_YELYEL_NOTES[dayIdx % SAMPLE_YELYEL_NOTES.length],
      };
    });
  }

  function ensureWeekExists(mondayDate) {
    const workdays = getWeekWorkdays(mondayDate);
    const anyMissing = workdays.some((d) => !state.schedules[toDateKey(d)]);
    if (anyMissing) {
      const missingOnly = [];
      workdays.forEach((d) => {
        if (!state.schedules[toDateKey(d)]) missingOnly.push(d);
      });
      if (missingOnly.length === 5) {
        generateBalancedWeekSchedule(mondayDate, false);
        saveState();
      } else {
        missingOnly.forEach((d, idx) => {
          const names = state.staff.map((s) => s.name);
          const pick = (i) => (names.length ? names[(idx * 2 + i) % names.length] : 'Belum ditentukan');
          state.schedules[toDateKey(d)] = {
            timeStart: '07:30',
            timeEnd: '08:00',
            mc: pick(0),
            doa: pick(1),
            quran: pick(2),
            quranNote: SAMPLE_QURAN_NOTES[d.getDay() - 1] || '',
            tausiah: pick(3),
            tausiahNote: SAMPLE_TAUSIAH_NOTES[d.getDay() - 1] || '',
            yelyel: pick(4),
            yelyelNote: SAMPLE_YELYEL_NOTES[d.getDay() - 1] || '',
          };
        });
        saveState();
      }
    }
  }

  function getScheduleForDate(date) {
    const mon = getMondayOfWeek(date);
    ensureWeekExists(mon);
    return state.schedules[toDateKey(date)];
  }

  function getChecksForDate(dateKey) {
    if (!state.checks[dateKey]) {
      state.checks[dateKey] = {};
    }
    return state.checks[dateKey];
  }

  // ============== TOAST ==============
  function showToast(message) {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2600);
  }

  // ============== LIVE CLOCK ==============
  function updateClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    const timeStr = `${h}:${m}:${s}`;

    const liveTimeEl = document.getElementById('live-time');
    const liveDateEl = document.getElementById('live-date');
    const presClockEl = document.getElementById('pres-clock');

    if (liveTimeEl) liveTimeEl.textContent = timeStr;
    if (liveDateEl) liveDateEl.textContent = formatFullDate(now);
    if (presClockEl) presClockEl.textContent = timeStr;
  }

  // ============== RENDER: TODAY VIEW ==============
  function renderTodayView() {
    const dateKey = toDateKey(selectedDate);
    const sched = getScheduleForDate(selectedDate);
    const checks = getChecksForDate(dateKey);

    const badgeEl = document.getElementById('hero-day-badge');
    const timeBadgeEl = document.getElementById('hero-time-badge');
    const titleEl = document.getElementById('hero-title');
    const subtitleEl = document.getElementById('hero-date-subtitle');

    const isActualToday = dateKey === todayKey;
    const isWeekendNow = realToday.getDay() === 0 || realToday.getDay() === 6;
    const nearestKey = toDateKey(getNearestWorkday(realToday));

    if (isActualToday) {
      badgeEl.textContent = 'Hari Ini';
    } else if (isWeekendNow && dateKey === nearestKey) {
      badgeEl.textContent = 'Hari Kerja Berikutnya';
    } else {
      badgeEl.textContent = DAY_NAMES[selectedDate.getDay()];
    }

    timeBadgeEl.textContent = `${formatTimeDot(sched.timeStart)} – ${formatTimeDot(sched.timeEnd)} WIB`;
    titleEl.textContent = formatFullDate(selectedDate);
    subtitleEl.textContent = isWeekendNow && dateKey === nearestKey
      ? 'Akhir pekan ini libur. Berikut pratinjau jadwal doa pagi & briefing hari kerja berikutnya.'
      : 'Assalamu’alaikum Wr. Wb. — Mari awali pekerjaan dengan doa, tilawah, tausiah, dan yel-yel semangat pagi.';

    const doneCount = ROLES.filter((r) => Boolean(checks[r.key])).length;
    document.getElementById('progress-text').textContent = `${doneCount} / ${ROLES.length}`;
    document.getElementById('progress-bar-fill').style.width = `${(doneCount / ROLES.length) * 100}%`;

    const container = document.getElementById('today-schedule-cards');
    container.innerHTML = ROLES.map((role) => {
      const person = (sched[role.key] || '').trim();
      const isEmpty = !person;
      const noteKey = `${role.key}Note`;
      const note = sched[noteKey] || '';
      const isDone = Boolean(checks[role.key]);
      const staffObj = !isEmpty
        ? state.staff.find((s) => s.name.toLowerCase() === person.toLowerCase())
        : null;
      const staffDiv = staffObj ? staffObj.role : '';

      let detailHtml = escapeHtml(role.placeholder);
      if (isEmpty) {
        detailHtml = 'Klik ikon pensil untuk menambahkan petugas pada sesi ini.';
      } else if (note) {
        detailHtml = `${role.noteLabel ? `<strong>${escapeHtml(role.noteLabel)}:</strong> ` : ''}${escapeHtml(note)}`;
      } else if (staffDiv) {
        detailHtml = `<strong>${escapeHtml(staffDiv)}</strong> — ${escapeHtml(role.placeholder)}`;
      }

      return `
        <article class="role-card ${isDone ? 'is-done' : ''}" data-role="${role.key}" id="card-role-${role.key}">
          <div class="role-step-wrap">
            <span class="step-badge role-${role.key}">${role.order}</span>
          </div>
          <div class="role-body">
            <div class="role-info-top">
              <span class="role-tag ${role.key}">${escapeHtml(role.fullTitle)}</span>
              <span class="role-duration">${escapeHtml(role.duration)}</span>
            </div>
            <h4 class="role-person-name ${isEmpty ? 'is-empty' : ''}">${isEmpty ? 'Belum diisi' : escapeHtml(person)}</h4>
            <p class="role-detail">${detailHtml}</p>
          </div>
          <div class="role-actions">
            <button
              type="button"
              class="role-mini-btn edit"
              data-quick-edit="${role.key}"
              title="Tambah atau edit petugas ${escapeHtml(role.label)}"
              aria-label="Edit ${escapeHtml(role.label)}"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>
            </button>
            ${!isEmpty ? `
            <button
              type="button"
              class="role-mini-btn clear"
              data-quick-clear="${role.key}"
              title="Hapus petugas dari sesi ${escapeHtml(role.label)}"
              aria-label="Hapus ${escapeHtml(role.label)}"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>
            </button>
            ` : ''}
            <button
              type="button"
              class="check-toggle ${isDone ? 'is-checked' : ''}"
              data-toggle-check="${role.key}"
              aria-pressed="${isDone}"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>${isDone ? 'Selesai' : 'Tandai Selesai'}</span>
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  // ============== RENDER: WEEKLY TABLE ==============
  function renderWeeklyView() {
    ensureWeekExists(activeWeekMonday);
    const workdays = getWeekWorkdays(activeWeekMonday);
    const startLabel = formatShortDate(workdays[0]);
    const endLabel = formatShortDate(workdays[4]);
    const rangeText = `${startLabel} – ${endLabel}`;

    document.getElementById('weekly-range-label').textContent = `Periode: ${rangeText}`;
    document.getElementById('print-week-label').textContent = `Periode: ${rangeText}`;

    const tbody = document.getElementById('weekly-table-body');
    const renderCell = (name, note) => {
      const cleanName = (name || '').trim();
      return `
        <span class="cell-person ${cleanName ? '' : 'is-empty'}">${cleanName ? escapeHtml(cleanName) : 'Belum diisi'}</span>
        ${note ? `<span class="cell-note">${escapeHtml(note)}</span>` : ''}
      `;
    };

    tbody.innerHTML = workdays.map((day) => {
      const key = toDateKey(day);
      const sched = state.schedules[key];
      const isTodayRow = key === todayKey || (
        (realToday.getDay() === 0 || realToday.getDay() === 6) &&
        key === toDateKey(getNearestWorkday(realToday))
      );
      const badgeText = key === todayKey ? 'Hari Ini' : 'Berikutnya';

      return `
        <tr class="${isTodayRow ? 'is-today-row' : ''}">
          <td>
            <div class="day-cell-name">
              <span>${DAY_NAMES[day.getDay()]}</span>
              ${isTodayRow ? `<span class="today-dot">${badgeText}</span>` : ''}
            </div>
            <div class="day-cell-date">${formatShortDate(day)}</div>
            <div class="day-cell-time">${formatTimeDot(sched.timeStart)}–${formatTimeDot(sched.timeEnd)} WIB</div>
          </td>
          <td>${renderCell(sched.mc, '')}</td>
          <td>${renderCell(sched.doa, '')}</td>
          <td>${renderCell(sched.quran, sched.quranNote)}</td>
          <td>${renderCell(sched.tausiah, sched.tausiahNote)}</td>
          <td>${renderCell(sched.yelyel, sched.yelyelNote)}</td>
          <td class="no-print">
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button class="btn btn-outline btn-sm" data-open-day="${key}" title="Lihat di tab Hari Ini">Lihat</button>
              <button class="btn btn-secondary btn-sm" data-edit-day="${key}" title="Edit jadwal hari ini">Edit</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  // ============== RENDER: MONTHLY CALENDAR ==============
  function countFilledRoles(sched) {
    if (!sched || typeof sched !== 'object') return 0;
    return ROLES.filter((r) => Boolean((sched[r.key] || '').trim())).length;
  }

  function renderCalendarDetail() {
    const key = toDateKey(selectedDate);
    const dayOfWeek = selectedDate.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const isActualToday = key === todayKey;
    const sched = state.schedules[key] || null;

    const badgeEl = document.getElementById('cal-detail-badge');
    badgeEl.className = 'cal-detail-badge';
    if (isActualToday) {
      badgeEl.textContent = 'Hari Ini';
      badgeEl.classList.add('is-today');
    } else if (isWeekend) {
      badgeEl.textContent = 'Akhir Pekan';
      badgeEl.classList.add('is-weekend');
    } else {
      badgeEl.textContent = DAY_NAMES[dayOfWeek];
    }

    document.getElementById('cal-detail-date').textContent = formatFullDate(selectedDate);
    document.getElementById('cal-detail-time').textContent = sched
      ? `${formatTimeDot(sched.timeStart)} – ${formatTimeDot(sched.timeEnd)} WIB`
      : isWeekend
        ? 'Tidak ada jadwal rutin (bisa ditambah manual)'
        : '07.30 – 08.00 WIB (belum dijadwalkan)';

    const listEl = document.getElementById('cal-detail-list');
    listEl.innerHTML = ROLES.map((role) => {
      const person = sched ? (sched[role.key] || '').trim() : '';
      const note = sched ? (sched[`${role.key}Note`] || '').trim() : '';
      return `
        <div class="cal-detail-item">
          <span class="step-badge step-badge-sm role-${role.key}">${role.order}</span>
          <div style="min-width:0;">
            <div class="cal-detail-role">${escapeHtml(role.label)}</div>
            <div class="cal-detail-person ${person ? '' : 'is-empty'}">${person ? escapeHtml(person) : 'Belum diisi'}</div>
            ${note ? `<div class="cal-detail-note">${escapeHtml(note)}</div>` : ''}
          </div>
        </div>
      `;
    }).join('');
  }

  function renderCalendarView() {
    const titleEl = document.getElementById('cal-month-title');
    titleEl.textContent = `${MONTH_NAMES[activeCalendarMonth]} ${activeCalendarYear}`;

    const firstDay = new Date(activeCalendarYear, activeCalendarMonth, 1);
    // Convert JS Sunday=0..Saturday=6 into Monday=0..Sunday=6
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(activeCalendarYear, activeCalendarMonth + 1, 0).getDate();
    const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;
    const selectedKey = toDateKey(selectedDate);

    const cellsHtml = [];
    for (let i = 0; i < totalCells; i += 1) {
      const cellDate = new Date(activeCalendarYear, activeCalendarMonth, 1 - startOffset + i);
      const cellKey = toDateKey(cellDate);
      const isCurrentMonth = cellDate.getMonth() === activeCalendarMonth;
      const dow = cellDate.getDay();
      const isWeekend = dow === 0 || dow === 6;
      const isToday = cellKey === todayKey;
      const isSelected = cellKey === selectedKey;

      const sched = state.schedules[cellKey] || null;
      const filled = countFilledRoles(sched);
      const statusClass = filled === ROLES.length
        ? 'is-full'
        : filled > 0
          ? 'is-partial'
          : 'is-empty';

      const classes = [
        'cal-cell',
        !isCurrentMonth ? 'is-other-month' : '',
        isWeekend ? 'is-weekend' : '',
        isToday ? 'is-today' : '',
        isSelected ? 'is-selected' : '',
      ].filter(Boolean).join(' ');

      const previewName = sched && (sched.mc || sched.doa || sched.quran || sched.tausiah || sched.yelyel || '').trim();

      cellsHtml.push(`
        <button
          type="button"
          class="${classes}"
          data-cal-date="${cellKey}"
          aria-label="${escapeHtml(formatFullDate(cellDate))}"
          aria-pressed="${isSelected}"
        >
          <div class="cal-cell-top">
            <span class="cal-day-num">${cellDate.getDate()}</span>
            ${(!isWeekend || filled > 0) ? `<span class="cal-status-dot ${statusClass}"></span>` : ''}
          </div>
          <div class="cal-cell-meta">
            ${isWeekend && filled === 0
              ? '<span class="cal-weekend-label">Libur</span>'
              : `
                <span class="cal-pill-count ${statusClass}">${filled}/5 terisi</span>
                ${previewName ? `<span class="cal-preview-name">${escapeHtml(previewName)}</span>` : ''}
              `}
          </div>
        </button>
      `);
    }

    document.getElementById('calendar-grid').innerHTML = cellsHtml.join('');
    renderCalendarDetail();
  }

  // ============== RENDER: STAFF VIEW ==============
  function renderStaffView() {
    const query = (document.getElementById('staff-search').value || '').trim().toLowerCase();
    const filtered = state.staff.filter(
      (s) => s.name.toLowerCase().includes(query) || s.role.toLowerCase().includes(query),
    );

    document.getElementById('staff-count').textContent = state.staff.length;

    const listEl = document.getElementById('staff-list');
    if (!filtered.length) {
      listEl.innerHTML = `<p class="muted-small" style="grid-column:1/-1;">Tidak ada petugas yang cocok dengan pencarian.</p>`;
    } else {
      listEl.innerHTML = filtered.map((person) => `
        <div class="staff-item">
          <div class="staff-item-main">
            <span class="staff-avatar">${escapeHtml(getInitials(person.name))}</span>
            <div class="staff-meta">
              <div class="staff-name" title="${escapeHtml(person.name)}">${escapeHtml(person.name)}</div>
              <div class="staff-role-text" title="${escapeHtml(person.role)}">${escapeHtml(person.role)}</div>
            </div>
          </div>
          <div class="staff-actions">
            <button type="button" class="btn-staff-icon is-edit" data-edit-staff="${escapeHtml(person.id)}" title="Edit ${escapeHtml(person.name)}" aria-label="Edit ${escapeHtml(person.name)}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>
            </button>
            <button type="button" class="btn-staff-icon is-delete" data-remove-staff="${escapeHtml(person.id)}" title="Hapus ${escapeHtml(person.name)}" aria-label="Hapus ${escapeHtml(person.name)}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>
            </button>
          </div>
        </div>
      `).join('');
    }

    const datalist = document.getElementById('staff-datalist');
    datalist.innerHTML = state.staff
      .map((s) => `<option value="${escapeHtml(s.name)}">${escapeHtml(s.role)}</option>`)
      .join('');
  }

  function startEditStaff(id) {
    const person = state.staff.find((s) => s.id === id);
    if (!person) return;

    document.getElementById('staff-edit-id').value = person.id;
    document.getElementById('staff-name').value = person.name;
    document.getElementById('staff-role').value = person.role;
    document.getElementById('staff-form-title').textContent = 'Edit Data Petugas';
    document.getElementById('staff-edit-badge').hidden = false;
    document.getElementById('staff-sync-wrap').hidden = false;
    document.getElementById('staff-sync-schedules').checked = true;
    document.getElementById('btn-staff-submit').textContent = 'Simpan Perubahan';
    document.getElementById('btn-staff-cancel-edit').hidden = false;
    document.getElementById('staff-form-card').classList.add('is-editing');
    document.getElementById('staff-name').focus();
    document.getElementById('staff-form-card').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function resetStaffForm() {
    document.getElementById('staff-edit-id').value = '';
    document.getElementById('staff-name').value = '';
    document.getElementById('staff-role').selectedIndex = 0;
    document.getElementById('staff-form-title').textContent = 'Tambah Petugas Baru';
    document.getElementById('staff-edit-badge').hidden = true;
    document.getElementById('staff-sync-wrap').hidden = true;
    document.getElementById('btn-staff-submit').textContent = 'Tambah ke Daftar';
    document.getElementById('btn-staff-cancel-edit').hidden = true;
    document.getElementById('staff-form-card').classList.remove('is-editing');
  }

  function replaceNameInSchedules(oldName, newName) {
    const oldLower = oldName.trim().toLowerCase();
    let updatedCount = 0;
    Object.values(state.schedules).forEach((sched) => {
      if (!sched || typeof sched !== 'object') return;
      ROLES.forEach((role) => {
        if ((sched[role.key] || '').trim().toLowerCase() === oldLower) {
          sched[role.key] = newName;
          updatedCount += 1;
        }
      });
    });
    return updatedCount;
  }

  function ensureNamesInStaff(names) {
    let added = 0;
    names.forEach((raw) => {
      const clean = (raw || '').trim();
      if (!clean) return;
      const exists = state.staff.some((s) => s.name.toLowerCase() === clean.toLowerCase());
      if (!exists) {
        state.staff.push({
          id: `s_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
          name: clean,
          role: 'Pegawai',
        });
        added += 1;
      }
    });
    return added;
  }

  // ============== RENDER: GUIDES VIEW ==============
  function renderGuidesView() {
    document.getElementById('guide-mc').value = state.guides.mc || '';
    document.getElementById('guide-doa').value = state.guides.doa || '';
    document.getElementById('guide-quran').value = state.guides.quran || '';
    document.getElementById('guide-tausiah').value = state.guides.tausiah || '';
    document.getElementById('guide-yelyel').value = state.guides.yelyel || '';
  }

  // ============== MODAL EDIT ==============
  function openEditModal(dateKey, focusRole = 'mc') {
    const d = parseDateKey(dateKey);
    const sched = getScheduleForDate(d);

    document.getElementById('edit-date-key').value = dateKey;
    document.getElementById('modal-edit-title').textContent = `Edit Jadwal — ${formatFullDate(d)}`;
    document.getElementById('edit-time-start').value = sched.timeStart || '07:30';
    document.getElementById('edit-time-end').value = sched.timeEnd || '08:00';
    document.getElementById('edit-mc').value = sched.mc || '';
    document.getElementById('edit-doa').value = sched.doa || '';
    document.getElementById('edit-quran').value = sched.quran || '';
    document.getElementById('edit-quran-note').value = sched.quranNote || '';
    document.getElementById('edit-tausiah').value = sched.tausiah || '';
    document.getElementById('edit-tausiah-note').value = sched.tausiahNote || '';
    document.getElementById('edit-yelyel').value = sched.yelyel || '';
    document.getElementById('edit-yelyel-note').value = sched.yelyelNote || '';

    document.getElementById('modal-edit-day').hidden = false;
    const targetInput = document.getElementById(`edit-${focusRole}`) || document.getElementById('edit-mc');
    targetInput.focus();
  }

  function closeEditModal() {
    document.getElementById('modal-edit-day').hidden = true;
  }

  // ============== PRESENTATION MODE ==============
  function openPresentation() {
    const sched = getScheduleForDate(selectedDate);
    document.getElementById('pres-date').textContent = formatFullDate(selectedDate);
    document.getElementById('pres-time-range').textContent = `${formatTimeDot(sched.timeStart)} – ${formatTimeDot(sched.timeEnd)} WIB`;

    const grid = document.getElementById('presentation-grid');
    grid.innerHTML = ROLES.map((role) => {
      const person = (sched[role.key] || '').trim() || 'Belum diisi';
      const note = sched[`${role.key}Note`] || '';
      return `
        <div class="pres-card" data-role="${role.key}">
          <span class="pres-step">Urutan ${role.order}</span>
          <div class="pres-role-title">${escapeHtml(role.label)}</div>
          <div class="pres-person">${escapeHtml(person)}</div>
          <div class="pres-note">${note ? escapeHtml(note) : escapeHtml(role.duration)}</div>
        </div>
      `;
    }).join('');

    document.getElementById('presentation-overlay').hidden = false;
  }

  function closePresentation() {
    document.getElementById('presentation-overlay').hidden = true;
  }

  // ============== COPY WHATSAPP FORMAT ==============
  async function copyWhatsAppMessage() {
    const sched = getScheduleForDate(selectedDate);
    const lines = [
      'Assalamu’alaikum Wr. Wb.',
      '*Jadwal Doa Pagi & Morning Briefing*',
      'Bank BSI Saharjo Bidakara',
      `${formatFullDate(selectedDate)} | ${formatTimeDot(sched.timeStart)}–${formatTimeDot(sched.timeEnd)} WIB`,
      '',
      `1. *MC:* ${sched.mc || '-'}`,
      `2. *Pembaca Doa:* ${sched.doa || '-'}`,
      `3. *Baca Quran:* ${sched.quran || '-'}${sched.quranNote ? ` (${sched.quranNote})` : ''}`,
      `4. *Tausiah:* ${sched.tausiah || '-'}${sched.tausiahNote ? ` (Tema: ${sched.tausiahNote})` : ''}`,
      `5. *Yel-yel:* ${sched.yelyel || '-'}${sched.yelyelNote ? ` (${sched.yelyelNote})` : ''}`,
      '',
      'Mohon kehadiran seluruh petugas tepat waktu. Terima kasih.',
      'Wassalamu’alaikum Wr. Wb.',
    ];
    const text = lines.join('\n');

    try {
      await navigator.clipboard.writeText(text);
      showToast('Format jadwal berhasil disalin untuk WhatsApp!');
    } catch {
      // Fallback for file:// context where clipboard API may be restricted
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast('Format jadwal berhasil disalin untuk WhatsApp!');
      } catch {
        showToast('Tidak dapat menyalin otomatis. Silakan salin manual.');
      }
      ta.remove();
    }
  }

  // ============== STOPWATCH ==============
  function formatStopwatch(totalSec) {
    const mins = String(Math.floor(totalSec / 60)).padStart(2, '0');
    const secs = String(totalSec % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  }

  function toggleTimer() {
    const btn = document.getElementById('btn-timer-toggle');
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      btn.textContent = 'Lanjut';
    } else {
      timerInterval = setInterval(() => {
        timerSeconds += 1;
        document.getElementById('stopwatch-display').textContent = formatStopwatch(timerSeconds);
      }, 1000);
      btn.textContent = 'Jeda';
    }
  }

  function resetTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerSeconds = 0;
    document.getElementById('stopwatch-display').textContent = '00:00';
    document.getElementById('btn-timer-toggle').textContent = 'Mulai';
  }

  // ============== VIEW SWITCHING ==============
  function switchView(viewName) {
    document.querySelectorAll('.nav-tab').forEach((tab) => {
      const active = tab.dataset.view === viewName;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.view-section').forEach((sec) => {
      sec.classList.toggle('is-active', sec.id === `view-${viewName}`);
    });
  }

  // ============== EVENT BINDINGS ==============
  function bindEvents() {
    // Tabs
    document.querySelectorAll('.nav-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        switchView(tab.dataset.view);
      });
    });

    // Hero shortcut to calendar
    document.getElementById('btn-hero-open-calendar').addEventListener('click', () => {
      activeCalendarYear = selectedDate.getFullYear();
      activeCalendarMonth = selectedDate.getMonth();
      renderCalendarView();
      switchView('calendar');
    });

    // Quick jump pills for the 5 roles
    document.querySelectorAll('[data-scroll-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = document.getElementById(`card-role-${btn.dataset.scrollRole}`);
        if (!card) return;
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.add('is-highlighted');
        setTimeout(() => card.classList.remove('is-highlighted'), 1200);
      });
    });

    // Actions inside Today cards (event delegation: check, quick edit, quick clear)
    document.getElementById('today-schedule-cards').addEventListener('click', (e) => {
      const checkBtn = e.target.closest('[data-toggle-check]');
      if (checkBtn) {
        const roleKey = checkBtn.dataset.toggleCheck;
        const dateKey = toDateKey(selectedDate);
        const checks = getChecksForDate(dateKey);
        checks[roleKey] = !checks[roleKey];
        saveState();
        renderTodayView();
        return;
      }

      const editBtn = e.target.closest('[data-quick-edit]');
      if (editBtn) {
        openEditModal(toDateKey(selectedDate), editBtn.dataset.quickEdit);
        return;
      }

      const clearBtn = e.target.closest('[data-quick-clear]');
      if (clearBtn) {
        const roleKey = clearBtn.dataset.quickClear;
        const roleObj = ROLES.find((r) => r.key === roleKey);
        const dateKey = toDateKey(selectedDate);
        const sched = getScheduleForDate(selectedDate);
        const currentName = sched[roleKey] || '';
        if (!currentName) return;
        if (!confirm(`Hapus "${currentName}" dari sesi ${roleObj ? roleObj.label : roleKey}?`)) return;
        sched[roleKey] = '';
        if (`${roleKey}Note` in sched) sched[`${roleKey}Note`] = '';
        if (state.checks[dateKey]) state.checks[dateKey][roleKey] = false;
        saveState();
        renderTodayView();
        renderWeeklyView();
        renderCalendarView();
        showToast(`Petugas ${roleObj ? roleObj.label : ''} dikosongkan.`);
      }
    });

    // Day navigation
    document.getElementById('btn-prev-day').addEventListener('click', () => {
      selectedDate = shiftWorkday(selectedDate, -1);
      activeWeekMonday = getMondayOfWeek(selectedDate);
      activeCalendarYear = selectedDate.getFullYear();
      activeCalendarMonth = selectedDate.getMonth();
      renderTodayView();
      renderWeeklyView();
      renderCalendarView();
    });
    document.getElementById('btn-next-day').addEventListener('click', () => {
      selectedDate = shiftWorkday(selectedDate, 1);
      activeWeekMonday = getMondayOfWeek(selectedDate);
      activeCalendarYear = selectedDate.getFullYear();
      activeCalendarMonth = selectedDate.getMonth();
      renderTodayView();
      renderWeeklyView();
      renderCalendarView();
    });
    document.getElementById('btn-go-today').addEventListener('click', () => {
      selectedDate = getNearestWorkday(new Date());
      activeWeekMonday = getMondayOfWeek(selectedDate);
      activeCalendarYear = selectedDate.getFullYear();
      activeCalendarMonth = selectedDate.getMonth();
      renderTodayView();
      renderWeeklyView();
      renderCalendarView();
    });

    document.getElementById('btn-reset-checks').addEventListener('click', () => {
      state.checks[toDateKey(selectedDate)] = {};
      saveState();
      renderTodayView();
      showToast('Centang sesi hari ini direset.');
    });

    document.getElementById('btn-clear-day').addEventListener('click', () => {
      const dateKey = toDateKey(selectedDate);
      if (!confirm(`Kosongkan seluruh petugas untuk ${formatFullDate(selectedDate)}?`)) return;
      const sched = getScheduleForDate(selectedDate);
      state.schedules[dateKey] = {
        timeStart: sched.timeStart || '07:30',
        timeEnd: sched.timeEnd || '08:00',
        mc: '',
        doa: '',
        quran: '',
        quranNote: '',
        tausiah: '',
        tausiahNote: '',
        yelyel: '',
        yelyelNote: '',
      };
      state.checks[dateKey] = {};
      saveState();
      renderTodayView();
      renderWeeklyView();
      renderCalendarView();
      showToast('Seluruh petugas di hari ini telah dikosongkan.');
    });

    document.getElementById('btn-edit-selected-day').addEventListener('click', () => {
      openEditModal(toDateKey(selectedDate));
    });

    // Header/nav actions
    document.getElementById('btn-copy-wa').addEventListener('click', copyWhatsAppMessage);
    document.getElementById('btn-presentation').addEventListener('click', openPresentation);
    document.getElementById('btn-close-presentation').addEventListener('click', closePresentation);

    // Stopwatch
    document.getElementById('btn-timer-toggle').addEventListener('click', toggleTimer);
    document.getElementById('btn-timer-reset').addEventListener('click', resetTimer);

    // Calendar navigation & interactions
    document.getElementById('btn-cal-prev').addEventListener('click', () => {
      activeCalendarMonth -= 1;
      if (activeCalendarMonth < 0) {
        activeCalendarMonth = 11;
        activeCalendarYear -= 1;
      }
      renderCalendarView();
    });
    document.getElementById('btn-cal-next').addEventListener('click', () => {
      activeCalendarMonth += 1;
      if (activeCalendarMonth > 11) {
        activeCalendarMonth = 0;
        activeCalendarYear += 1;
      }
      renderCalendarView();
    });
    document.getElementById('btn-cal-today').addEventListener('click', () => {
      const now = new Date();
      selectedDate = now;
      activeCalendarYear = now.getFullYear();
      activeCalendarMonth = now.getMonth();
      activeWeekMonday = getMondayOfWeek(getNearestWorkday(now));
      renderCalendarView();
    });

    document.getElementById('calendar-grid').addEventListener('click', (e) => {
      const cell = e.target.closest('[data-cal-date]');
      if (!cell) return;
      const picked = parseDateKey(cell.dataset.calDate);
      selectedDate = picked;
      activeCalendarYear = picked.getFullYear();
      activeCalendarMonth = picked.getMonth();
      activeWeekMonday = getMondayOfWeek(picked);
      renderCalendarView();
      renderTodayView();
      renderWeeklyView();
    });

    document.getElementById('calendar-grid').addEventListener('dblclick', (e) => {
      const cell = e.target.closest('[data-cal-date]');
      if (!cell) return;
      openEditModal(cell.dataset.calDate);
    });

    document.getElementById('btn-cal-edit-day').addEventListener('click', () => {
      openEditModal(toDateKey(selectedDate));
    });
    document.getElementById('btn-cal-open-today-view').addEventListener('click', () => {
      renderTodayView();
      switchView('today');
    });
    document.getElementById('btn-cal-copy-wa').addEventListener('click', copyWhatsAppMessage);

    // Quick date jump picker in Weekly view
    document.getElementById('input-jump-date').addEventListener('change', (e) => {
      const val = e.target.value;
      if (!val) return;
      const picked = parseDateKey(val);
      selectedDate = picked;
      activeWeekMonday = getMondayOfWeek(picked);
      activeCalendarYear = picked.getFullYear();
      activeCalendarMonth = picked.getMonth();
      ensureWeekExists(activeWeekMonday);
      renderWeeklyView();
      renderTodayView();
      renderCalendarView();
      openEditModal(val);
      e.target.value = '';
    });

    // Weekly switcher
    document.getElementById('btn-week-prev').addEventListener('click', () => {
      activeWeekMonday.setDate(activeWeekMonday.getDate() - 7);
      renderWeeklyView();
    });
    document.getElementById('btn-week-current').addEventListener('click', () => {
      activeWeekMonday = getMondayOfWeek(getNearestWorkday(new Date()));
      renderWeeklyView();
    });
    document.getElementById('btn-week-next').addEventListener('click', () => {
      activeWeekMonday.setDate(activeWeekMonday.getDate() + 7);
      renderWeeklyView();
    });

    document.getElementById('btn-auto-generate').addEventListener('click', () => {
      generateBalancedWeekSchedule(activeWeekMonday, true);
      saveState();
      renderWeeklyView();
      renderTodayView();
      renderCalendarView();
      showToast('Jadwal minggu ini berhasil diacak secara merata!');
    });

    document.getElementById('btn-print').addEventListener('click', () => {
      window.print();
    });

    // Weekly table actions (event delegation)
    document.getElementById('weekly-table-body').addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open-day]');
      if (openBtn) {
        selectedDate = parseDateKey(openBtn.dataset.openDay);
        renderTodayView();
        switchView('today');
        return;
      }
      const editBtn = e.target.closest('[data-edit-day]');
      if (editBtn) {
        openEditModal(editBtn.dataset.editDay);
      }
    });

    // Export / Import JSON
    document.getElementById('btn-export-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `jadwal-doa-pagi-bsi-${todayKey}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('File cadangan JSON berhasil diunduh.');
    });

    document.getElementById('input-import-json').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || typeof parsed !== 'object' || !parsed.schedules) {
            throw new Error('Invalid format');
          }
          state = {
            staff: Array.isArray(parsed.staff) && parsed.staff.length ? parsed.staff : [...DEFAULT_STAFF],
            schedules: parsed.schedules,
            checks: parsed.checks && typeof parsed.checks === 'object' ? parsed.checks : {},
            guides: { ...DEFAULT_GUIDES, ...(parsed.guides || {}) },
          };
          saveState();
          renderStaffView();
          renderTodayView();
          renderWeeklyView();
          renderCalendarView();
          renderGuidesView();
          showToast('Data jadwal berhasil diimpor!');
        } catch {
          showToast('Format file JSON tidak valid.');
        } finally {
          e.target.value = '';
        }
      };
      reader.readAsText(file);
    });

    // Staff CRUD (Tambah, Edit, Hapus)
    document.getElementById('form-add-staff').addEventListener('submit', (e) => {
      e.preventDefault();
      const editId = document.getElementById('staff-edit-id').value;
      const nameInput = document.getElementById('staff-name');
      const roleInput = document.getElementById('staff-role');
      const name = nameInput.value.trim();
      const role = roleInput.value;
      if (!name) return;

      if (editId) {
        const target = state.staff.find((s) => s.id === editId);
        if (!target) {
          resetStaffForm();
          return;
        }
        const duplicate = state.staff.some(
          (s) => s.id !== editId && s.name.toLowerCase() === name.toLowerCase(),
        );
        if (duplicate) {
          showToast('Nama petugas tersebut sudah digunakan oleh pegawai lain.');
          return;
        }

        const oldName = target.name;
        target.name = name;
        target.role = role;

        let synced = 0;
        if (oldName !== name && document.getElementById('staff-sync-schedules').checked) {
          synced = replaceNameInSchedules(oldName, name);
        }

        saveState();
        resetStaffForm();
        renderStaffView();
        renderTodayView();
        renderWeeklyView();
        renderCalendarView();
        showToast(synced > 0
          ? `Data "${name}" diperbarui & disinkronkan ke ${synced} jadwal.`
          : `Data "${name}" berhasil diperbarui.`);
        return;
      }

      const duplicate = state.staff.some((s) => s.name.toLowerCase() === name.toLowerCase());
      if (duplicate) {
        showToast('Nama petugas sudah ada dalam daftar.');
        return;
      }

      state.staff.push({
        id: `s_${Date.now()}`,
        name,
        role,
      });
      saveState();
      nameInput.value = '';
      renderStaffView();
      showToast(`${name} ditambahkan ke daftar petugas.`);
    });

    document.getElementById('btn-staff-cancel-edit').addEventListener('click', resetStaffForm);

    document.getElementById('staff-search').addEventListener('input', renderStaffView);

    document.getElementById('staff-list').addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-edit-staff]');
      if (editBtn) {
        startEditStaff(editBtn.dataset.editStaff);
        return;
      }

      const removeBtn = e.target.closest('[data-remove-staff]');
      if (!removeBtn) return;
      const id = removeBtn.dataset.removeStaff;
      const target = state.staff.find((s) => s.id === id);
      if (!target) return;
      if (!confirm(`Hapus "${target.name}" dari Daftar Petugas?`)) return;

      if (document.getElementById('staff-edit-id').value === id) {
        resetStaffForm();
      }
      state.staff = state.staff.filter((s) => s.id !== id);
      saveState();
      renderStaffView();
      renderTodayView();
      showToast(`${target.name} dihapus dari daftar.`);
    });

    // Guides save
    document.getElementById('btn-save-guides').addEventListener('click', () => {
      state.guides = {
        mc: document.getElementById('guide-mc').value,
        doa: document.getElementById('guide-doa').value,
        quran: document.getElementById('guide-quran').value,
        tausiah: document.getElementById('guide-tausiah').value,
        yelyel: document.getElementById('guide-yelyel').value,
      };
      saveState();
      showToast('Teks panduan & yel-yel berhasil disimpan.');
    });

    // Modal edit form
    document.getElementById('btn-close-edit-modal').addEventListener('click', closeEditModal);
    document.getElementById('btn-cancel-edit').addEventListener('click', closeEditModal);
    // Modal clear individual field buttons
    document.getElementById('modal-edit-day').addEventListener('click', (e) => {
      if (e.target.id === 'modal-edit-day') {
        closeEditModal();
        return;
      }
      const clearBtn = e.target.closest('[data-clear-target]');
      if (clearBtn) {
        clearBtn.dataset.clearTarget.split(',').forEach((id) => {
          const input = document.getElementById(id.trim());
          if (input) input.value = '';
        });
      }
    });

    document.getElementById('btn-modal-clear-all').addEventListener('click', () => {
      [
        'edit-mc', 'edit-doa',
        'edit-quran', 'edit-quran-note',
        'edit-tausiah', 'edit-tausiah-note',
        'edit-yelyel', 'edit-yelyel-note',
      ].forEach((id) => {
        document.getElementById(id).value = '';
      });
      showToast('Semua kolom dikosongkan. Klik Simpan Jadwal untuk menerapkan.');
    });

    document.getElementById('form-edit-day').addEventListener('submit', (e) => {
      e.preventDefault();
      const key = document.getElementById('edit-date-key').value;
      const mc = document.getElementById('edit-mc').value.trim();
      const doa = document.getElementById('edit-doa').value.trim();
      const quran = document.getElementById('edit-quran').value.trim();
      const tausiah = document.getElementById('edit-tausiah').value.trim();
      const yelyel = document.getElementById('edit-yelyel').value.trim();

      state.schedules[key] = {
        timeStart: document.getElementById('edit-time-start').value || '07:30',
        timeEnd: document.getElementById('edit-time-end').value || '08:00',
        mc,
        doa,
        quran,
        quranNote: document.getElementById('edit-quran-note').value.trim(),
        tausiah,
        tausiahNote: document.getElementById('edit-tausiah-note').value.trim(),
        yelyel,
        yelyelNote: document.getElementById('edit-yelyel-note').value.trim(),
      };

      let addedStaff = 0;
      if (document.getElementById('edit-auto-add-staff').checked) {
        addedStaff = ensureNamesInStaff([mc, doa, quran, tausiah, yelyel]);
      }

      saveState();
      closeEditModal();
      renderStaffView();
      renderTodayView();
      renderWeeklyView();
      renderCalendarView();
      showToast(addedStaff > 0
        ? `Jadwal disimpan & ${addedStaff} nama baru ditambahkan ke Daftar Petugas.`
        : 'Jadwal berhasil diperbarui!');
    });

    // Global keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeEditModal();
        closePresentation();
      }
    });
  }

  // ============== INIT ==============
  function init() {
    updateClock();
    setInterval(updateClock, 1000);
    ensureWeekExists(activeWeekMonday);
    renderStaffView();
    renderTodayView();
    renderWeeklyView();
    renderCalendarView();
    renderGuidesView();
    bindEvents();
  }

  init();
})();
