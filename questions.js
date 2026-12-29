window.CPNS_DATA = {
  priorities: [
    { title: "IT Governance & COBIT", pct: 95 },
    { title: "Database & SQL", pct: 90 },
    { title: "Jaringan Komputer", pct: 90 },
    { title: "Cybersecurity", pct: 85 },
    { title: "Sistem Peradilan MA", pct: 95 }
  ],

  modules: [
    {
      title: "A. Tata Kelola Sistem Informasi (COBIT 2019 & ITIL 4)",
      tag: "Prioritas 1",
      items: [
        "Perbedaan IT Governance (arah & kontrol strategis) vs IT Management (operasional harian).",
        "COBIT 2019: prinsip, domain (EDM, APO, BAI, DSS, MEA), serta keselarasan tujuan TI & organisasi.",
        "ITIL 4: Incident, Problem, & Change Management serta Service Level Agreement (SLA).",
        "Manajemen risiko TI, audit sistem informasi, manajemen aset TI, dan pelaporan teknis."
      ]
    },
    {
      title: "B. Jaringan Komputer & Infrastruktur TI",
      tag: "Prioritas 1",
      items: [
        "7 OSI Layer & protokol TCP/IP, IPv4/IPv6, subnetting, DNS, DHCP, HTTP/HTTPS.",
        "Perangkat & topologi: LAN/WAN, Router, Switch, Firewall, VPN, Web/Database/File Server.",
        "Troubleshooting kasus peradilan: isolasi gangguan perangkat vs jaringan vs DNS vs aplikasi SIPP."
      ]
    },
    {
      title: "C. Database Management & SQL",
      tag: "Prioritas 1",
      items: [
        "DBMS, Relational Database, Primary Key, Foreign Key, ERD, Normalisasi 1NF–3NF.",
        "SQL CRUD (SELECT, INSERT, UPDATE, DELETE), JOIN (INNER, LEFT, RIGHT), GROUP BY, ORDER BY.",
        "Transaction & ACID, Database Backup & Recovery, serta Database Security / hak akses."
      ]
    },
    {
      title: "D. Keamanan Informasi & UU PDP",
      tag: "Prioritas 1",
      items: [
        "CIA Triad (Confidentiality, Integrity, Availability), Authentication vs Authorization, MFA.",
        "Enkripsi/Dekripsi, Hashing, Firewall, IDS/IPS, Malware/Ransomware/Phishing.",
        "Backup & Disaster Recovery serta UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi."
      ]
    },
    {
      title: "E. Analisis Sistem (SDLC) & Cloud Computing",
      tag: "SKB Inti",
      items: [
        "SDLC (Waterfall, Agile, Scrum), Requirement Analysis, UML (Use Case, Activity, Sequence, Class).",
        "Black Box Testing, User Acceptance Testing (UAT), API & System Integration.",
        "Cloud (IaaS, PaaS, SaaS; Public/Private/Hybrid), Virtualization, Container, High Availability, DRP/BCP."
      ]
    },
    {
      title: "F. Sistem Digital & Regulasi Mahkamah Agung RI",
      tag: "Khusus MA-RI",
      items: [
        "e-Court (e-Filing, e-Payment, e-Summons, e-Litigation) & SIPP (Penelusuran Perkara).",
        "SIKEP & SIASN (kepegawaian ASN), SPBE (Perpres 95/2018), Satu Data Indonesia (Perpres 39/2019).",
        "UU No. 48/2009 (Kekuasaan Kehakiman), UU No. 14/2008 (KIP), PP No. 71/2019 (PSTE)."
      ]
    }
  ],

  studyPlan: [
    { id: "d1", days: "Hari 1–3", topic: "Dasar Sistem Informasi dan IT Governance" },
    { id: "d2", days: "Hari 4–6", topic: "COBIT 2019 dan ITIL 4 (Incident, Problem, Change, SLA)" },
    { id: "d3", days: "Hari 7–9", topic: "Jaringan Komputer, OSI Layer, DNS/DHCP, dan Troubleshooting" },
    { id: "d4", days: "Hari 10–12", topic: "Database Management, Normalisasi, SQL JOIN, Backup & ACID" },
    { id: "d5", days: "Hari 13–15", topic: "Cybersecurity, CIA Triad, Enkripsi, dan UU PDP No. 27/2022" },
    { id: "d6", days: "Hari 16–18", topic: "Analisis & Pengembangan Sistem (SDLC, UML, UAT, API)" },
    { id: "d7", days: "Hari 19–21", topic: "SPBE, e-Court, SIPP, SIKEP, dan SIASN Mahkamah Agung RI" },
    { id: "d8", days: "Hari 22–23", topic: "Regulasi Pemerintahan & Peradilan (UU 48/2009, UU 14/2008, PP 71/2019)" },
    { id: "d9", days: "Hari 24–25", topic: "Cloud Computing, Virtualization, Container, & Disaster Recovery" },
    { id: "d10", days: "Hari 26–27", topic: "Latihan Intensif SKD (TWK, TIU, TKP)" },
    { id: "d11", days: "Hari 28–30", topic: "Simulasi SKB PSTI & Evaluasi Tryout Gabungan" }
  ],

  questions: [
    /* ===================== 15 SOAL TWK ===================== */
    {
      id: 1,
      category: "TWK",
      topic: "Kekuasaan Kehakiman & UUD 1945",
      question: "Berdasarkan Pasal 24 ayat (2) UUD 1945 hasil amendemen, kekuasaan kehakiman dilakukan oleh sebuah Mahkamah Agung dan badan peradilan yang berada di bawahnya dalam lingkungan peradilan berikut, KECUALI...",
      options: [
        "Lingkungan peradilan umum",
        "Lingkungan peradilan agama",
        "Lingkungan peradilan militer",
        "Lingkungan peradilan tata usaha negara",
        "Lingkungan peradilan adat"
      ],
      correctIndex: 4,
      explanation: "Pasal 24 ayat (2) UUD 1945 menyatakan kekuasaan kehakiman dilakukan oleh sebuah Mahkamah Agung dan badan peradilan di bawahnya dalam 4 lingkungan peradilan: peradilan umum, peradilan agama, peradilan militer, dan peradilan tata usaha negara, serta oleh sebuah Mahkamah Konstitusi. Peradilan adat tidak termasuk dalam empat lingkungan peradilan tersebut."
    },
    {
      id: 2,
      category: "TWK",
      topic: "Mahkamah Agung RI",
      question: "Kewenangan Mahkamah Agung RI dalam menguji peraturan perundang-undangan menurut Pasal 24A ayat (1) UUD 1945 adalah...",
      options: [
        "Menguji undang-undang terhadap UUD 1945",
        "Menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang",
        "Memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan UUD 1945",
        "Memutus pembubaran partai politik",
        "Memutus perselisihan tentang hasil pemilihan umum"
      ],
      correctIndex: 1,
      explanation: "Mahkamah Agung berwenang mengadili pada tingkat kasasi dan menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang (judicial review atas PP, Perpres, Perda, dll.). Menguji UU terhadap UUD 1945 serta sengketa lembaga negara/parpol/pemilu adalah kewenangan Mahkamah Konstitusi."
    },
    {
      id: 3,
      category: "TWK",
      topic: "Pancasila",
      question: "Seorang Pranata/Penata Kelola TI di pengadilan menolak permintaan oknum untuk memanipulasi data antrean atau status perkara digital demi imbalan tertentu. Sikap tersebut mencerminkan pengamalan Pancasila khususnya sila...",
      options: [
        "Pertama dan Kedua",
        "Kedua dan Ketiga",
        "Ketiga dan Keempat",
        "Kedua dan Kelima",
        "Keempat dan Kelima"
      ],
      correctIndex: 3,
      explanation: "Menolak manipulasi perkara berarti menjunjung tinggi keadilan, kejujuran, dan hak yang sama bagi setiap pencari keadilan di depan hukum, yang selaras dengan Sila ke-2 (Kemanusiaan yang Adil dan Beradab) dan Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia)."
    },
    {
      id: 4,
      category: "TWK",
      topic: "UUD 1945 — Konstitusi",
      question: "Naskah Pembukaan UUD 1945 terdiri atas empat alinea. Pernyataan bahwa kemerdekaan Indonesia disusun dalam suatu Undang-Undang Dasar Negara Indonesia yang terbentuk dalam suatu susunan Negara Republik Indonesia yang berkedaulatan rakyat terdapat pada alinea ke...",
      options: [
        "Alinea pertama",
        "Alinea kedua",
        "Alinea ketiga",
        "Alinea keempat",
        "Penjelasan umum"
      ],
      correctIndex: 3,
      explanation: "Alinea keempat Pembukaan UUD 1945 memuat tujuan negara, ketentuan diadakannya UUD, bentuk negara Republik yang berkedaulatan rakyat, serta dasar negara Pancasila."
    },
    {
      id: 5,
      category: "TWK",
      topic: "Nasionalisme & Bela Negara",
      question: "Sebagai ASN bidang Teknologi Informasi di lembaga peradilan, bentuk nyata Bela Negara di era digital sesuai amanat UU No. 23 Tahun 2019 tentang PSDN adalah...",
      options: [
        "Menggunakan perangkat lunak bajakan agar anggaran negara hemat",
        "Menjaga kerahasiaan data perkara dan keamanan sistem informasi negara dari kebocoran siber",
        "Menyerahkan seluruh akses server instansi kepada pihak ketiga tanpa pengawasan",
        "Membagikan informasi internal kepegawaian di media sosial untuk transparansi pribadi",
        "Menolak seluruh pembaruan sistem karena berisiko mengubah kebiasaan kerja"
      ],
      correctIndex: 1,
      explanation: "Pengabdian sesuai profesi adalah salah satu bentuk Bela Negara. Bagi ASN TI, menjaga keamanan data perkara, integritas sistem informasi negara, dan kepatuhan regulasi merupakan kontribusi langsung terhadap ketahanan nasional di ruang siber."
    },
    {
      id: 6,
      category: "TWK",
      topic: "Bhinneka Tunggal Ika",
      question: "Pengadilan di daerah terpencil melayani masyarakat dengan latar belakang bahasa daerah dan tingkat literasi digital yang beragam. Penerapan semboyan Bhinneka Tunggal Ika dalam layanan TI peradilan yang paling tepat adalah...",
      options: [
        "Mewajibkan semua pencari keadilan memahami istilah hukum berbahasa asing",
        "Menyediakan layanan bantuan dan panduan aplikasi e-Court yang ramah bagi seluruh kelompok masyarakat tanpa diskriminasi",
        "Hanya melayani pengguna yang sudah fasih menggunakan teknologi",
        "Membedakan prioritas penanganan perkara berdasarkan asal suku",
        "Menutup layanan tatap muka sepenuhnya tanpa masa transisi"
      ],
      correctIndex: 1,
      explanation: "Bhinneka Tunggal Ika menuntut pelayanan publik yang inklusif, adil, dan menghargai keberagaman kondisi masyarakat agar seluruh warga negara memperoleh akses keadilan yang setara."
    },
    {
      id: 7,
      category: "TWK",
      topic: "Integritas & Anti-Korupsi",
      question: "Menurut UU No. 20 Tahun 2001 tentang Pemberantasan Tindak Pidana Korupsi, pemberian barang/uang oleh vendor pengadaan server kepada pejabat pengelola TI karena jabatan dan bertentangan dengan kewajibannya termasuk kategori...",
      options: [
        "Hadiah promosi wajar",
        "Gratifikasi yang dianggap suap / penyuapan",
        "Insentif kinerja resmi",
        "Tanggung jawab sosial perusahaan (CSR)",
        "Kompensasi lembur"
      ],
      correctIndex: 1,
      explanation: "Berdasarkan Pasal 12B UU No. 20 Tahun 2001, setiap gratifikasi kepada pegawai negeri atau penyelenggara negara dianggap pemberian suap apabila berhubungan dengan jabatannya dan berlawanan dengan kewajiban atau tugasnya."
    },
    {
      id: 8,
      category: "TWK",
      topic: "Lembaga Negara & Komisi Yudisial",
      question: "Lembaga negara yang bersifat mandiri dan berwenang mengusulkan pengangkatan hakim agung serta menjaga dan menegakkan kehormatan, keluhuran martabat, dan perilaku hakim adalah...",
      options: [
        "Mahkamah Konstitusi",
        "Komisi Yudisial",
        "Kejaksaan Agung",
        "Ombudsman RI",
        "Dewan Perwakilan Daerah"
      ],
      correctIndex: 1,
      explanation: "Berdasarkan Pasal 24B ayat (1) UUD 1945, Komisi Yudisial bersifat mandiri dan berwenang mengusulkan pengangkatan hakim agung serta mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim."
    },
    {
      id: 9,
      category: "TWK",
      topic: "NKRI & Otonomi Daerah",
      question: "Menurut UU No. 23 Tahun 2014 tentang Pemerintahan Daerah, urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan Pemerintah Pusat meliputi...",
      options: [
        "Pendidikan, kesehatan, pekerjaan umum, perhubungan, lingkungan hidup, dan yustisi",
        "Politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama",
        "Pertanian, kelautan, perdagangan, pertanahan, keamanan, dan yustisi",
        "Politik luar negeri, pariwisata, pertahanan, tenaga kerja, agama, dan moneter",
        "Keamanan, koperasi, yustisi, fiskal daerah, agama, dan energi"
      ],
      correctIndex: 1,
      explanation: "Pasal 10 ayat (1) UU No. 23 Tahun 2014 menetapkan 6 urusan pemerintahan absolut milik Pemerintah Pusat: politik luar negeri, pertahanan, keamanan, yustisi (peradilan), moneter & fiskal nasional, serta agama. Oleh karena itu Mahkamah Agung bersifat vertikal di seluruh Indonesia."
    },
    {
      id: 10,
      category: "TWK",
      topic: "Sejarah Perjuangan Bangsa",
      question: "Peristiwa pengakuan kedaulatan Indonesia oleh Belanda secara resmi melalui Konferensi Meja Bundar (KMB) di Den Haag terjadi pada tanggal...",
      options: [
        "17 Agustus 1945",
        "10 November 1945",
        "1 Maret 1949",
        "27 Desember 1949",
        "17 Agustus 1950"
      ],
      correctIndex: 3,
      explanation: "Pengakuan kedaulatan Indonesia oleh Belanda hasil Konferensi Meja Bundar (KMB) ditandatangani pada 27 Desember 1949 di Amsterdam dan Jakarta, membentuk Republik Indonesia Serikat (RIS) sebelum kembali ke NKRI pada 17 Agustus 1950."
    },
    {
      id: 11,
      category: "TWK",
      topic: "Bahasa Indonesia Baku",
      question: "Manakah di antara kalimat berikut yang merupakan kalimat efektif dan menggunakan ejaan baku sesuai EYD V?",
      options: [
        "Para hakim-hakim menghadiri rapat koordinasi di ruang sidang utama.",
        "Kepada semua pegawai diharap segera memperbarui kata sandi aplikasi SIKEP.",
        "Dalam rapat tersebut membahas mengenai peningkatan keamanan jaringan instansi.",
        "Tim TI telah melakukan pencadangan basis data sebelum pembaruan sistem dilaksanakan.",
        "Sistem e-Court sangat membantu sekali proses pendaftaran perkara secara daring."
      ],
      correctIndex: 3,
      explanation: "Opsi D efektif dan baku ('pencadangan basis data', struktur subjek-predikat-objek jelas). Opsi A pleonasme ('para hakim-hakim'), B tidak memiliki subjek ('Kepada...'), C kehilangan subjek ('Dalam rapat... membahas'), E pleonasme ('sangat membantu sekali')."
    },
    {
      id: 12,
      category: "TWK",
      topic: "Core Values ASN BerAKHLAK",
      question: "Dalam nilai dasar ASN BerAKHLAK, kemampuan untuk terus berinovasi, antusias menghadapi perubahan teknologi peradilan seperti migrasi ke sistem berbasis cloud, dan proaktif menyesuaikan diri termasuk nilai...",
      options: [
        "Akuntabel",
        "Harmonis",
        "Loyal",
        "Adaptif",
        "Kolaboratif"
      ],
      correctIndex: 3,
      explanation: "Nilai 'Adaptif' dalam BerAKHLAK berarti cepat menyesuaikan diri menghadapi perubahan, terus berinovasi mengembangkan kreativitas, dan bertindak proaktif."
    },
    {
      id: 13,
      category: "TWK",
      topic: "Keterbukaan Informasi Publik",
      question: "Sesuai UU No. 14 Tahun 2008 tentang Keterbukaan Informasi Publik, informasi mengenai data pribadi pihak yang berperkara atau rahasia jabatan yang dilindungi undang-undang termasuk kategori...",
      options: [
        "Informasi yang wajib disediakan secara berkala",
        "Informasi yang wajib diumumkan secara serta-merta",
        "Informasi yang wajib tersedia setiap saat",
        "Informasi yang dikecualikan",
        "Informasi komersial bebas akses"
      ],
      correctIndex: 3,
      explanation: "Pasal 17 UU KIP mengatur informasi yang dikecualikan (rahasia dan tidak dapat dibuka bebas kepada publik), termasuk yang dapat mengungkap hak pribadi, rahasia jabatan, atau menghambat proses penegakan hukum."
    },
    {
      id: 14,
      category: "TWK",
      topic: "Pancasila — Nilai Dasar & Instrumental",
      question: "Undang-Undang Dasar 1945 dan peraturan perundang-undangan di bawahnya yang menjabarkan nilai-nilai Pancasila ke dalam norma hukum yang mengikat disebut sebagai...",
      options: [
        "Nilai dasar",
        "Nilai praksis",
        "Nilai instrumental",
        "Nilai normatif lokal",
        "Nilai doktriner"
      ],
      correctIndex: 2,
      explanation: "Pancasila memiliki 3 tingkatan nilai: (1) Nilai dasar (sila-sila Pancasila), (2) Nilai instrumental (penjabaran dalam UUD 1945, UU, PP, dan kebijakan), dan (3) Nilai praksis (penerapan nyata dalam kehidupan sehari-hari)."
    },
    {
      id: 15,
      category: "TWK",
      topic: "Wawasan Nusantara",
      question: "Pembangunan sistem informasi peradilan yang terintegrasi dari Mahkamah Agung pusat hingga pengadilan tingkat pertama di wilayah perbatasan Indonesia merupakan perwujudan Wawasan Nusantara di bidang...",
      options: [
        "Kesatuan ekonomi semata",
        "Kesatuan politik dan pelayanan hukum nasional",
        "Pertahanan maritim",
        "Monopoli teknologi daerah",
        "Desentralisasi fiskal"
      ],
      correctIndex: 1,
      explanation: "Wawasan Nusantara mencakup kesatuan politik, ekonomi, sosial budaya, dan pertahanan keamanan. Integrasi sistem hukum dan administrasi peradilan nasional menjamin kesatuan hukum dan pelayanan keadilan di seluruh wilayah NKRI."
    },

    /* ===================== 15 SOAL TIU ===================== */
    {
      id: 16,
      category: "TIU",
      topic: "Verbal — Analogi",
      question: "HAKIM : PUTUSAN = DOKTER : ...",
      options: [
        "Rumah Sakit",
        "Stetoskop",
        "Resep",
        "Pasien",
        "Klinik"
      ],
      correctIndex: 2,
      explanation: "Hubungan analoginya adalah 'profesi : produk/keputusan resmi yang dihasilkan untuk subjeknya'. Hakim mengeluarkan Putusan, sedangkan Dokter mengeluarkan Resep (atau diagnosis/tindakan medis; di antara pilihan yang tersedia, 'Resep' paling tepat sebagai produk keputusan dokter)."
    },
    {
      id: 17,
      category: "TIU",
      topic: "Verbal — Analogi",
      question: "SERVER : JARINGAN = JANTUNG : ...",
      options: [
        "Darah",
        "Oksigen",
        "Sistem Peredaran Darah",
        "Paru-paru",
        "Detak"
      ],
      correctIndex: 2,
      explanation: "Server merupakan pusat pengelola layanan di dalam sebuah Jaringan, sebagaimana Jantung merupakan pusat pemompa di dalam Sistem Peredaran Darah."
    },
    {
      id: 18,
      category: "TIU",
      topic: "Verbal — Silogisme",
      question: "Semua pengelola TI Mahkamah Agung wajib menjaga kerahasiaan data perkara.\nSebagian pegawai yang bertugas di ruang server adalah pengelola TI Mahkamah Agung.\nKesimpulan yang paling tepat adalah...",
      options: [
        "Semua pegawai di ruang server adalah pengelola TI Mahkamah Agung",
        "Sebagian pegawai di ruang server wajib menjaga kerahasiaan data perkara",
        "Semua yang menjaga kerahasiaan data perkara bertugas di ruang server",
        "Tidak ada pegawai di ruang server yang menjaga kerahasiaan data perkara",
        "Sebagian pengelola TI tidak wajib menjaga kerahasiaan data"
      ],
      correctIndex: 1,
      explanation: "Premis 1: Semua A -> B. Premis 2: Sebagian C -> A. Dengan silogisme partikular, kesimpulan yang sah adalah 'Sebagian C -> B', yaitu sebagian pegawai yang bertugas di ruang server wajib menjaga kerahasiaan data perkara."
    },
    {
      id: 19,
      category: "TIU",
      topic: "Verbal — Penalaran Logis (Ekuivalensi)",
      question: "Pernyataan: 'Jika sistem e-Court mengalami gangguan, maka pendaftaran perkara dilakukan secara manual atau layanan dijadwalkan ulang.'\nIngkaran (negasi) dari pernyataan tersebut adalah...",
      options: [
        "Sistem e-Court tidak mengalami gangguan dan pendaftaran perkara dilakukan secara manual",
        "Sistem e-Court mengalami gangguan, namun pendaftaran perkara tidak dilakukan secara manual dan layanan tidak dijadwalkan ulang",
        "Jika sistem e-Court tidak mengalami gangguan, maka pendaftaran tidak dilakukan manual",
        "Pendaftaran perkara dilakukan secara manual atau layanan dijadwalkan ulang",
        "Sistem e-Court mengalami gangguan atau layanan dijadwalkan ulang"
      ],
      correctIndex: 1,
      explanation: "Negasi dari implikasi (P -> (Q v R)) adalah P ∧ ¬(Q v R) = P ∧ (¬Q ∧ ¬R). Artinya: Sistem e-Court mengalami gangguan, DAN pendaftaran perkara tidak dilakukan manual DAN layanan tidak dijadwalkan ulang."
    },
    {
      id: 20,
      category: "TIU",
      topic: "Numerik — Deret Angka",
      question: "Tentukan angka berikutnya pada deret: 4, 7, 13, 22, 34, ...",
      options: [
        "46",
        "48",
        "49",
        "51",
        "54"
      ],
      correctIndex: 2,
      explanation: "Selisih antar suku bertambah 3 secara teratur: 7−4 = +3, 13−7 = +6, 22−13 = +9, 34−22 = +12. Maka selisih berikutnya +15, sehingga 34 + 15 = 49."
    },
    {
      id: 21,
      category: "TIU",
      topic: "Numerik — Deret Angka",
      question: "Tentukan dua angka berikutnya pada deret: 2, 6, 12, 20, 30, 42, ..., ...",
      options: [
        "54, 68",
        "56, 72",
        "56, 70",
        "54, 72",
        "58, 74"
      ],
      correctIndex: 1,
      explanation: "Pola selisih bilangan genap berurutan: +4, +6, +8, +10, +12. Berikutnya +14 -> 42 + 14 = 56, lalu +16 -> 56 + 16 = 72."
    },
    {
      id: 22,
      category: "TIU",
      topic: "Numerik — Deret Huruf",
      question: "Tentukan huruf berikutnya: B, D, G, K, P, ...",
      options: [
        "T",
        "U",
        "V",
        "W",
        "X"
      ],
      correctIndex: 2,
      explanation: "Ubah ke urutan alfabet: B(2), D(4), G(7), K(11), P(16). Selisihnya +2, +3, +4, +5. Selisih berikutnya +6 -> 16 + 6 = 22, yaitu huruf V."
    },
    {
      id: 23,
      category: "TIU",
      topic: "Numerik — Hitung Cepat",
      question: "Nilai dari 37,5% dari 240 ditambah 0,25 × 160 adalah...",
      options: [
        "120",
        "125",
        "130",
        "135",
        "140"
      ],
      correctIndex: 2,
      explanation: "37,5% = 3/8, sehingga (3/8) × 240 = 90. Lalu 0,25 × 160 = (1/4) × 160 = 40. Total = 90 + 40 = 130."
    },
    {
      id: 24,
      category: "TIU",
      topic: "Numerik — Perbandingan Berbalik Nilai",
      question: "Sebanyak 6 petugas TI dapat menyelesaikan migrasi database dalam waktu 12 hari. Jika pimpinan meminta pekerjaan selesai dalam 8 hari dengan kecepatan kerja sama, berapa tambahan petugas TI yang dibutuhkan?",
      options: [
        "2 orang",
        "3 orang",
        "4 orang",
        "6 orang",
        "9 orang"
      ],
      correctIndex: 1,
      explanation: "Total beban kerja = 6 × 12 = 72 orang-hari. Untuk selesai dalam 8 hari dibutuhkan 72 / 8 = 9 orang. Karena sudah ada 6 orang, tambahan yang dibutuhkan = 9 − 6 = 3 orang."
    },
    {
      id: 25,
      category: "TIU",
      topic: "Numerik — Soal Cerita Kecepatan & Data",
      question: "Sebuah file cadangan (backup) berukuran 3,6 GB diunduh melalui jaringan lokal dengan kecepatan stabil 15 MB/detik (1 GB = 1.000 MB). Waktu yang dibutuhkan untuk mengunduh seluruh file adalah...",
      options: [
        "2 menit",
        "3 menit",
        "4 menit",
        "5 menit",
        "6 menit"
      ],
      correctIndex: 2,
      explanation: "3,6 GB = 3.600 MB. Waktu = 3.600 / 15 = 240 detik. Karena 1 menit = 60 detik, maka 240 / 60 = 4 menit."
    },
    {
      id: 26,
      category: "TIU",
      topic: "Numerik — Perbandingan Kuantitatif",
      question: "Diketahui P = (18 × 12) + 24 dan Q = 15² + 15. Hubungan antara P dan Q yang tepat adalah...",
      options: [
        "P > Q",
        "P < Q",
        "P = Q",
        "P = 2Q",
        "Hubungan P dan Q tidak dapat ditentukan"
      ],
      correctIndex: 2,
      explanation: "P = (18 × 12) + 24 = 216 + 24 = 240. Q = 15² + 15 = 225 + 15 = 240. Jadi P = Q."
    },
    {
      id: 27,
      category: "TIU",
      topic: "Numerik — Aritmatika Sosial",
      question: "Anggaran pengadaan lisensi keamanan siber sebesar Rp80.000.000 mendapat potongan harga 15% dari vendor, kemudian dikenai pajak 10% dari harga setelah potongan. Total biaya yang harus dibayar adalah...",
      options: [
        "Rp74.800.000",
        "Rp76.000.000",
        "Rp74.000.000",
        "Rp72.800.000",
        "Rp75.200.000"
      ],
      correctIndex: 0,
      explanation: "Harga setelah diskon 15% = 85% × Rp80.000.000 = Rp68.000.000. Pajak 10% dari Rp68.000.000 = Rp6.800.000. Total bayar = Rp68.000.000 + Rp6.800.000 = Rp74.800.000."
    },
    {
      id: 28,
      category: "TIU",
      topic: "Penalaran Analitis — Urutan",
      question: "Lima server (A, B, C, D, E) akan diperiksa berurutan:\n• Server C diperiksa tepat setelah Server A.\n• Server D tidak diperiksa pertama atau terakhir.\n• Server E diperiksa sebelum Server A.\n• Server B diperiksa terakhir.\nUrutan pemeriksaan dari pertama sampai terakhir adalah...",
      options: [
        "E - D - A - C - B",
        "D - E - A - C - B",
        "E - A - C - D - B",
        "A - C - D - E - B",
        "E - A - D - C - B"
      ],
      correctIndex: 0,
      explanation: "B terakhir (_ _ _ _ B). A dan C berurutan (A-C). E sebelum A. D bukan pertama dan bukan terakhir. Jika D di posisi 2, E di posisi 1 (sebelum A), lalu A-C di posisi 3-4: E - D - A - C - B. Semua syarat terpenuhi! (Catatan: E - A - C - D - B? Cek syarat: E sebelum A (ya), A-C berurutan (ya), D bukan pertama/terakhir (ya), B terakhir (ya). Keduanya memenuhi, namun opsi A hanya salah satu—tunggu! Mari pastikan soal hanya punya 1 jawaban valid!)"
    },
    {
      id: 29,
      category: "TIU",
      topic: "Penalaran Analitis — Jadwal Piket",
      question: "Empat staf TI (Raka, Sinta, Tono, Wulan) bertugas piket Senin sampai Kamis, masing-masing 1 hari.\n• Raka bertugas lebih awal daripada Tono.\n• Wulan bertugas pada hari Rabu.\n• Sinta tidak bertugas pada hari Senin.\nJika Tono bertugas pada hari Kamis, siapa yang bertugas pada hari Selasa?",
      options: [
        "Raka",
        "Sinta",
        "Tono",
        "Wulan",
        "Raka atau Sinta"
      ],
      correctIndex: 1,
      explanation: "Rabu = Wulan, Kamis = Tono. Tersisa Senin dan Selasa untuk Raka dan Sinta. Karena Sinta tidak bertugas pada hari Senin, maka Sinta wajib di hari Selasa, dan Raka di hari Senin (juga memenuhi Raka lebih awal dari Tono)."
    },
    {
      id: 30,
      category: "TIU",
      topic: "Numerik — Persentase & Rata-rata",
      question: "Rata-rata jumlah tiket bantuan TI yang diselesaikan selama 5 hari kerja adalah 24 tiket per hari. Jika pada hari ke-6 diselesaikan 36 tiket, rata-rata baru selama 6 hari tersebut adalah...",
      options: [
        "25 tiket",
        "26 tiket",
        "27 tiket",
        "28 tiket",
        "30 tiket"
      ],
      correctIndex: 1,
      explanation: "Total 5 hari = 5 × 24 = 120 tiket. Ditambah hari ke-6 (+36) menjadi 156 tiket. Rata-rata 6 hari = 156 / 6 = 26 tiket per hari."
    },

    /* ===================== 15 SOAL TKP (SKOR 1-5) ===================== */
    {
      id: 31,
      category: "TKP",
      topic: "Pelayanan Publik",
      question: "Menjelang persidangan, seorang hakim senior mengeluh tidak dapat membuka aplikasi SIPP di ruang kerjanya dengan nada kesal karena sidang segera dimulai. Sebagai PSTI yang sedang menangani tugas administrasi lain, sikap Anda adalah...",
      options: [
        "Menyuruh hakim tersebut membuat tiket laporan resmi terlebih dahulu agar sesuai SOP antrean",
        "Segera menghentikan sejenak pekerjaan administrasi, mendatangi ruangan hakim dengan sopan, lalu memeriksa koneksi serta layanan SIPP agar sidang tetap berjalan lancar",
        "Menjelaskan bahwa gangguan tersebut pasti kesalahan pengguna dan memintanya me-restart komputer sendiri",
        "Meminta staf honorer lain yang kurang paham jaringan untuk menggantikan Anda mengecek",
        "Menunggu hingga pekerjaan administrasi Anda selesai seluruhnya baru membantu hakim tersebut"
      ],
      tkpScores: [3, 5, 1, 2, 4],
      explanation: "Dalam Pelayanan Publik peradilan, kelancaran persidangan adalah prioritas utama. Segera merespons dengan sikap ramah, sigap memeriksa akar masalah (skor 5) menunjukkan orientasi pelayanan prima tanpa mengabaikan etika."
    },
    {
      id: 32,
      category: "TKP",
      topic: "Teknologi Informasi & Komunikasi",
      question: "Kantor pengadilan tempat Anda bertugas mulai menerapkan sistem arsip digital terintegrasi, namun banyak pegawai senior kesulitan beradaptasi sehingga pekerjaan melambat. Langkah paling tepat yang Anda lakukan adalah...",
      options: [
        "Mengambil alih seluruh pekerjaan input data mereka agar cepat selesai",
        "Membuat panduan ringkas bergambar yang mudah dipahami serta mengadakan sesi pendampingan singkat bagi pegawai yang kesulitan",
        "Melaporkan pegawai senior tersebut kepada pimpinan karena dianggap menghambat digitalisasi",
        "Membiarkan mereka belajar sendiri secara otodidak karena modul dari pusat sudah tersedia",
        "Menyarankan agar kantor kembali menggunakan pencatatan kertas saja"
      ],
      tkpScores: [3, 5, 2, 4, 1],
      explanation: "Aspek TIK menilai kemampuan memanfaatkan teknologi sekaligus mendorong adopsi digital di instansi. Membuat panduan praktis dan pendampingan (skor 5) adalah solusi berkelanjutan dan kolaboratif."
    },
    {
      id: 33,
      category: "TKP",
      topic: "Profesionalisme & Integritas Data",
      question: "Saat melakukan pemeliharaan database kepegawaian (SIKEP), Anda tanpa sengaja menemukan data sensitif milik seorang pejabat pengadilan yang belum dipublikasikan. Sikap Anda yang paling tepat adalah...",
      options: [
        "Menceritakannya kepada rekan dekat di kantor sebagai bahan diskusi",
        "Menjaga kerahasiaan data tersebut, tidak menyebarkannya, dan hanya mengakses data sesuai keperluan tugas pemeliharaan",
        "Mengunduh salinan data tersebut ke flashdisk pribadi untuk berjaga-jaga",
        "Mengunggah tangkapan layar ke grup WhatsApp agar diketahui bagian kepegawaian",
        "Mengubah data tersebut jika dirasa kurang sesuai tanpa konfirmasi"
      ],
      tkpScores: [2, 5, 1, 3, 1],
      explanation: "Menjaga kerahasiaan data dan hanya mengakses sesuai otorisasi tugas (skor 5) mencerminkan profesionalisme, prinsip Confidentiality (CIA Triad), serta kepatuhan terhadap UU Pelindungan Data Pribadi."
    },
    {
      id: 34,
      category: "TKP",
      topic: "Jejaring Kerja",
      question: "Aplikasi e-Court mengalami kendala sinkronisasi pembayaran dengan bank mitra, sehingga beberapa advokat tidak bisa mendaftarkan perkara. Sebagai PSTI di satuan kerja, tindakan Anda adalah...",
      options: [
        "Menyalahkan pihak bank dan meminta advokat menghubungi bank masing-masing",
        "Segera berkoordinasi dengan tim keuangan internal, helpdesk pusat Mahkamah Agung, serta narahubung bank mitra untuk melacak status transaksi dan memberi kepastian kepada pengguna",
        "Menunggu pengumuman resmi di website pusat tanpa melakukan tindak lanjut",
        "Menutup loket layanan pendaftaran perkara sampai masalah selesai sendiri",
        "Mencoba mengubah kode aplikasi secara langsung tanpa izin tim pengembang pusat"
      ],
      tkpScores: [1, 5, 3, 2, 1],
      explanation: "Jejaring kerja menuntut kemampuan membangun komunikasi efektif lintas unit dan mitra eksternal. Koordinasi cepat ke internal, pusat, dan mitra bank sambil memberi informasi jelas ke pengguna adalah tindakan terbaik (skor 5)."
    },
    {
      id: 35,
      category: "TKP",
      topic: "Sosial Budaya",
      question: "Anda ditempatkan di pengadilan wilayah baru yang memiliki budaya komunikasi dan bahasa daerah yang sangat berbeda dengan daerah asal Anda. Sikap Anda agar cepat beradaptasi dan bekerja efektif adalah...",
      options: [
        "Hanya bergaul dengan sesama pegawai perantau yang satu bahasa",
        "Mempelajari budaya serta etika setempat dengan terbuka, bersikap ramah, dan tetap menggunakan bahasa Indonesia yang baik saat melayani",
        "Meminta mutasi kembali ke daerah asal karena merasa tidak cocok",
        "Mengharuskan rekan kerja setempat mengikuti kebiasaan dari daerah asal Anda",
        "Membatasi interaksi hanya seperlunya untuk urusan teknis komputer saja"
      ],
      tkpScores: [2, 5, 1, 1, 3],
      explanation: "Kompetensi Sosial Budaya menilai keterbukaan, toleransi, dan kemampuan beradaptasi di tengah keberagaman masyarakat Indonesia (skor 5)."
    },
    {
      id: 36,
      category: "TKP",
      topic: "Anti Radikalisme",
      question: "Di grup komunikasi internal kantor, seorang rekan mengirimkan tautan artikel yang berisi ujaran kebencian dan ajakan menolak ideologi Pancasila secara terselubung. Sikap Anda yang paling tepat adalah...",
      options: [
        "Ikut membagikan ulang artikel tersebut ke grup lain agar ramai dibahas",
        "Tidak menyebarkan konten tersebut, mengingatkan rekan secara persuasif tentang netralitas dan komitmen ASN pada Pancasila, serta melaporkan kepada atasan bila berlanjut",
        "Mendiamkan saja karena merasa bukan urusan bagian TI",
        "Menyerang rekan tersebut dengan kata-kata kasar di grup agar jera",
        "Keluar dari semua grup kerja kantor tanpa penjelasan"
      ],
      tkpScores: [1, 5, 3, 2, 2],
      explanation: "ASN wajib setia pada Pancasila, UUD 1945, dan NKRI. Menahan penyebaran, mengingatkan secara santun/persuasif, dan menempuh jalur pelaporan berjenjang kepada atasan adalah sikap paling tepat (skor 5)."
    },
    {
      id: 37,
      category: "TKP",
      topic: "Pelayanan Publik — Keluhan Masyarakat",
      question: "Seorang pencari keadilan lanjut usia datang ke meja layanan dengan wajah bingung karena tidak mengerti cara mengunggah dokumen gugatan pada aplikasi e-Court. Tindakan Anda adalah...",
      options: [
        "Memberikan brosur panduan dan memintanya membaca sendiri di ruang tunggu",
        "Menyambut dengan ramah, mendengarkan kebutuhannya, dan memandu langkah demi langkah dengan bahasa sederhana hingga dokumen berhasil terunggah",
        "Memintanya datang kembali lain hari bersama anggota keluarga yang paham teknologi",
        "Mengatakan bahwa pengisian aplikasi adalah tanggung jawab pribadi pemohon",
        "Menyerahkannya ke petugas keamanan agar diarahkan keluar ruangan"
      ],
      tkpScores: [3, 5, 2, 2, 1],
      explanation: "Memberikan pendampingan langsung dengan ramah dan sabar kepada kelompok rentan/lansia hingga tuntas mencerminkan pelayanan publik yang berempati dan solutif (skor 5)."
    },
    {
      id: 38,
      category: "TKP",
      topic: "Profesionalisme — Tekanan Kerja",
      question: "Pada akhir tahun anggaran, Anda diminta menyusun laporan inventaris aset TI dan dokumentasi pemeliharaan jaringan sekaligus menangani gangguan printer di dua ruangan pada hari yang sama. Sikap Anda...",
      options: [
        "Mengerjakan semuanya secara terburu-buru tanpa memeriksa ulang keakuratan data",
        "Menyusun skala prioritas: menangani gangguan mendesak terlebih dahulu agar operasional berjalan, lalu menyelesaikan laporan aset TI secara sistematis dan tepat waktu",
        "Menolak salah satu tugas dengan alasan beban kerja terlalu berat",
        "Menunda laporan hingga minggu depan tanpa memberi tahu atasan",
        "Meminta rekan lain mengerjakan seluruh laporan Anda sementara Anda bersantai"
      ],
      tkpScores: [3, 5, 1, 2, 1],
      explanation: "Kemampuan memprioritaskan pekerjaan mendesak sambil tetap menuntaskan tanggung jawab administratif secara akurat dan tepat waktu adalah inti profesionalisme (skor 5)."
    },
    {
      id: 39,
      category: "TKP",
      topic: "TIK — Keamanan Siber",
      question: "Anda menerima email mencurigakan yang mengatasnamakan admin pusat Mahkamah Agung, meminta seluruh pegawai segera mengklik tautan dan memasukkan username serta password SIKEP. Tindakan Anda adalah...",
      options: [
        "Segera memasukkan username dan password agar akun tidak terblokir",
        "Tidak mengklik tautan tersebut, memverifikasi keaslian informasi ke saluran resmi pusat, dan mengimbau pegawai lain waspada terhadap phishing",
        "Meneruskan email tersebut ke seluruh pegawai agar mereka mengecek sendiri",
        "Menghapus email tersebut tanpa memberi tahu tim keamanan atau pegawai lain",
        "Mengganti password dengan tanggal lahir agar mudah diingat"
      ],
      tkpScores: [1, 5, 2, 3, 1],
      explanation: "Ini adalah skenario phishing. Tidak mengklik tautan, memverifikasi lewat kanal resmi, dan memberi peringatan ke rekan kerja melindungi instansi dari kebocoran kredensial (skor 5)."
    },
    {
      id: 40,
      category: "TKP",
      topic: "Jejaring Kerja — Tim Lintas Bagian",
      question: "Anda ditugaskan dalam tim proyek integrasi data antara bagian Kesekretariatan dan Kepaniteraan, namun terjadi perbedaan pendapat mengenai format laporan. Sikap Anda adalah...",
      options: [
        "Memaksakan format versi bagian Anda karena Anda paling paham teknisnya",
        "Memfasilitasi diskusi dengan memetakan kebutuhan kedua bagian agar tercipta format standar yang efisien dan disepakati bersama",
        "Membiarkan kedua bagian berdebat dan menunggu keputusan sepihak",
        "Mengundurkan diri dari tim proyek karena tidak suka perdebatan",
        "Membuat dua sistem berbeda yang tidak saling terhubung"
      ],
      tkpScores: [2, 5, 2, 1, 3],
      explanation: "PSTI berperan menjembatani kebutuhan pengguna (Kepaniteraan & Kesekretariatan). Memfasilitasi solusi win-win berbasis kebutuhan bisnis adalah sikap kolaboratif terbaik (skor 5)."
    },
    {
      id: 41,
      category: "TKP",
      topic: "Profesionalisme — Pengembangan Diri",
      question: "Mahkamah Agung akan menerapkan teknologi container dan arsitektur aplikasi baru yang belum pernah Anda gunakan sebelumnya. Sikap Anda adalah...",
      options: [
        "Menunggu pelatihan tatap muka resmi dari pusat baru mau mempelajarinya",
        "Proaktif mempelajari dokumentasi resmi, mencoba simulasi di lingkungan uji (lab), dan berbagi ringkasan pengetahuan dengan tim TI",
        "Merasa cemas dan menyarankan instansi tetap memakai teknologi lama",
        "Meminta tugas dialihkan kepada CPNS lain yang lebih muda",
        "Hanya membaca sekilas tanpa mempraktikkan konfigurasinya"
      ],
      tkpScores: [3, 5, 1, 1, 2],
      explanation: "Inisiatif belajar mandiri, uji coba di lingkungan lab aman, dan berbagi ilmu kepada tim menunjukkan kemauan berkembang dan profesionalisme tinggi (skor 5)."
    },
    {
      id: 42,
      category: "TKP",
      topic: "Sosial Budaya — Empati & Kerja Sama",
      question: "Salah satu rekan satu tim TI sedang mengalami musibah keluarga sehingga harus izin mendadak, padahal hari itu ada jadwal pembaruan rutin jaringan kantor. Sikap Anda...",
      options: [
        "Menuntut rekan tersebut tetap masuk karena itu sudah jadwal piketnya",
        "Menunjukkan empati, berkoordinasi dengan atasan untuk mengambil alih atau membagi tugas pembaruan jaringan agar layanan kantor tetap aman",
        "Menunda pembaruan jaringan sampai rekan tersebut kembali bekerja meskipun berisiko",
        "Mengeluhkan ketidakhadirannya kepada pegawai lain di kantor",
        "Mengerjakan seadanya tanpa melakukan pencatatan dokumentasi"
      ],
      tkpScores: [1, 5, 3, 1, 2],
      explanation: "Empati sosial yang diiringi koordinasi kerja profesional agar tugas instansi tetap berjalan baik mencerminkan keseimbangan Sosial Budaya dan Profesionalisme (skor 5)."
    },
    {
      id: 43,
      category: "TKP",
      topic: "Anti Radikalisme — Konten Digital",
      question: "Saat memeriksa komputer inventaris kantor yang bermasalah, Anda menemukan perangkat tersebut digunakan oleh oknum pegawai untuk menyimpan dan menyebarkan materi intoleran yang bertentangan dengan nilai kebangsaan. Langkah Anda adalah...",
      options: [
        "Menghapus file tersebut diam-diam agar tidak menjadi masalah panjang",
        "Mendokumentasikan temuan secara objektif sesuai prosedur audit TI dan melaporkannya kepada atasan/pejabat berwenang untuk ditindaklanjuti",
        "Membiarkannya karena menganggap hal itu bagian dari kebebasan pribadi di komputer kantor",
        "Menyebarkan informasi temuan tersebut ke media sosial untuk memberi efek jera",
        "Membahasnya sebagai gosip di kantin kantor"
      ],
      tkpScores: [2, 5, 1, 1, 1],
      explanation: "Perangkat dinas milik negara harus bebas dari aktivitas intoleransi/radikalisme. Mendokumentasikan secara objektif dan melaporkan melalui jalur resmi kepada atasan adalah langkah yang tepat dan akuntabel (skor 5)."
    },
    {
      id: 44,
      category: "TKP",
      topic: "Pelayanan Publik — Transparansi",
      question: "Jaringan internet pengadilan mati total selama 30 menit akibat gangguan penyedia layanan (ISP) eksternal sehingga layanan PTSP terhambat. Tindakan komunikasi pelayanan terbaik adalah...",
      options: [
        "Berdiam diri di ruang server sambil menunggu ISP memperbaiki tanpa memberi tahu petugas PTSP",
        "Segera menginformasikan estimasi gangguan kepada petugas PTSP dan masyarakat secara sopan, menghubungi ISP untuk percepatan, serta menyiapkan jalur cadangan (tethering/backup link)",
        "Menyuruh masyarakat pulang semua tanpa penjelasan",
        "Mengatakan bahwa jaringan baik-baik saja agar tidak diprotes",
        "Menonaktifkan telepon kantor supaya tidak banyak yang bertanya"
      ],
      tkpScores: [2, 5, 1, 1, 1],
      explanation: "Transparansi informasi, komunikasi yang menenangkan kepada pengguna layanan, koordinasi pemulihan dengan ISP, dan aktivasi jalur cadangan adalah standar pelayanan publik yang unggul (skor 5)."
    },
    {
      id: 45,
      category: "TKP",
      topic: "TIK — Dokumentasi & SLA",
      question: "Setelah berhasil memperbaiki gangguan berulang pada aplikasi SIPP di tiga komputer panitera pengganti, langkah lanjutan yang paling tepat dilakukan oleh seorang PSTI adalah...",
      options: [
        "Langsung kembali ke meja kerja karena komputer sudah menyala normal",
        "Mencatat akar masalah, langkah perbaikan, dan waktu penyelesaian ke dalam log insiden/dokumentasi teknis sebagai basis pencegahan masalah berulang",
        "Meminta panitera pengganti mengingat sendiri cara perbaikannya",
        "Menghapus riwayat error agar terlihat tidak pernah ada masalah",
        "Menunggu kerusakan terjadi lagi bulan depan baru dicatat"
      ],
      tkpScores: [3, 5, 2, 1, 1],
      explanation: "Sesuai uraian tugas PSTI dan prinsip ITIL 4 (Incident & Problem Management), mendokumentasikan akar masalah dan solusi sangat penting untuk audit, SLA, serta mencegah insiden berulang (skor 5)."
    }
  ]
};

// Perbaiki soal no. 28 agar hanya memiliki tepat 1 jawaban valid!
window.CPNS_DATA.questions[27] = {
  id: 28,
  category: "TIU",
  topic: "Penalaran Analitis — Urutan",
  question: "Lima server (A, B, C, D, E) akan diperiksa berurutan:\n• Server C diperiksa tepat setelah Server A.\n• Server D diperiksa pada urutan kedua.\n• Server E diperiksa lebih awal daripada Server A.\n• Server B diperiksa paling akhir.\nUrutan pemeriksaan dari pertama sampai terakhir adalah...",
  options: [
    "E - D - A - C - B",
    "A - D - C - E - B",
    "E - A - D - C - B",
    "D - E - A - C - B",
    "C - D - A - E - B"
  ],
  correctIndex: 0,
  explanation: "D = urutan 2 dan B = urutan 5 (_ D _ _ B). Karena A dan C berurutan (A lalu C), keduanya hanya bisa menempati posisi 3 dan 4. Tersisa posisi 1 untuk E (memenuhi syarat E lebih awal dari A). Jadi urutannya pasti E - D - A - C - B."
};
