/* ==========================================================================
   KAMPUNG BIKIN HAL — DRAMATIC SUPERHERO PARODY CHARACTER INTRO SYSTEM
   4–8 second theatrical entrance with Setup Narrator -> Sudden Music Cut ->
   Comic Freeze Frame -> Speed Lines -> Absurd Stats -> Skip & Replay!
   ========================================================================== */
(function (global) {
  'use strict';
  const KBH = (global.KBH = global.KBH || {});

  let backdropEl = null;
  let stageEl = null;
  let currentCharId = null;
  let phase = 'idle'; // 'setup' | 'punch' | 'reveal'
  let timers = [];

  function clearTimers() {
    timers.forEach((t) => clearTimeout(t));
    timers = [];
  }

  function ensureDom() {
    if (backdropEl) return;
    backdropEl = document.createElement('div');
    backdropEl.className = 'kbh-intro-backdrop';
    backdropEl.id = 'kbhIntroBackdrop';
    backdropEl.setAttribute('role', 'dialog');
    backdropEl.setAttribute('aria-modal', 'true');
    backdropEl.setAttribute('aria-label', 'Pengenalan Karakter Kampung Bikin Hal');
    backdropEl.innerHTML = `
      <div class="kbh-intro-stage" id="kbhIntroStage">
        <div class="kbh-intro-rays" aria-hidden="true"></div>
        <div class="kbh-intro-flash" aria-hidden="true"></div>

        <header class="kbh-intro-topbar">
          <div class="kbh-intro-brand">
            <span class="kbh-intro-pill">PENGENALAN WATAK</span>
            <span class="kbh-intro-world">Dunia <span>Kampung Bikin Hal</span></span>
          </div>
          <div class="kbh-intro-ctrls">
            <button type="button" class="kbh-intro-btn" id="kbhIntroReplayBtn">Ulang</button>
            <button type="button" class="kbh-intro-btn" id="kbhIntroNextCharBtn">Watak Seterusnya &rarr;</button>
            <button type="button" class="kbh-intro-btn is-skip" id="kbhIntroSkipBtn">Langkau / Tutup (Esc)</button>
          </div>
        </header>

        <section class="kbh-intro-setup" id="kbhIntroSetup">
          <span class="kbh-narrator-kicker">NARATOR DRAMATIK</span>
          <p class="kbh-narrator-quote" id="kbhNarratorQuote"></p>
          <div class="kbh-narrator-punch" id="kbhNarratorPunch"></div>
          <span class="kbh-intro-tap-hint">Tekan Space atau klik untuk dedah karakter serta-merta &middot; Tiada auto-tukar slaid</span>
        </section>

        <section class="kbh-intro-reveal" id="kbhIntroReveal">
          <div class="kbh-hero-frame" id="kbhHeroFrame">
            <span class="kbh-hero-stamp" id="kbhHeroStamp"></span>
            <img id="kbhHeroImg" src="" alt="" />
            <span class="kbh-hero-realname" id="kbhHeroRealName"></span>
          </div>
          <div class="kbh-hero-info">
            <span class="kbh-hero-title-tag" id="kbhHeroTitleTag"></span>
            <h2 class="kbh-hero-name" id="kbhHeroName"></h2>
            <div class="kbh-hero-punch-box" id="kbhHeroPunchBox"></div>
            <div class="kbh-hero-stats" id="kbhHeroStats"></div>
            <div class="kbh-hero-weakness" id="kbhHeroWeakness"></div>
          </div>
        </section>
      </div>
    `;
    document.body.appendChild(backdropEl);
    stageEl = document.getElementById('kbhIntroStage');

    document.getElementById('kbhIntroSkipBtn').addEventListener('click', close);
    document.getElementById('kbhIntroReplayBtn').addEventListener('click', () => {
      if (currentCharId) play(currentCharId);
    });
    document.getElementById('kbhIntroNextCharBtn').addEventListener('click', () => {
      const order = KBH.CHARACTER_ORDER || [];
      const idx = order.indexOf(currentCharId);
      const nextId = order[(idx + 1) % order.length];
      if (nextId) play(nextId);
    });
    document.getElementById('kbhIntroSetup').addEventListener('click', () => {
      if (phase === 'setup') triggerPunchline();
      else if (phase === 'punch') triggerReveal();
    });
    backdropEl.addEventListener('click', (e) => {
      if (e.target === backdropEl) close();
    });
  }

  function triggerPunchline() {
    clearTimers();
    const c = KBH.CHARACTERS[currentCharId];
    if (!c) return;
    phase = 'punch';
    const punchEl = document.getElementById('kbhNarratorPunch');
    if (punchEl) punchEl.classList.add('is-shown');
    if (KBH.audio) KBH.audio.play(c.intro.cutSfx || 'record_scratch', { cutMusic: true });

    timers.push(setTimeout(() => {
      triggerReveal();
    }, 1550));
  }

  function triggerReveal() {
    clearTimers();
    const c = KBH.CHARACTERS[currentCharId];
    if (!c) return;
    phase = 'reveal';
    stageEl.classList.add('phase-reveal');
    if (KBH.audio) KBH.audio.play(c.intro.revealSfx || 'comedy_impact');

    // Animate stat bars smoothly right after reveal frame
    requestAnimationFrame(() => {
      stageEl.querySelectorAll('.kbh-stat-fill').forEach((bar) => {
        bar.style.width = bar.getAttribute('data-pct') + '%';
      });
    });
  }

  function play(charId) {
    const c = KBH.CHARACTERS && KBH.CHARACTERS[charId];
    if (!c) return;
    ensureDom();
    clearTimers();
    currentCharId = charId;
    phase = 'setup';

    stageEl.classList.remove('phase-reveal');
    stageEl.style.setProperty('--kbh-hero-accent', c.accent || '#facc15');

    const quoteEl = document.getElementById('kbhNarratorQuote');
    const punchEl = document.getElementById('kbhNarratorPunch');
    quoteEl.textContent = `“${c.intro.narrator}”`;
    punchEl.textContent = c.intro.punchline;
    punchEl.classList.remove('is-shown');

    document.getElementById('kbhHeroImg').src = c.img;
    document.getElementById('kbhHeroImg').alt = c.name;
    document.getElementById('kbhHeroStamp').textContent = c.stamp;
    document.getElementById('kbhHeroRealName').textContent = c.realName;
    document.getElementById('kbhHeroTitleTag').textContent = c.title;
    document.getElementById('kbhHeroName').textContent = c.name;
    document.getElementById('kbhHeroPunchBox').textContent = `${c.intro.punchline} — ${c.ability}`;
    document.getElementById('kbhHeroWeakness').innerHTML = `<strong>KELEMAHAN:</strong> <span>${c.weakness}</span>`;
    document.getElementById('kbhHeroStats').innerHTML = c.intro.stats.map((s) => `
      <div class="kbh-stat-card">
        <div class="kbh-stat-head"><span>${s.label}</span><span class="kbh-stat-val">${s.value}</span></div>
        <div class="kbh-stat-track"><div class="kbh-stat-fill ${s.cls || ''}" data-pct="${s.pct}" style="width:0%;"></div></div>
      </div>
    `).join('');

    backdropEl.classList.add('is-open');
    if (KBH.audio) KBH.audio.play(c.intro.setupSfx || 'hero_intro');

    // Dramatic 2.4s narrator buildup -> sudden music cut + punchline -> 1.55s -> freeze-frame reveal (~4s total buildup, ~5.5s complete!)
    timers.push(setTimeout(() => {
      triggerPunchline();
    }, 2400));
  }

  function close() {
    clearTimers();
    phase = 'idle';
    if (backdropEl) backdropEl.classList.remove('is-open');
    if (KBH.audio) KBH.audio.stopAll();
  }

  function isOpen() {
    return Boolean(backdropEl && backdropEl.classList.contains('is-open'));
  }

  function advanceOrClose() {
    if (!isOpen()) return false;
    if (phase === 'setup') { triggerPunchline(); return true; }
    if (phase === 'punch') { triggerReveal(); return true; }
    close();
    return true;
  }

  KBH.intro = { play, close, isOpen, advanceOrClose };
})(window);
