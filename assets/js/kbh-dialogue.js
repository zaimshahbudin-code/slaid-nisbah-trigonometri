/* ==========================================================================
   KAMPUNG BIKIN HAL — COMEDY DIALOGUE SCRIPTS & INTERACTIVE REACTION BANK
   100% tailored to Matematik Tingkatan 3 (KSSM) Bab 5: Nisbah Trigonometri
   (SP 5.1.5 & SP 5.1.6) — Natural Malaysian comedy with Setup & Punchline.
   ========================================================================== */
(function (global) {
  'use strict';
  const KBH = (global.KBH = global.KBH || {});

  /* Per-Slide Teacher-Paced Comedy Sequences (Slides 1 to 11; Slide 0 has its own 6-panel comic) */
  const SLIDE_SCRIPTS = {
    // SLIDE 1: SET INDUKSI — TEMPAT KEJADIAN WARUNG K. TAM & TANGGA PENYUSUP (ZERO MATH SPOILERS)
    1: [
      {
        char: 'tauke_ktam',
        expr: 'money',
        anim: 'shake',
        sfx: 'cash_register',
        text: 'Resipi Burger Ketam Rangup hilang, lampu pejabat pun menyala sampai pagi! Siapa buka lampu ni?!',
        stageCue: 'WARUNG K. TAM',
      },
      {
        char: 'span_bob',
        expr: 'sparkle',
        anim: 'squash',
        sfx: 'boing',
        text: 'Jangan risau bos! Saya dah bersedia! Senang je nak uji tangga penyusup ni — letak je tegak-tegak!',
        punchline: 'Eh... kalau tegak sangat, belum sempat panjat saya dah jatuh dulu ke?',
        delayMs: 900,
        punchSfx: 'record_scratch',
      },
      {
        char: 'sotong_suwardi',
        expr: 'deadpan',
        anim: 'deadpan',
        sfx: 'crickets',
        stageCue: 'MEMANDANG KAMERA',
        text: 'Aku ada lapan tangan, satu pun tak mampu nak tahan tangga Bob. Murid-murid, cuba uji kedudukan tangga di sebelah — dan pilih tekaan suspek awal!',
      },
    ],

    // SLIDE 2: OBJEKTIF PEMBELAJARAN (BAB 5: NISBAH TRIGONOMETRI)
    2: [
      {
        char: 'tauke_ktam',
        expr: 'money',
        anim: 'pop',
        sfx: 'cash_register',
        text: 'Ilmu Nisbah Trigonometri hari ni percuma, murid-murid... tapi slide projektor ni pakai elektrik. Jadi fokus betul-betul!',
      },
      {
        char: 'span_bob',
        expr: 'question',
        anim: 'squash',
        sfx: 'boing',
        text: 'Saya dah bersedia cikgu!! Semangat 999%!',
        punchline: '...Eh, trigonometri tu nama menu baru kat Warung K. Tam ke?',
        delayMs: 950,
        punchSfx: 'crickets',
      },
      {
        char: 'cik_sendi',
        expr: 'sparkle',
        anim: 'pop',
        sfx: 'comedy_impact',
        text: 'Bukan menu, Bob! Hari ni kita kuasai dua kemahiran penting: SP 5.1.5 (sudut khas bentuk surd tanpa kalkulator) dan SP 5.1.6 (songsangan cari sudut)!',
      },
    ],

    // SLIDE 3: PERKEMBANGAN 1a — KENALI ISTILAH: BENTUK SURD
    3: [
      {
        char: 'cik_sendi',
        expr: 'sparkle',
        anim: 'pop',
        text: 'Bentuk surd macam √3 mempunyai nilai perpuluhan 1.7320508… yang tak pernah berhenti. Jadi kita kekalkan tanda √ supaya jawapan 100% tepat!',
      },
      {
        char: 'pak_tarik',
        expr: 'sweat',
        anim: 'squash',
        sfx: 'boing',
        stageCue: 'MISKONSEPSI',
        text: 'Aku ada satu teori! 1.7320508… panjang sangat nak tulis — kita bundarkan je √3 terus jadi 2! Senang!',
        punchline: '(Murid-murid: betul ke teori Pak Tarik ni?)',
        delayMs: 850,
        punchSfx: 'record_scratch',
      },
      {
        char: 'sotong_suwardi',
        expr: 'deadpan',
        anim: 'deadpan',
        sfx: 'comedy_impact',
        text: 'Kalau kau bundar √3 jadi 2, habis semua jambatan Kampung Bikin Hal runtuh. Kekalkan je √3 — jimat dakwat, jawapan pun tepat.',
      },
    ],

    // SLIDE 4: PERKEMBANGAN 1b — TEKNIK 5 JARI INTERAKTIF (30°, 45°, 60°)
    4: [
      {
        char: 'cik_sendi',
        expr: 'sparkle',
        anim: 'pop',
        text: 'Sebenarnya aku dah bina laser satelit untuk kira sudut khas... tapi cikgu kata guna Teknik 5 Jari tangan kiri lagi laju! Jari bawah = sinus, jari atas = kosinus.',
      },
      {
        char: 'span_bob',
        expr: 'shock',
        anim: 'shake',
        sfx: 'boing',
        text: 'Senang je ni cikgu! Saya dah lipat jari 30 darjah...',
        punchline: '...eh, kenapa saya terlipat ibu jari kaki?!',
        delayMs: 900,
        punchSfx: 'record_scratch',
      },
      {
        char: 'sotong_suwardi',
        expr: 'deadpan',
        anim: 'deadpan',
        sfx: 'crickets',
        stageCue: 'MEMANDANG KAMERA',
        text: 'Ya Allah... murid-murid, angkat tangan KIRI ikut cikgu, jangan ikut Bob. Cuba klik 30°, 45°, dan 60° pada skrin!',
      },
    ],

    // SLIDE 5: PERKEMBANGAN 2a — CONTOH 1 (4 sin 60° − tan 60° TANPA KALKULATOR)
    5: [
      {
        char: 'pak_tarik',
        expr: 'sweat',
        anim: 'squash',
        sfx: 'boing',
        stageCue: 'BANTU BETULKAN!',
        text: 'Kalau ikut pengiraan aku... 4 sin 60° − tan 60° jawapannya 4! Sebab sin 60° dengan tan 60° tolak-tolak terus hilang!',
        punchline: 'Betul kan? Aku yakin 1000%!',
        delayMs: 800,
        punchSfx: 'record_scratch',
      },
      {
        char: 'sotong_suwardi',
        expr: 'deadpan',
        anim: 'deadpan',
        sfx: 'crickets',
        text: 'Aku menyesal datang hari ni. Tak boleh potong sesuka hati, Pak Tarik! Murid-murid, semak nilai sin 60° dan tan 60° daripada Teknik 5 Jari dulu.',
      },
      {
        char: 'cik_sendi',
        expr: 'sparkle',
        anim: 'pop',
        sfx: 'comedy_impact',
        text: 'Gantikan sin 60° = √3/2 dan tan 60° = √3. Bila 4(√3/2) diringkaskan jadi 2√3, maka 2√3 − √3 = √3! Kemas dan tepat!',
      },
    ],

    // SLIDE 6: PERKEMBANGAN 2b — KONSEP SONGSANGAN (sin⁻¹, kos⁻¹, tan⁻¹)
    6: [
      {
        char: 'pak_lang_tong',
        expr: 'evil',
        anim: 'shake',
        sfx: 'thunder',
        text: 'Akhirnya! Setelah 17 tahun penyelidikan! Aku dah kunci kod pintu rahsia guna songsangan trigonometri! Tiada siapa mampu pecahkan!',
        punchline: '...Eh, lupa cucuk plug kalkulator.',
        delayMs: 950,
        punchSfx: 'record_scratch',
      },
      {
        char: 'pak_tarik',
        expr: 'question',
        anim: 'squash',
        sfx: 'boing',
        stageCue: 'MISKONSEPSI!',
        text: 'Oh, sin⁻¹ tu maksudnya 1 per sin, kan? Sama macam kuasa negatif satu!',
      },
      {
        char: 'cik_sendi',
        expr: 'shock',
        anim: 'pop',
        sfx: 'comedy_impact',
        text: 'SALAH! sin⁻¹ BUKAN 1/sin! Ia bermaksud kita patah balik daripada nilai nisbah untuk mencari sudut. Kunci utamanya: tekan butang SHIFT dahulu!',
      },
    ],

    // SLIDE 7: PERKEMBANGAN 2c — CONTOH 2 (DIBERI sin θ = 0.6, CARI θ)
    7: [
      {
        char: 'span_bob',
        expr: 'sparkle',
        anim: 'squash',
        sfx: 'boing',
        text: 'Senang je ni cikgu! Diberi sin θ = 0.6, saya terus tekan sin, tekan 0.6, tekan sama dengan!',
        punchline: 'Eh... kenapa kalkulator bagi 0.0104?! Mana sudut 36.9°?!',
        delayMs: 900,
        punchSfx: 'record_scratch',
      },
      {
        char: 'sotong_suwardi',
        expr: 'deadpan',
        anim: 'deadpan',
        sfx: 'crickets',
        text: 'Sebab kau lupa tekan SHIFT dulu, Bob. Urutan tepat: SHIFT → sin → 0.6 → = untuk dapat 36.87° ≈ 36.9°.',
      },
      {
        char: 'tauke_ktam',
        expr: 'money',
        anim: 'pop',
        sfx: 'cash_register',
        text: 'Lepas tu jangan lupa tekan butang [° ′ ″] untuk tukar jadi 36° 52′! Tersilap satu minit pun rugi masa — masa itu duit!',
      },
    ],

    // SLIDE 8: PERKEMBANGAN 3 — CABARAN SOALAN 1 (2 kos 30° + tan 60°)
    8: [
      {
        char: 'tauke_ktam',
        expr: 'money',
        anim: 'pop',
        sfx: 'cash_register',
        text: 'Misi pertama! Selesaikan 2 kos 30° + tan 60° dalam bentuk surd tanpa kalkulator. Kalau curi-curi guna kalkulator, yang tu kena caj tambahan RM50!',
      },
      {
        char: 'pak_tarik',
        expr: 'sweat',
        anim: 'squash',
        sfx: 'boing',
        text: 'Aku tahu jawapan dia, cuma aku tak tahu soalan dia.',
        punchline: 'Murid-murid, tolong kirakan guna Teknik 5 Jari sebelum pemasa tamat!',
        delayMs: 850,
        punchSfx: 'comedy_impact',
      },
    ],

    // SLIDE 9: PERKEMBANGAN 3 — CABARAN SOALAN 2 (kos x = 0.6)
    9: [
      {
        char: 'pak_lang_tong',
        expr: 'evil',
        anim: 'shake',
        sfx: 'thunder',
        text: 'Muahaha! Ini kod keselamatan pintu pejabat: kos x = 0.6! Cari x dalam (a) 1 tempat perpuluhan dan (b) darjah dan minit terdekat!',
      },
      {
        char: 'span_bob',
        expr: 'question',
        anim: 'squash',
        sfx: 'boing',
        text: 'Saya dah bersedia! Tekan SHIFT → sin → 0.6!',
        punchline: '...Eh, bukan sin ke?!',
        delayMs: 800,
        punchSfx: 'record_scratch',
      },
      {
        char: 'sotong_suwardi',
        expr: 'deadpan',
        anim: 'deadpan',
        sfx: 'crickets',
        text: 'Soalan tulis KOS, Bob. Tekan SHIFT → cos → 0.6 → =, kemudian [° ′ ″]. Kalau tersilap tekan sin, dapat sudut orang lain!',
      },
    ],

    // SLIDE 10: PERKEMBANGAN 3 — CABARAN SOALAN 3 (SEGI TIGA PQR: PQ=5, QR=12)
    10: [
      {
        char: 'cik_sendi',
        expr: 'sparkle',
        anim: 'pop',
        text: 'Inilah aplikasi sebenar untuk mengukur sudut tangga penyusup! Kita tahu sisi bertentangan (5 cm) dan bersebelahan (12 cm). Nisbah mana yang menghubungkan kedua-duanya?',
      },
      {
        char: 'span_bob',
        expr: 'sparkle',
        anim: 'squash',
        sfx: 'comedy_impact',
        text: 'Saya dah bersedia! Bertentangan per Bersebelahan — itu TOA! Jadi tan x = 5/12, tekan SHIFT → tan → (5/12) → = → [° ′ ″]!',
      },
      {
        char: 'sotong_suwardi',
        expr: 'shock',
        anim: 'shake',
        sfx: 'boing',
        stageCue: 'TERKEJUT BESAR',
        text: 'Tunggu sekejap... jawapan Bob BETUL?! Aku mimpi ke ni?! Tahniah Bob — akhirnya kau serap ilmu jugak!',
      },
    ],

    // SLIDE 11: PENUTUP — CALLBACK SET INDUKSI, RUMUSAN & UJI KILAT
    11: [
      {
        char: 'tauke_ktam',
        expr: 'money',
        anim: 'pop',
        sfx: 'cash_register',
        stageCue: 'CALLBACK SET INDUKSI',
        text: 'Resipi Burger Ketam Rangup dah selamat, sudut tangga penyusup dah terjawab... dan lampu pejabat akhirnya dah ditutup! Jimat RM4.50 bulan ni!',
      },
      {
        char: 'span_bob',
        expr: 'sparkle',
        anim: 'squash',
        sfx: 'victory',
        text: 'Hari ni saya akhirnya berjaya serap DUA ilmu padu: Teknik 5 Jari untuk bentuk surd dan butang SHIFT untuk songsangan!',
      },
      {
        char: 'sotong_suwardi',
        expr: 'deadpan',
        anim: 'deadpan',
        sfx: 'comedy_impact',
        stageCue: 'PUNCHLINE PENUTUP',
        text: 'Baguslah kalau ingat... kita tengok minggu depan siapa yang masih ingat sin 30° tanpa terlipat jari kaki. Jom habiskan Uji Kilat!',
      },
    ],
  };

  /* Interactive Character Reaction Bank (Section 7 — Zero Shaming + Academic Feedback!) */
  const REACTIONS = {
    correct: [
      { char: 'span_bob', expr: 'sparkle', quote: 'HAH! Aku dah agak dah! Memang tepat jawapan pasukan kau!' },
      { char: 'pak_tarik', expr: 'sweat', quote: 'Sama macam jawapan aku! Cuma tadi aku tak sempat nak sebut je.' },
      { char: 'sotong_suwardi', expr: 'deadpan', quote: 'Akhirnya, ada juga yang faham dalam Kampung Bikin Hal ni. Tahniah.' },
      { char: 'cik_sendi', expr: 'sparkle', quote: 'Kemah! Ketepatan pengiraan korang kalahkan mesin laser aku!' },
    ],
    wrong: [
      { char: 'span_bob', expr: 'question', quote: 'Eh, cuba kita tengok balik sama-sama! Hampir dah tu!' },
      { char: 'pak_tarik', expr: 'sweat', quote: 'Bagus! Sekarang kita sama-sama tak tahu... jom kira semula pelan-pelan!' },
      { char: 'sotong_suwardi', expr: 'deadpan', quote: 'Cuba perhatikan semula sudut dan nisbah yang diberikan. Boleh cuba lagi!' },
    ],
    twist: {
      char: 'pak_lang_tong',
      expr: 'shock',
      quote: 'APA?! BUKAN AKU?! Penat aku tulis ucapan penjahat 17 muka surat — rupa-rupanya PAK TARIK?!',
    },
    victory: {
      char: 'pak_tarik',
      expr: 'sweat',
      quote: 'Eh, itu botol resipi rahsia ke?! Aku ingat sirap teh tarik 40 meter sebab aku lapar malam tadi!',
    },
    // Optional micro-quips when clicking Slide 4 angles or Slide 1 ladder presets
    angleQuips: {
      30: { char: 'cik_sendi', expr: 'sparkle', text: 'Sudut 30°: 1 jari di bawah → sin 30° = 1/2; 3 jari di atas → kos 30° = √3/2!' },
      45: { char: 'span_bob', expr: 'sparkle', text: 'Sudut 45° paling seronok! Atas 2 jari, bawah 2 jari — sin 45° dan kos 45° sama nilai (√2/2), jadi tan 45° = 1!' },
      60: { char: 'sotong_suwardi', expr: 'deadpan', text: 'Sudut 60°: 3 jari di bawah → sin 60° = √3/2; 1 jari di atas → kos 60° = 1/2. Jangan terbalik dengan 30°.' },
    },
    ladderQuips: {
      safe: { char: 'cik_sendi', expr: 'sparkle', text: 'Kedudukan SEIMBANG! Jarak tapak tangga ngam — penyusup dapat panjat sampai tingkap pejabat dengan stabil.' },
      steep: { char: 'span_bob', expr: 'shock', text: 'ADUH! Terlalu CURAM! Kalau saya panjat macam ni, terus jatuh terlentang dengan kain pelikat sekali!' },
      flat: { char: 'tauke_ktam', expr: 'money', text: 'Terlalu LANDAI! Tangga boleh tergelincir pecahkan pasu bunga warung aku — siapa nak bayar ganti rugi?!' },
    },
  };

  KBH.SLIDE_SCRIPTS = SLIDE_SCRIPTS;
  KBH.REACTIONS = REACTIONS;
})(window);
