/* ==========================================================================
   KAMPUNG BIKIN HAL — MASTER COMEDY EVENT ENGINE & TEACHER CONTROLS
   - Per-slide floating non-blocking Comedy Dialogue Dock (Slides 1–11)
   - Interactive Character Reaction Toast (Kes Misteri + Uji Kilat + Quizzes)
   - Teacher Comedy & Audio Control Popover (Mute, Music/SFX Vol, Toggle
     Dialogue, 6 Character Intros, Quick SFX Pad, Show/Hide Answer, Reset)
   - Zero auto-advance! 100% teacher-controlled for live 30-min Macro Teaching.
   ========================================================================== */
(function (global) {
  'use strict';
  const KBH = (global.KBH = global.KBH || {});

  const engineState = {
    initialized: false,
    slideNum: 0,
    toastTimer: null,
    correctCounter: 0,
    wrongCounter: 0,
  };

  let teacherPanelEl = null;
  let toastEl = null;

  /* ------------------------------------------------------------------------
     1. BUILD REACTION TOAST & TEACHER PANEL (Bottom Dialogue Dock Removed)
     ------------------------------------------------------------------------ */
  function mountUI() {
    // A. Interactive Reaction Toast (Kes Misteri & Uji Kilat)
    toastEl = document.createElement('div');
    toastEl.className = 'kbh-reaction-toast';
    toastEl.id = 'kbhReactionToast';
    toastEl.setAttribute('role', 'status');
    toastEl.innerHTML = `
      <div class="kbh-rt-pic"><img id="kbhRtImg" src="assets/characters/span_bob.jpg" alt="" /></div>
      <div>
        <div class="kbh-rt-speaker" id="kbhRtSpeaker"></div>
        <div class="kbh-rt-quote" id="kbhRtQuote"></div>
        <div class="kbh-rt-note" id="kbhRtNote"></div>
      </div>
      <button type="button" class="kbh-rt-close" id="kbhRtClose" aria-label="Tutup">&times;</button>
    `;
    document.body.appendChild(toastEl);

    // C. Teacher Comedy & Audio Control Popover
    teacherPanelEl = document.createElement('div');
    teacherPanelEl.className = 'kbh-teacher-panel';
    teacherPanelEl.id = 'kbhTeacherPanel';
    teacherPanelEl.setAttribute('role', 'dialog');
    teacherPanelEl.setAttribute('aria-label', 'Kawalan Komedi & Audio Guru');

    const castHtml = KBH.CHARACTER_ORDER.map((id) => {
      const c = KBH.CHARACTERS[id];
      return `
        <button type="button" class="kbh-cast-btn" data-kbh-intro="${id}" title="Main Pengenalan Superhero ${c.name}">
          <img src="${c.img}" alt="${c.name}" />
          <span>${c.shortName}</span>
        </button>
      `;
    }).join('');

    teacherPanelEl.innerHTML = `
      <div class="kbh-tp-head">
        <div class="kbh-tp-title">Kawalan Guru &middot; Kampung Bikin Hal</div>
        <button type="button" class="kbh-tp-act-btn" id="kbhTpClose">Tutup (C)</button>
      </div>

      <div>
        <div class="kbh-tp-section-label">Pengenalan Karakter (Klik untuk Masuk Dramatik 5 Saat)</div>
        <div class="kbh-tp-cast-grid">${castHtml}</div>
      </div>

      <div class="kbh-tp-row">
        <div>
          <div class="kbh-tp-section-label">Papan Bunyi Komedi Pantas (Kawalan Masa Lawak)</div>
          <div class="kbh-sfx-pad">
            <button type="button" class="kbh-sfx-chip" data-kbh-sfx="record_scratch">Record Scratch</button>
            <button type="button" class="kbh-sfx-chip" data-kbh-sfx="crickets">Cengkerik</button>
            <button type="button" class="kbh-sfx-chip" data-kbh-sfx="boing">Boing!</button>
            <button type="button" class="kbh-sfx-chip" data-kbh-sfx="cash_register">Cha-Ching!</button>
            <button type="button" class="kbh-sfx-chip" data-kbh-sfx="thunder">Guruh Jahat</button>
            <button type="button" class="kbh-sfx-chip" data-kbh-sfx="comedy_impact">Ba-Dum-Tss!</button>
          </div>
        </div>

        <div>
          <div class="kbh-tp-section-label">Pengadun Audio (Muzik &amp; Kesan Bunyi)</div>
          <div class="kbh-audio-box">
            <label class="kbh-slider-row">
              <span>Muzik</span>
              <input type="range" id="kbhMusicVol" min="0" max="100" value="78" />
              <span id="kbhMusicVolVal">78%</span>
            </label>
            <label class="kbh-slider-row">
              <span>SFX</span>
              <input type="range" id="kbhSfxVol" min="0" max="100" value="92" />
              <span id="kbhSfxVolVal">92%</span>
            </label>
          </div>
        </div>
      </div>

      <div class="kbh-tp-actions">
        <button type="button" class="kbh-tp-act-btn is-on" id="kbhMuteBtn">Audio: ON (M)</button>
        <button type="button" class="kbh-tp-act-btn" id="kbhReplaySlideAnimBtn">Ulang Animasi</button>
        <button type="button" class="kbh-tp-act-btn" id="kbhShowAnsBtn">Tunjuk Jawapan</button>
        <button type="button" class="kbh-tp-act-btn" id="kbhHideAnsBtn">Sembunyi Jawapan</button>
        <button type="button" class="kbh-tp-act-btn" id="kbhResetActBtn">Set Semula Aktiviti</button>
      </div>
    `;
    document.body.appendChild(teacherPanelEl);

    bindEvents();
  }

  /* ------------------------------------------------------------------------
     2. NO-OP DIALOGUE HOOKS (Bottom Dialogue Dock Disabled)
     ------------------------------------------------------------------------ */
  function showAdhocQuip() {}
  function toggleDialogue() {}

  /* ------------------------------------------------------------------------
     3. INTERACTIVE CHARACTER REACTION TOAST (CORRECT / WRONG / TWIST / VICTORY)
     ------------------------------------------------------------------------ */
  function showReaction(type, academicNote, customReaction) {
    if (!toastEl) return;
    clearTimeout(engineState.toastTimer);

    let item = customReaction;
    if (!item) {
      if (type === 'correct') {
        const list = KBH.REACTIONS.correct;
        item = list[engineState.correctCounter % list.length];
        engineState.correctCounter += 1;
      } else if (type === 'wrong') {
        const list = KBH.REACTIONS.wrong;
        item = list[engineState.wrongCounter % list.length];
        engineState.wrongCounter += 1;
      } else if (type === 'twist') {
        item = KBH.REACTIONS.twist;
      } else if (type === 'victory') {
        item = KBH.REACTIONS.victory;
      }
    }
    if (!item) return;

    const c = KBH.CHARACTERS[item.char] || KBH.CHARACTERS.span_bob;
    document.getElementById('kbhRtImg').src = c.img;
    document.getElementById('kbhRtImg').alt = c.name;
    document.getElementById('kbhRtSpeaker').textContent = `${c.name} · ${c.title}`;
    document.getElementById('kbhRtQuote').textContent = `“${item.quote}”`;
    document.getElementById('kbhRtNote').textContent = academicNote || '';

    toastEl.classList.remove('is-win', 'is-miss', 'is-twist');
    toastEl.classList.add(type === 'wrong' ? 'is-miss' : type === 'twist' ? 'is-twist' : 'is-win', 'is-shown');

    if (type === 'wrong') KBH.audio.play('boing');
    else if (type === 'twist') KBH.audio.play('record_scratch');
    else if (type === 'victory') KBH.audio.play('victory');
    else KBH.audio.play('comedy_impact');

    engineState.toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-shown');
    }, 5200);
  }

  /* ------------------------------------------------------------------------
     4. TEACHER PANEL ACTIONS (SHOW/HIDE ANSWER, RESET, REPLAY, AUDIO MIXER)
     ------------------------------------------------------------------------ */
  function syncAudioUI() {
    const muteBtn = document.getElementById('kbhMuteBtn');
    const mVol = document.getElementById('kbhMusicVol');
    const sVol = document.getElementById('kbhSfxVol');
    const mVal = document.getElementById('kbhMusicVolVal');
    const sVal = document.getElementById('kbhSfxVolVal');
    const muted = KBH.audio.isMuted();
    if (muteBtn) {
      muteBtn.classList.toggle('is-on', !muted);
      muteBtn.textContent = muted ? 'Audio: SENYAP (M)' : 'Audio: ON (M)';
    }
    const mv = Math.round(KBH.audio.getMusicVolume() * 100);
    const sv = Math.round(KBH.audio.getSfxVolume() * 100);
    if (mVol) mVol.value = String(mv);
    if (sVol) sVol.value = String(sv);
    if (mVal) mVal.textContent = `${mv}%`;
    if (sVal) sVal.textContent = `${sv}%`;
  }

  function toggleTeacherPanel(force) {
    if (!teacherPanelEl) return;
    const willOpen = force !== undefined ? Boolean(force) : !teacherPanelEl.classList.contains('is-open');
    teacherPanelEl.classList.toggle('is-open', willOpen);
  }

  function controlActiveSlideAnswers(mode) {
    const activeSlide = document.querySelector('.slide.active');
    if (!activeSlide) return;
    // Slides with step-by-step working (5, 7, 8, 9, 10)
    const nextBtn = activeSlide.querySelector('[data-step-next]');
    const resetBtn = activeSlide.querySelector('[data-step-reset]');
    if (mode === 'show' && nextBtn) {
      for (let i = 0; i < 8; i++) {
        if (!nextBtn.disabled) nextBtn.click();
      }
      return;
    }
    if ((mode === 'hide' || mode === 'reset') && resetBtn) {
      resetBtn.click();
      return;
    }
    // Slide 11 Uji Kilat cards
    const cards = Array.from(activeSlide.querySelectorAll('.flip-card'));
    if (cards.length) {
      cards.forEach((card) => {
        const flipped = card.classList.contains('is-flipped');
        if (mode === 'show' && !flipped) card.click();
        if ((mode === 'hide' || mode === 'reset') && flipped) card.click();
      });
      return;
    }
    // Slide 4 hand reset
    const handReset = activeSlide.querySelector('#handResetBtn');
    if (mode === 'reset' && handReset) handReset.click();
  }

  function bindEvents() {
    document.getElementById('kbhRtClose').addEventListener('click', () => {
      toastEl.classList.remove('is-shown');
    });

    // Teacher Panel buttons
    document.getElementById('kbhTpClose').addEventListener('click', () => toggleTeacherPanel(false));
    teacherPanelEl.querySelectorAll('[data-kbh-intro]').forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleTeacherPanel(false);
        KBH.intro.play(btn.getAttribute('data-kbh-intro'));
      });
    });
    teacherPanelEl.querySelectorAll('[data-kbh-sfx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (KBH.audio.isMuted()) KBH.audio.setMuted(false);
        KBH.audio.play(btn.getAttribute('data-kbh-sfx'));
      });
    });
    document.getElementById('kbhMusicVol').addEventListener('input', (e) => {
      KBH.audio.setMusicVolume(Number(e.target.value) / 100);
    });
    document.getElementById('kbhSfxVol').addEventListener('input', (e) => {
      KBH.audio.setSfxVolume(Number(e.target.value) / 100);
    });
    document.getElementById('kbhMuteBtn').addEventListener('click', () => {
      KBH.audio.toggleMute();
    });
    document.getElementById('kbhReplaySlideAnimBtn').addEventListener('click', () => {
      toggleTeacherPanel(false);
      const activeSlide = document.querySelector('.slide.active');
      if (activeSlide) {
        activeSlide.classList.remove('active');
        void activeSlide.offsetWidth;
        activeSlide.classList.add('active');
      }
      if (engineState.slideNum === 0 && global.deckApp && global.deckApp.playComicSfx) {
        global.deckApp.playComicSfx(1);
      }
    });
    document.getElementById('kbhShowAnsBtn').addEventListener('click', () => {
      controlActiveSlideAnswers('show');
      toggleTeacherPanel(false);
    });
    document.getElementById('kbhHideAnsBtn').addEventListener('click', () => {
      controlActiveSlideAnswers('hide');
      toggleTeacherPanel(false);
    });
    document.getElementById('kbhResetActBtn').addEventListener('click', () => {
      controlActiveSlideAnswers('reset');
      toggleTeacherPanel(false);
    });

    const navBtn = document.getElementById('openKbhPanelBtn');
    if (navBtn) {
      navBtn.addEventListener('click', () => toggleTeacherPanel());
    }

    KBH.audio.onChange(syncAudioUI);
    syncAudioUI();

    // Global keyboard hooks (Capture phase for Intro overlay; bubble for Teacher shortcuts)
    global.addEventListener('keydown', (e) => {
      const tag = e.target && e.target.tagName;
      if (e.target && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(tag))) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (KBH.intro && KBH.intro.isOpen()) {
        if (e.key === 'Escape') {
          e.preventDefault(); e.stopImmediatePropagation();
          KBH.intro.close();
          return;
        }
        if (e.key === ' ' || e.key === 'ArrowRight' || e.key === 'Enter') {
          e.preventDefault(); e.stopImmediatePropagation();
          KBH.intro.advanceOrClose();
          return;
        }
      }

      if (e.key === 'Escape' && teacherPanelEl && teacherPanelEl.classList.contains('is-open')) {
        e.preventDefault();
        toggleTeacherPanel(false);
        return;
      }

      if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        toggleTeacherPanel();
      } else if (e.key === 'i' || e.key === 'I') {
        e.preventDefault();
        KBH.intro.play('span_bob');
      } else if (e.key === 'm' || e.key === 'M') {
        if (engineState.slideNum !== 0) {
          e.preventDefault();
          KBH.audio.toggleMute();
        }
      }
    }, true);
  }

  function onSlideChange(slideNum) {
    engineState.slideNum = Number(slideNum);
    toggleTeacherPanel(false);
  }

  KBH.engine = {
    init() {
      if (engineState.initialized) return;
      engineState.initialized = true;
      mountUI();
      const active = document.querySelector('.slide.active');
      const num = active ? Number(active.getAttribute('data-slide')) : 0;
      onSlideChange(num);
    },
    onSlideChange,
    showReaction,
    showAdhocQuip,
    toggleTeacherPanel,
    toggleDialogue,
    nextBeat() {},
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => KBH.engine.init());
  } else {
    KBH.engine.init();
  }
})(window);
