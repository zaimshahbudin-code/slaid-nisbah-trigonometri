/* ==========================================================================
   KAMPUNG BIKIN HAL — OFFLINE-SAFE AUDIO CONTROLLER (SAFARI & CHROME READY)
   Manages Comic SFX + Comedy SFX + Intro Music with independent Music/SFX
   volume sliders, Mute/Unmute, Replay, Stop, and Web Audio fallback.
   ========================================================================== */
(function (global) {
  'use strict';
  const KBH = (global.KBH = global.KBH || {});

  const SOUND_MAP = {
    // 6 Comic Panel WAVs
    comic_1: { src: 'assets/comic/sfx/sfx_01_night_ocean.wav', channel: 'sfx' },
    comic_2: { src: 'assets/comic/sfx/sfx_02_sneaky_ladder.wav', channel: 'sfx' },
    comic_3: { src: 'assets/comic/sfx/sfx_03_vault_heist.wav', channel: 'sfx' },
    comic_4: { src: 'assets/comic/sfx/sfx_04_shocked_panic.wav', channel: 'sfx' },
    comic_5: { src: 'assets/comic/sfx/sfx_05_cctv_snap.wav', channel: 'sfx' },
    comic_6: { src: 'assets/comic/sfx/sfx_06_detective_hook.wav', channel: 'sfx' },
    // 10 Original Malaysian Comedy WAVs
    hero_intro: { src: 'assets/comic/sfx/kbh_hero_intro.wav', channel: 'music' },
    record_scratch: { src: 'assets/comic/sfx/kbh_record_scratch.wav', channel: 'sfx' },
    crickets: { src: 'assets/comic/sfx/kbh_crickets.wav', channel: 'sfx' },
    boing: { src: 'assets/comic/sfx/kbh_boing.wav', channel: 'sfx' },
    thunder: { src: 'assets/comic/sfx/kbh_thunder.wav', channel: 'sfx' },
    cash_register: { src: 'assets/comic/sfx/kbh_cash_register.wav', channel: 'sfx' },
    comedy_impact: { src: 'assets/comic/sfx/kbh_comedy_impact.wav', channel: 'sfx' },
    victory: { src: 'assets/comic/sfx/kbh_victory_fanfare.wav', channel: 'music' },
    cartoon_run: { src: 'assets/comic/sfx/kbh_cartoon_run.wav', channel: 'sfx' },
    suspense: { src: 'assets/comic/sfx/kbh_suspense.wav', channel: 'music' },
  };

  // Warm-preload all WAV files
  const preloadPool = Object.values(SOUND_MAP).map((entry) => {
    try {
      const a = new Audio(entry.src);
      a.preload = 'auto';
      return a;
    } catch (_) {
      return null;
    }
  });

  // Two Safari-blessed reusable players: one for SFX, one for Music/Fanfare
  const players = {
    sfx: new Audio(),
    music: new Audio(),
  };
  players.sfx.preload = 'auto';
  players.music.preload = 'auto';

  const playerKey = { sfx: null, music: null };
  const playSeq = { sfx: 0, music: 0 };

  const state = {
    muted: false,
    musicVolume: 0.78,
    sfxVolume: 0.92,
    listeners: [],
  };

  let webCtx = null;
  function getWebAudio() {
    if (!webCtx) {
      const Ctx = global.AudioContext || global.webkitAudioContext;
      if (Ctx) webCtx = new Ctx();
    }
    if (webCtx && webCtx.state === 'suspended') {
      webCtx.resume().catch(() => {});
    }
    return webCtx;
  }

  function playSynthFallback(id, vol) {
    const ctx = getWebAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const g = ctx.createGain();
    const o = ctx.createOscillator();
    o.type = id === 'record_scratch' || id === 'thunder' ? 'sawtooth' : 'triangle';
    const f1 = id === 'cash_register' ? 1760 : id === 'boing' ? 220 : id === 'crickets' ? 3800 : 440;
    const f2 = id === 'boing' ? 680 : id === 'record_scratch' ? 140 : f1 * 1.25;
    o.frequency.setValueAtTime(f1, now);
    o.frequency.exponentialRampToValueAtTime(Math.max(60, f2), now + 0.25);
    g.gain.setValueAtTime(Math.max(0.02, 0.22 * vol), now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(now);
    o.stop(now + 0.42);
  }

  function notify() {
    state.listeners.forEach((fn) => {
      try { fn({ muted: state.muted, musicVolume: state.musicVolume, sfxVolume: state.sfxVolume }); } catch (_) {}
    });
  }

  function stopChannel(channel) {
    const p = players[channel];
    if (!p) return;
    playSeq[channel] += 1;
    try {
      p.pause();
      if (p.readyState >= 1) p.currentTime = 0;
    } catch (_) {}
  }

  function stopAll() {
    stopChannel('sfx');
    stopChannel('music');
  }

  function play(id, opts) {
    if (state.muted) return;
    const entry = SOUND_MAP[id];
    if (!entry) return;
    const ch = (opts && opts.channel) || entry.channel || 'sfx';
    const vol = ch === 'music' ? state.musicVolume : state.sfxVolume;
    if (vol <= 0.005) return;

    // Optional sudden music cut before punchline SFX!
    if (opts && opts.cutMusic) stopChannel('music');
    stopChannel(ch);

    const p = players[ch];
    const seq = playSeq[ch];
    try {
      p.volume = Math.max(0, Math.min(1, vol));
      if (playerKey[ch] !== id) {
        p.src = entry.src;
        playerKey[ch] = id;
      } else if (p.readyState >= 1) {
        try { p.currentTime = 0; } catch (_) {}
      }
      p.onerror = () => {
        if (seq !== playSeq[ch]) return;
        playerKey[ch] = null;
        playSynthFallback(id, vol);
      };
      const pr = p.play();
      if (pr && typeof pr.catch === 'function') {
        pr.catch((err) => {
          if (seq !== playSeq[ch]) return;
          if (err && err.name !== 'NotAllowedError' && err.name !== 'AbortError') {
            playSynthFallback(id, vol);
          }
        });
      }
    } catch (_) {
      playSynthFallback(id, vol);
    }
  }

  KBH.audio = {
    SOUND_MAP,
    preloadPool,
    play,
    stopChannel,
    stopAll,
    isMuted: () => state.muted,
    getMusicVolume: () => state.musicVolume,
    getSfxVolume: () => state.sfxVolume,
    setMuted(m) {
      state.muted = Boolean(m);
      if (state.muted) stopAll();
      notify();
    },
    toggleMute() {
      this.setMuted(!state.muted);
      return state.muted;
    },
    setMusicVolume(v) {
      state.musicVolume = Math.max(0, Math.min(1, Number(v)));
      players.music.volume = state.musicVolume;
      notify();
    },
    setSfxVolume(v) {
      state.sfxVolume = Math.max(0, Math.min(1, Number(v)));
      players.sfx.volume = state.sfxVolume;
      notify();
    },
    onChange(fn) {
      state.listeners.push(fn);
    },
  };
})(window);
