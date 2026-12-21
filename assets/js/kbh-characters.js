/* ==========================================================================
   KAMPUNG BIKIN HAL — CHARACTER ASSETS & EXPRESSION REGISTRY
   6 Original Malaysian Comedy Parody Characters + Hand-Drawn SVG Expressions
   ========================================================================== */
(function (global) {
  'use strict';
  const KBH = (global.KBH = global.KBH || {});

  const CHARACTERS = {
    span_bob: {
      id: 'span_bob',
      name: 'Span Bob Seluar Pelikat',
      shortName: 'Span Bob',
      realName: 'Muhammad Bob bin Span',
      title: 'Sang Penyerap Agung',
      role: 'Pembantu Warung K. Tam',
      img: 'assets/characters/span_bob.jpg',
      color: '#0d9488',
      accent: '#facc15',
      stamp: 'YANG PALING YAKIN!',
      ability: 'Mampu menyerap segala jenis cecair tetapi sukar menyerap ilmu.',
      weakness: 'Terlalu yakin — tiap kali kata "Senang je!", pasti buat silap tak dijangka.',
      intro: {
        narrator: 'Dia merupakan makhluk paling hebat di seluruh dasar lautan Kampung Bikin Hal. Mampu menyerap air 500 kali ganda berat badannya... mampu bertahan dalam tekanan luar biasa. Namun sehingga ke hari ini...',
        punchline: '...masih tidak mampu menyerap apa yang cikgu ajar!',
        setupSfx: 'hero_intro',
        cutSfx: 'record_scratch',
        revealSfx: 'boing',
        stats: [
          { label: 'Penyerapan Cecair', value: '100%', pct: 100 },
          { label: 'Kelajuan', value: '95%', pct: 95 },
          { label: 'Keyakinan', value: '999%', pct: 100, cls: 'is-absurd' },
          { label: 'Kefahaman', value: 'Sedang diproses...', pct: 28, cls: 'is-loading' },
        ],
      },
    },

    pak_tarik: {
      id: 'pak_tarik',
      name: 'Pak Tarik',
      shortName: 'Pak Tarik',
      realName: 'Pak Tarik bin Tapak Sulaiman',
      title: 'Pendekar Teh Tarik 40 Meter',
      role: 'Juara Teh Tarik Mamak',
      img: 'assets/characters/pak_tarik.jpg',
      color: '#ea580c',
      accent: '#fbbf24',
      stamp: 'TEORI SENDIRI!',
      ability: 'Mampu menarik teh sejauh 40 meter tanpa menumpahkan setitik teh.',
      weakness: 'Jawapan 100% salah, tetapi yakinnya macam professor matematik.',
      intro: {
        narrator: 'Legenda gerai mamak dasar laut! Mampu menarik teh buih sejauh 40 meter tanpa menumpahkan walau setitik pun. Namun apabila diminta selesaikan soalan mudah...',
        punchline: '..."Aku tahu jawapan dia, cuma aku tak tahu soalan dia!"',
        setupSfx: 'hero_intro',
        cutSfx: 'record_scratch',
        revealSfx: 'comedy_impact',
        stats: [
          { label: 'Jarak Tarikan Teh', value: '40 Meter', pct: 100 },
          { label: 'Keyakinan Salah', value: '1000%', pct: 100, cls: 'is-absurd' },
          { label: 'Ketepatan Teori', value: '0.5%', pct: 8 },
          { label: 'Status Otak', value: 'Tengah Buih...', pct: 35, cls: 'is-loading' },
        ],
      },
    },

    sotong_suwardi: {
      id: 'sotong_suwardi',
      name: 'Sotong Suwardi',
      shortName: 'Sotong Suwardi',
      realName: 'Suwardi bin Kurita',
      title: 'Pengkritik Lapan Lengan',
      role: 'Juruwang Warung K. Tam',
      img: 'assets/characters/sotong_suwardi.jpg',
      color: '#334155',
      accent: '#94a3b8',
      stamp: 'PENAT HIDUP...',
      ability: 'Mempunyai 8 lengan pantas dan minda tajam untuk membetulkan kesilapan.',
      weakness: 'Kesabaran berbaki 2% akibat melayan kerenah Bob dan Pak Tarik.',
      intro: {
        narrator: 'Dikurniakan lapan lengan yang tangkas, kemeja batik kemas, serunai tradisional, dan minda paling rasional di Kampung Bikin Hal. Impiannya cuma satu...',
        punchline: '..."Ya Allah, panjang lagi ke kelas ni? Aku menyesal datang hari ni."',
        setupSfx: 'suspense',
        cutSfx: 'crickets',
        revealSfx: 'comedy_impact',
        stats: [
          { label: 'Kebijaksanaan', value: '96%', pct: 96 },
          { label: 'Bilangan Lengan', value: '8 Lengan', pct: 100 },
          { label: 'Tahap Kesabaran', value: '2%', pct: 6, cls: 'is-absurd' },
          { label: 'Semangat Kerja', value: 'Sudah Pupus', pct: 12, cls: 'is-loading' },
        ],
      },
    },

    tauke_ktam: {
      id: 'tauke_ktam',
      name: 'Tauke K. Tam',
      shortName: 'Tauke K. Tam',
      realName: 'Kassim bin Tam',
      title: 'Menteri Kewangan Warung',
      role: 'Pemilik Warung K. Tam',
      img: 'assets/characters/tauke_ktam.jpg',
      color: '#b91c1c',
      accent: '#f59e0b',
      stamp: 'KENA CAJ EXTRA!',
      ability: 'Mampu mendengar bunyi syiling 20 sen jatuh dari jarak 3 batu nautika.',
      weakness: 'Menganggap lampu projektor dan kipas kelas sebagai tragedi kewangan.',
      intro: {
        narrator: 'Usahawan ulung Kampung Bikin Hal! Berkopiah putih, berbaju pagoda, kalkulator sentiasa tergantung di leher demi menjaga ekonomi warung. Pesanannya kepada seluruh kelas...',
        punchline: '..."Ilmu tu percuma, tapi slide ni pakai elektrik! Siapa buka lampu ni?!"',
        setupSfx: 'hero_intro',
        cutSfx: 'cash_register',
        revealSfx: 'cash_register',
        stats: [
          { label: 'Cekap Kira Duit', value: '100%', pct: 100 },
          { label: 'Kejimatan Melampau', value: '999%', pct: 100, cls: 'is-absurd' },
          { label: 'Kebaikan Diskaun', value: '0.00%', pct: 3 },
          { label: 'Bil Elektrik', value: 'Trauma Kekal', pct: 88, cls: 'is-loading' },
        ],
      },
    },

    pak_lang_tong: {
      id: 'pak_lang_tong',
      name: 'Pak Lang Tong',
      shortName: 'Pak Lang Tong',
      realName: 'Dr. Pak Lang bin Tong',
      title: 'Dalang Mikroskopik 17 Tahun',
      role: 'Saintis Makmal Baldi Hanyir',
      img: 'assets/characters/pak_lang_tong.jpg',
      color: '#4f46e5',
      accent: '#4ade80',
      stamp: '17 TAHUN KAJI!',
      ability: 'Mencipta mesin berteknologi tinggi yang lebih besar daripada badannya.',
      weakness: 'Setiap rancangan jahat gagal kerana terlupa cucuk plug 3-pin.',
      intro: {
        narrator: 'Saintis licik berkot makmal labuh dengan cermin mata pembesar dan alat kawalan jauh sebesar almari! Setelah 17 tahun penyelidikan rahsia, akhirnya mesin pemusnahnya siap...',
        punchline: '..."Tiada siapa mampu halang aku! ...Eh, lupa cucuk plug."',
        setupSfx: 'thunder',
        cutSfx: 'record_scratch',
        revealSfx: 'boing',
        stats: [
          { label: 'Drama Penjahat', value: '999%', pct: 100, cls: 'is-absurd' },
          { label: 'Saiz Alat Kawalan', value: '500%', pct: 100 },
          { label: 'Saiz Badan', value: '2%', pct: 5 },
          { label: 'Ingat Cucuk Plug', value: '0%', pct: 2, cls: 'is-loading' },
        ],
      },
    },

    cik_sendi: {
      id: 'cik_sendi',
      name: 'Cik Sendi',
      shortName: 'Cik Sendi',
      realName: 'Sendi binti Tupai',
      title: 'Saintis Silat Balang Kuih Raya',
      role: 'Pakar Teknologi & Matematik',
      img: 'assets/characters/cik_sendi.jpg',
      color: '#0f766e',
      accent: '#2dd4bf',
      stamp: '100% TEPAT!',
      ability: 'Pendekar silat Melayu & pencipta gajet canggih berhelmet balang kuih raya.',
      weakness: 'Membina mesin laser satelit hanya untuk menyelesaikan soalan sudut 30 darjah.',
      intro: {
        narrator: 'Cerdas, tangkas bersilat, dan dilengkapi helmet penyelam inovasi tempatan daripada balang kuih raya! Sentiasa bersedia menerangkan konsep matematik dengan tepat...',
        punchline: '...guna laser satelit canggih untuk kira benda yang boleh guna 5 jari je!',
        setupSfx: 'hero_intro',
        cutSfx: 'boing',
        revealSfx: 'victory',
        stats: [
          { label: 'Ketepatan Konsep', value: '100%', pct: 100 },
          { label: 'Langkah Silat', value: '98%', pct: 98 },
          { label: 'Overkill Gajet', value: '500%', pct: 100, cls: 'is-absurd' },
          { label: 'Kalis Air Kuih Raya', value: '100%', pct: 100 },
        ],
      },
    },
  };

  /* Original Hand-Drawn Comic SVG Expression Overlays (Zero Emojis!) */
  const EXPRESSION_SVGS = {
    sweat: `<svg viewBox="0 0 64 64" class="kbh-sweat-drop-anim" aria-hidden="true">
      <path d="M32 6 C32 6 52 30 52 42 C52 53 43 60 32 60 C21 60 12 53 12 42 C12 30 32 6 32 6 Z" fill="#38bdf8" stroke="#141226" stroke-width="5" stroke-linejoin="round"/>
      <ellipse cx="25" cy="39" rx="4.5" ry="7" fill="#ffffff"/>
    </svg>`,
    shock: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <polygon points="32,2 39,20 58,12 46,29 62,40 43,43 46,62 32,48 18,62 21,43 2,40 18,29 6,12 25,20" fill="#fde047" stroke="#141226" stroke-width="4.5" stroke-linejoin="round"/>
      <text x="32" y="42" text-anchor="middle" fill="#dc2626" font-family="Bricolage Grotesque, sans-serif" font-size="30" font-weight="900">!</text>
    </svg>`,
    deadpan: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="6" y="16" width="52" height="32" rx="14" fill="#f8fafc" stroke="#141226" stroke-width="4.5"/>
      <circle cx="21" cy="32" r="4.5" fill="#141226"/><circle cx="32" cy="32" r="4.5" fill="#141226"/><circle cx="43" cy="32" r="4.5" fill="#141226"/>
    </svg>`,
    sparkle: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 4 L38 24 L58 32 L38 40 L32 60 L26 40 L6 32 L26 24 Z" fill="#fde047" stroke="#141226" stroke-width="4.5" stroke-linejoin="round"/>
    </svg>`,
    money: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="26" fill="#facc15" stroke="#141226" stroke-width="5"/>
      <text x="32" y="40" text-anchor="middle" fill="#78350f" font-family="Bricolage Grotesque, sans-serif" font-size="22" font-weight="900">RM</text>
    </svg>`,
    evil: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <polygon points="36,4 14,34 30,34 24,60 50,28 34,28" fill="#facc15" stroke="#141226" stroke-width="4.5" stroke-linejoin="round"/>
    </svg>`,
    question: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="26" fill="#f97316" stroke="#141226" stroke-width="5"/>
      <text x="32" y="43" text-anchor="middle" fill="#fef08a" font-family="Bricolage Grotesque, sans-serif" font-size="34" font-weight="900">?</text>
    </svg>`,
  };

  KBH.CHARACTERS = CHARACTERS;
  KBH.CHARACTER_ORDER = ['span_bob', 'pak_tarik', 'sotong_suwardi', 'tauke_ktam', 'pak_lang_tong', 'cik_sendi'];
  KBH.getExpressionSvg = function (expr) {
    return EXPRESSION_SVGS[expr] || '';
  };
})(window);
