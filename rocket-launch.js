import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

(() => {
  'use strict';

  const overlay = document.getElementById('launchOverlay');
  const canvas = document.getElementById('launchCanvas');
  let returningVisit = false;
  try {
    localStorage.removeItem('aira27_visited');
    const forceLaunch = new URLSearchParams(location.search).get('launch') === '1';
    returningVisit = !forceLaunch && sessionStorage.getItem('aira27_launch_done') === '1';
  } catch { }
  if (!overlay || !canvas || returningVisit || window.__rocketLaunchMounted) {
    if (!window.__rocketLaunchMounted) {
      document.documentElement.classList.remove('prelaunch-active');
      if (overlay) overlay.hidden = true;
    }
    return;
  }

  const skipBtn = document.getElementById('launchSkipBtn');
  const missionPrompt = document.getElementById('missionPrompt');
  const missionPromptKicker = document.getElementById('missionPromptKicker');
  const missionPromptTitle = document.getElementById('missionPromptTitle');
  const missionPromptSub = document.getElementById('missionPromptSub');
  const missionOrbitLoaderWrap = document.getElementById('missionOrbitLoaderWrap');
  const missionSyncPct = document.getElementById('missionSyncPct');
  const missionPromptActions = document.getElementById('missionPromptActions');
  const missionYesBtn = document.getElementById('missionYesBtn');
  const missionVrBtn = document.getElementById('missionVrBtn');
  const missionNoBtn = document.getElementById('missionNoBtn');
  const camLabelEl = document.getElementById('launchCamLabel');
  const launchBottomEl = document.getElementById('launchBottom');
  const countdownEl = document.getElementById('launchCountdown');
  const statusEl = document.getElementById('launchStatus');
  const progressWrap = document.getElementById('launchProgressWrap');
  const progressBar = document.getElementById('launchProgressBar');
  const percentEl = document.getElementById('launchPercent');
  const metricsEl = document.getElementById('launchMetrics');
  const altEl = document.getElementById('launchAlt');
  const velEl = document.getElementById('launchVel');
  const stageEl = document.getElementById('launchStage');

  const broadcastEl = document.getElementById('launchBroadcast');
  const bigPrefixEl = document.getElementById('launchBigPrefix');
  const bigTimerEl = document.getElementById('launchBigTimer');
  const commsSpeakerEl = document.getElementById('launchCommsSpeaker');
  const dialogueEl = document.getElementById('launchDialogue');
  const prepFillEl = document.getElementById('launchPrepFill');
  const checkPills = Array.from(document.querySelectorAll('#launchChecks .launch-check-pill'));

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const uaMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || '');
  let isMobile = uaMobile || window.innerWidth <= 768 ||
    window.matchMedia('(pointer:coarse)').matches || window.matchMedia('(hover:none)').matches;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  // First 10.0s: Launch-station dialogues, checks, audio & 10->1 big countdown BEFORE liftoff.
  // Next 12.0s: Full ignition, cable cut, deluge steam & multi-angle Artemis-1 climb into space.
  const T_IGNITION = reducedMotion ? 5.0 : 10.0;
  const ASCENT_DUR = reducedMotion ? 6.0 : 12.0;
  const TOTAL_SEQ_DURATION = T_IGNITION + ASCENT_DUR;

  // Pre-launch pad inspection camera cuts (0.0s -> 10.0s)
  const T_PRE_FUEL = T_IGNITION * 0.18;
  const T_PRE_GIMBAL = T_IGNITION * 0.38;
  const T_PRE_DELUGE = T_IGNITION * 0.58;
  const T_PRE_ROFI = T_IGNITION * 0.84;

  // Post-10s liftoff multi-angle cameras (10.0s -> 22.0s)
  const T_TOWER_CAM = T_IGNITION + ASCENT_DUR * 0.22;
  const T_PAD_UP_CAM = T_IGNITION + ASCENT_DUR * 0.44;
  const T_ROCKET_CAM = T_IGNITION + ASCENT_DUR * 0.68;
  const T_TRACK_CAM = T_IGNITION + ASCENT_DUR * 0.84;

  const STATION_CUES = [
    {
      at: 0.0,
      checkIdx: 0,
      speaker: 'Guidance Officer · LC-A27',
      text: 'Sensors checked — telemetry and flight guidance nominal.',
      speech: 'Sensors checked.',
    },
    {
      at: T_IGNITION * 0.17,
      checkIdx: 1,
      speaker: 'Propellant Ops · Tanking',
      text: 'Fuel filled — liquid oxygen and hydrogen tanks pressurized.',
      speech: 'Fuel filled.',
    },
    {
      at: T_IGNITION * 0.35,
      checkIdx: 2,
      speaker: 'Propulsion · Core Stage',
      text: 'Engine gimbal and flight computers verified.',
      speech: 'Gimbal verified.',
    },
    {
      at: T_IGNITION * 0.54,
      checkIdx: 3,
      speaker: 'Pad Systems · Deluge',
      text: 'Water deluge suppression active — pad conditions nominal.',
      speech: 'Water deluge active.',
    },
    {
      at: T_IGNITION * 0.72,
      checkIdx: 4,
      speaker: 'Launch Director · Flight',
      text: 'Conditions all satisfied — go for terminal launch.',
      speech: 'Conditions all satisfied.',
    },
    {
      at: T_IGNITION * 0.87,
      checkIdx: 5,
      speaker: 'Final Commit · AIRA A27',
      text: 'Ignition sequence start — ready to take off!',
      speech: 'Ready to take off!',
    },
  ];

  const ASCENT_CAPTIONS = [
    { at: T_IGNITION, text: 'We have liftoff! Vehicle has cleared Launch Pad A27.' },
    { at: T_TOWER_CAM, text: 'Clearing the launch tower on full solid-rocket thrust.' },
    { at: T_PAD_UP_CAM, text: 'Pitching downrange — piercing through the cloud deck.' },
    { at: T_ROCKET_CAM, text: 'Max-Q ascent — onboard rocket-cam looking back at the pad.' },
    { at: T_TRACK_CAM, text: 'Entering the deep-space flight corridor — welcome to Mission AIRA A27.' },
  ];

  let finished = false;
  let stopped = false;
  let rafId = 0;
  let safetyTimer = 0;
  let phase = 'loading'; // loading | awaiting_yes | sequence | exiting
  let modelReady = false;
  let loadedBytesPct = 0;
  let missionConfirmed = false;
  let seqTime = 0;
  let lastShot = -1;
  let lastCountdownLabel = '';
  let lastBigLabel = '';
  let lastCueIdx = -1;
  let broadcastHidden = false;
  let stationAudioStarted = false;
  let cryoAmbientGain = null;
  let delugeAmbientGain = null;

  window.__rocketLaunchMounted = true;

  // Pointer parallax state
  let ptrX = 0;
  let ptrY = 0;
  let smoothPtrX = 0;
  let smoothPtrY = 0;

  /* =========================================================
     FULL-VOLUME ARTEMIS SRB ACOUSTIC SYNTHESIZER (WEB AUDIO)
     ========================================================= */
  let thrustAudioCtx = null;
  let thrustMasterGain = null;
  let audioStarted = false;

  function createSaturationCurve(amount = 24) {
    const n = 2048;
    const curve = new Float32Array(n);
    const deg = Math.PI / 180;
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1;
      curve[i] = ((3 + amount) * x * 20 * deg) / (Math.PI + amount * Math.abs(x));
    }
    return curve;
  }

  function triggerThrusterAudio(remainingSec = 8.5) {
    if (audioStarted || finished) return;
    if (window.__missionAudio && window.__missionAudio.muted) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!thrustAudioCtx) {
        thrustAudioCtx = new AC();
      }
      if (thrustAudioCtx.state === 'suspended') {
        thrustAudioCtx.resume().catch(() => {});
      }
      audioStarted = true;

      const sr = thrustAudioCtx.sampleRate;
      const dur = Math.max(4, Math.ceil(remainingSec + 1.5));
      const len = sr * dur;

      // 1. Deep Sub-Bass + Jet Roar Buffer
      const roarBuf = thrustAudioCtx.createBuffer(2, len, sr);
      // 2. Supersonic Mach Crackle Buffer (high-energy transient pops)
      const crackleBuf = thrustAudioCtx.createBuffer(2, len, sr);

      for (let ch = 0; ch < 2; ch++) {
        const rd = roarBuf.getChannelData(ch);
        const cd = crackleBuf.getChannelData(ch);
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0;
        let popEnv = 0;
        for (let i = 0; i < len; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.997 * b0 + white * 0.032;
          b1 = 0.985 * b1 + white * 0.042;
          b2 = 0.940 * b2 + white * 0.065;
          b3 = 0.800 * b3 + white * 0.110;
          rd[i] = (b0 + b1 + b2 + b3 * 0.7) * 1.15;

          // Characteristic SRB acoustic shock crackle bursts
          if (Math.random() < 0.0042) popEnv = 0.65 + Math.random() * 0.7;
          popEnv *= 0.986;
          cd[i] = white * popEnv * (Math.random() < 0.35 ? 1.5 : 0.45);
        }
      }

      const t0 = thrustAudioCtx.currentTime;
      const comp = thrustAudioCtx.createDynamicsCompressor();
      comp.threshold.value = -12;
      comp.knee.value = 10;
      comp.ratio.value = 6;
      comp.attack.value = 0.004;
      comp.release.value = 0.18;

      const shaper = thrustAudioCtx.createWaveShaper();
      shaper.curve = createSaturationCurve(18);
      shaper.oversample = '2x';

      thrustMasterGain = thrustAudioCtx.createGain();
      thrustMasterGain.gain.setValueAtTime(0.001, t0);
      thrustMasterGain.gain.linearRampToValueAtTime(1.0, t0 + 0.4);
      thrustMasterGain.gain.setValueAtTime(1.0, t0 + Math.max(0.6, remainingSec - 1.2));
      thrustMasterGain.gain.exponentialRampToValueAtTime(0.001, t0 + remainingSec + 0.8);

      // Low rumble path
      const roarSrc = thrustAudioCtx.createBufferSource();
      roarSrc.buffer = roarBuf;
      const lowFilter = thrustAudioCtx.createBiquadFilter();
      lowFilter.type = 'lowpass';
      lowFilter.frequency.setValueAtTime(110, t0);
      lowFilter.frequency.exponentialRampToValueAtTime(520, t0 + 1.2);
      lowFilter.frequency.exponentialRampToValueAtTime(190, t0 + remainingSec);

      const subOsc = thrustAudioCtx.createOscillator();
      subOsc.type = 'triangle';
      subOsc.frequency.setValueAtTime(42, t0);
      subOsc.frequency.linearRampToValueAtTime(34, t0 + remainingSec);
      const subGain = thrustAudioCtx.createGain();
      subGain.gain.value = 0.22;

      // Crackle path
      const crackleSrc = thrustAudioCtx.createBufferSource();
      crackleSrc.buffer = crackleBuf;
      const crackleBand = thrustAudioCtx.createBiquadFilter();
      crackleBand.type = 'bandpass';
      crackleBand.frequency.setValueAtTime(1450, t0);
      crackleBand.Q.value = 0.85;
      const crackleGain = thrustAudioCtx.createGain();
      crackleGain.gain.setValueAtTime(0.45, t0);
      crackleGain.gain.linearRampToValueAtTime(0.85, t0 + 1.0);
      crackleGain.gain.exponentialRampToValueAtTime(0.18, t0 + remainingSec);

      roarSrc.connect(lowFilter);
      lowFilter.connect(shaper);
      subOsc.connect(subGain);
      subGain.connect(shaper);
      crackleSrc.connect(crackleBand);
      crackleBand.connect(crackleGain);
      crackleGain.connect(shaper);

      shaper.connect(comp);
      comp.connect(thrustMasterGain);
      thrustMasterGain.connect(thrustAudioCtx.destination);

      roarSrc.start(t0);
      crackleSrc.start(t0);
      subOsc.start(t0);
      subOsc.stop(t0 + dur);
      if (cryoAmbientGain) {
        cryoAmbientGain.gain.cancelScheduledValues(t0);
        cryoAmbientGain.gain.setTargetAtTime(0.0001, t0, 0.2);
      }
      if (delugeAmbientGain) {
        delugeAmbientGain.gain.cancelScheduledValues(t0);
        delugeAmbientGain.gain.setTargetAtTime(0.0001, t0, 0.25);
      }
    } catch {
      // Ignore Web Audio blocks cleanly
    }
  }

  function ensureAudioCtx() {
    if (window.__missionAudio && window.__missionAudio.muted) return null;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!thrustAudioCtx) thrustAudioCtx = new AC();
      if (thrustAudioCtx.state === 'suspended') {
        thrustAudioCtx.resume().catch(() => {});
      }
      return thrustAudioCtx;
    } catch {
      return null;
    }
  }

  function playQuindarTone(isIntro = true) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(isIntro ? 2524 : 2475, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.11, t0 + 0.008);
      gain.gain.setValueAtTime(0.11, t0 + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.11);

      // Subtle walkie-talkie PTT squelch burst
      const sLen = Math.floor(ctx.sampleRate * 0.075);
      const sBuf = ctx.createBuffer(1, sLen, ctx.sampleRate);
      const sd = sBuf.getChannelData(0);
      for (let i = 0; i < sLen; i++) sd[i] = (Math.random() * 2 - 1) * (1 - i / sLen);
      const sSrc = ctx.createBufferSource();
      sSrc.buffer = sBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1750;
      const sg = ctx.createGain();
      sg.gain.value = 0.085;
      sSrc.connect(bp);
      bp.connect(sg);
      sg.connect(ctx.destination);
      sSrc.start(t0 + 0.02);
    } catch {
      // Ignore
    }
  }

  function playStationMilestoneSfx(checkIdx) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      if (checkIdx === 0) {
        // Dual radar sensor sweep
        osc.type = 'sine';
        osc.frequency.setValueAtTime(740, t0);
        osc.frequency.exponentialRampToValueAtTime(1480, t0 + 0.22);
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.linearRampToValueAtTime(0.12, t0 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.26);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.28);
      } else if (checkIdx === 1) {
        // Pressurized tank valve lock thump
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(180, t0);
        osc.frequency.exponentialRampToValueAtTime(62, t0 + 0.25);
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.linearRampToValueAtTime(0.24, t0 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.3);
      } else if (checkIdx === 2) {
        // Hydraulic gimbal servo test
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(115, t0);
        osc.frequency.linearRampToValueAtTime(195, t0 + 0.22);
        osc.frequency.linearRampToValueAtTime(130, t0 + 0.42);
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 620;
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.linearRampToValueAtTime(0.13, t0 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.45);
        osc.connect(lp);
        lp.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.48);
      } else if (checkIdx === 4) {
        // Clear GO confirmation two-note chime
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, t0);
        osc.frequency.setValueAtTime(783.99, t0 + 0.14);
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.linearRampToValueAtTime(0.16, t0 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.42);
      } else if (checkIdx === 5) {
        // Terminal commit arming alert pulse
        osc.type = 'square';
        osc.frequency.setValueAtTime(660, t0);
        osc.frequency.setValueAtTime(880, t0 + 0.12);
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 1800;
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.linearRampToValueAtTime(0.11, t0 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.34);
        osc.connect(lp);
        lp.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.36);
      }
    } catch {
      // Ignore
    }
  }

  function playCountdownTick(secNum, isLiftoff = false) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = isLiftoff ? 'triangle' : 'sine';
      const freq = isLiftoff ? 1318.5 : secNum <= 3 ? 1174.66 : 932.33;
      osc.frequency.setValueAtTime(freq, t0);
      if (isLiftoff) {
        osc.frequency.exponentialRampToValueAtTime(523.25, t0 + 0.32);
      }
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(isLiftoff ? 0.24 : secNum <= 3 ? 0.18 : 0.14, t0 + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + (isLiftoff ? 0.38 : 0.14));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + (isLiftoff ? 0.4 : 0.16));

      if (!isLiftoff && secNum <= 3) {
        // Urgent double-pip on final 3, 2, 1
        const osc2 = ctx.createOscillator();
        const g2 = ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(1480, t0 + 0.12);
        g2.gain.setValueAtTime(0.0001, t0 + 0.12);
        g2.gain.linearRampToValueAtTime(0.11, t0 + 0.13);
        g2.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
        osc2.connect(g2);
        g2.connect(ctx.destination);
        osc2.start(t0 + 0.12);
        osc2.stop(t0 + 0.24);
      }
    } catch {
      // Ignore
    }
  }

  function startPadStationAudio() {
    if (stationAudioStarted || finished) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    stationAudioStarted = true;
    try {
      const sr = ctx.sampleRate;
      const dur = Math.ceil(T_IGNITION + 2.5);
      const buf = ctx.createBuffer(1, sr * dur, sr);
      const data = buf.getChannelData(0);
      let b0 = 0;
      for (let i = 0; i < data.length; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.96 * b0 + w * 0.08;
        data[i] = w * 0.55 + b0 * 0.75;
      }

      const t0 = ctx.currentTime;
      const cryoSrc = ctx.createBufferSource();
      cryoSrc.buffer = buf;
      const cryoHP = ctx.createBiquadFilter();
      cryoHP.type = 'bandpass';
      cryoHP.frequency.setValueAtTime(2100, t0);
      cryoHP.Q.value = 0.9;
      cryoAmbientGain = ctx.createGain();
      cryoAmbientGain.gain.setValueAtTime(0.0001, t0);
      cryoAmbientGain.gain.linearRampToValueAtTime(0.14, t0 + 0.4);
      cryoAmbientGain.gain.setValueAtTime(0.14, t0 + Math.max(0.6, T_IGNITION - 0.5));
      cryoAmbientGain.gain.exponentialRampToValueAtTime(0.0001, t0 + T_IGNITION + 0.6);
      cryoSrc.connect(cryoHP);
      cryoHP.connect(cryoAmbientGain);
      cryoAmbientGain.connect(ctx.destination);
      cryoSrc.start(t0);

      const delugeSrc = ctx.createBufferSource();
      delugeSrc.buffer = buf;
      const delugeLP = ctx.createBiquadFilter();
      delugeLP.type = 'bandpass';
      delugeLP.frequency.setValueAtTime(460, t0);
      delugeLP.Q.value = 0.65;
      delugeAmbientGain = ctx.createGain();
      delugeAmbientGain.gain.setValueAtTime(0.0001, t0);
      delugeSrc.connect(delugeLP);
      delugeLP.connect(delugeAmbientGain);
      delugeAmbientGain.connect(ctx.destination);
      delugeSrc.start(t0);
    } catch {
      // Ignore
    }
  }

  function speakCallout(text) {
    if (finished || reducedMotion) return;
    if (window.__missionAudio && window.__missionAudio.muted) return;
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 1.05;
      utter.pitch = 0.94;
      utter.volume = 0.92;
      const voices = window.speechSynthesis.getVoices?.() || [];
      const en = voices.find((v) => /^en/i.test(v.lang));
      if (en) utter.voice = en;
      window.speechSynthesis.speak(utter);
    } catch {
      // Safe fallback when speech synthesis is unavailable
    }
  }

  function stopThrusterAudio() {
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // Ignore
    }
    if (!thrustAudioCtx) return;
    try {
      if (cryoAmbientGain) {
        cryoAmbientGain.gain.cancelScheduledValues(thrustAudioCtx.currentTime);
        cryoAmbientGain.gain.setTargetAtTime(0.0001, thrustAudioCtx.currentTime, 0.08);
      }
      if (delugeAmbientGain) {
        delugeAmbientGain.gain.cancelScheduledValues(thrustAudioCtx.currentTime);
        delugeAmbientGain.gain.setTargetAtTime(0.0001, thrustAudioCtx.currentTime, 0.08);
      }
      if (thrustMasterGain) {
        thrustMasterGain.gain.cancelScheduledValues(thrustAudioCtx.currentTime);
        thrustMasterGain.gain.setTargetAtTime(0.0001, thrustAudioCtx.currentTime, 0.14);
      }
      setTimeout(() => {
        thrustAudioCtx?.close?.().catch(() => {});
        thrustAudioCtx = null;
      }, 400);
    } catch {
      // Ignore
    }
  }

  function finishLaunch(immediate = false, markSessionDone = !immediate) {
    if (finished) return;
    if (markSessionDone) {
      try { sessionStorage.setItem('aira27_launch_done', '1'); } catch { }
    }
    if (!immediate && renderer && renderer.xr && renderer.xr.isPresenting && typeof enterVrSpaceMode === 'function') {
      enterVrSpaceMode();
      return;
    }
    finished = true;
    phase = 'exiting';
    clearTimeout(safetyTimer);
    stopThrusterAudio();
    if (broadcastEl) broadcastEl.hidden = true;
    overlay.classList.remove('is-broadcasting');
    if (xrSession) {
      const s = xrSession;
      xrSession = null;
      s.end().catch(() => {});
    }
    if (window.__missionAudio) {
      window.__missionAudio.duck?.(false);
      if (!window.__missionAudio.muted && !window.__missionAudio.playing) {
        window.__missionAudio.start?.({ silent: true });
      }
    }

    document.documentElement.classList.remove('prelaunch-active');
    if (window.__astral && typeof window.__astral.resetFlight === 'function') {
      window.__astral.resetFlight();
    }

    const cleanup = () => {
      stopped = true;
      if (renderer?.setAnimationLoop) renderer.setAnimationLoop(null);
      cancelAnimationFrame(rafId);
      overlay.hidden = true;
      disposeScene();
    };

    if (immediate || reducedMotion) {
      overlay.classList.add('is-exiting');
      setTimeout(cleanup, 320);
      return;
    }

    overlay.classList.add('is-exiting');
    setTimeout(cleanup, 920);
  }

  skipBtn?.addEventListener('click', () => finishLaunch(true, true));

  window.addEventListener('keydown', (e) => {
    if (!finished && e.key === 'Escape') {
      finishLaunch(true, true);
    }
  });

  // Three.js scene & postprocessing references for cleanup
  let renderer = null;
  let composer = null;
  let bloomPass = null;
  let scene = null;
  let camera = null;
  let cameraRig = null;
  let xrSession = null;
  let enterVrSpaceMode = null;
  let pmrem = null;
  let envRT = null;

  function disposeScene() {
    try {
      if (scene) {
        scene.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose?.();
          if (obj.material) {
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            for (const m of mats) {
              for (const k of Object.keys(m)) {
                const v = m[k];
                if (v && typeof v === 'object' && v.isTexture) v.dispose?.();
              }
              m.dispose?.();
            }
          }
        });
      }
      composer?.dispose?.();
      envRT?.dispose?.();
      pmrem?.dispose?.();
      renderer?.dispose?.();
    } catch {
      // Safe no-op
    }
  }

  function makeGlowTexture(inner, mid, outer) {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(64, 64, 2, 64, 64, 64);
    grad.addColorStop(0, inner);
    grad.addColorStop(0.32, mid);
    grad.addColorStop(1, outer);
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  // Dense multi-lobe cumulus cloud puff texture (solid core, soft feathered edge)
  function makeCloudTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const g = c.getContext('2d');
    const lobes = [
      [128, 128, 108, 0.72],
      [94, 114, 78, 0.56],
      [162, 116, 76, 0.54],
      [108, 152, 80, 0.52],
      [152, 150, 76, 0.48],
      [128, 92, 70, 0.46],
      [78, 138, 56, 0.36],
      [176, 138, 54, 0.34],
      [130, 168, 58, 0.32],
    ];
    for (const [x, y, r, a] of lobes) {
      const grad = g.createRadialGradient(x, y, 4, x, y, r);
      grad.addColorStop(0, `rgba(255,255,255,${a})`);
      grad.addColorStop(0.48, `rgba(236,241,248,${a * 0.72})`);
      grad.addColorStop(0.8, `rgba(205,215,230,${a * 0.24})`);
      grad.addColorStop(1, 'rgba(185,198,218,0)');
      g.fillStyle = grad;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  try {
    const viewW = Math.max(window.innerWidth || 0, canvas.clientWidth || 0, 320);
    const viewH = Math.max(window.innerHeight || 0, canvas.clientHeight || 0, 480);

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: !isMobile,
        alpha: false,
        powerPreference: isMobile ? 'default' : 'high-performance',
        xrCompatible: !isMobile,
      });
    } catch {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: false,
      });
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2));
    renderer.setSize(viewW, viewH, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    if (!isMobile && renderer.xr) {
      try {
        renderer.xr.enabled = true;
        renderer.xr.setReferenceSpaceType('local');
      } catch { }
    }

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x03050b);
    scene.fog = new THREE.FogExp2(0x040711, 0.0082);

    camera = new THREE.PerspectiveCamera(
      isMobile ? 54 : 44,
      viewW / Math.max(viewH, 1),
      0.1,
      600
    );
    cameraRig = new THREE.Group();
    scene.add(cameraRig);
    cameraRig.add(camera);
    camera.position.set(6.5, 3.2, isMobile ? 21 : 17.5);
    camera.lookAt(0, 5.2, 0);

    // Desktop-only postprocessing & studio IBL loaded dynamically so mobile boots fast
    if (!isMobile) {
      Promise.all([
        import('three/addons/environments/RoomEnvironment.js'),
        import('three/addons/postprocessing/EffectComposer.js'),
        import('three/addons/postprocessing/RenderPass.js'),
        import('three/addons/postprocessing/UnrealBloomPass.js'),
        import('three/addons/postprocessing/OutputPass.js'),
      ]).then(([
        { RoomEnvironment },
        { EffectComposer },
        { RenderPass },
        { UnrealBloomPass },
        { OutputPass },
      ]) => {
        if (finished || stopped || !renderer || !scene || !camera) return;
        try {
          const curW = Math.max(window.innerWidth || 0, 320);
          const curH = Math.max(window.innerHeight || 0, 480);
          const nextComposer = new EffectComposer(renderer);
          const renderPass = new RenderPass(scene, camera);
          bloomPass = new UnrealBloomPass(new THREE.Vector2(curW, curH), 0.58, 0.55, 0.72);
          const outputPass = new OutputPass();
          nextComposer.addPass(renderPass);
          nextComposer.addPass(bloomPass);
          nextComposer.addPass(outputPass);
          composer = nextComposer;
        } catch {
          composer = null;
          bloomPass = null;
        }
        try {
          pmrem = new THREE.PMREMGenerator(renderer);
          envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
          scene.environment = envRT.texture;
          scene.environmentIntensity = 0.36;
        } catch { }
      }).catch(() => { });
    }

    // Night Launch Complex Lighting
    const hemi = new THREE.HemisphereLight(0x6bb7ff, 0x060a14, 0.55);
    scene.add(hemi);

    const moonRim = new THREE.DirectionalLight(0x9bd0ff, 1.35);
    moonRim.position.set(-18, 22, -16);
    scene.add(moonRim);

    const floodKey = new THREE.DirectionalLight(0xeef6ff, 2.2);
    floodKey.position.set(14, 10, 14);
    scene.add(floodKey);

    const floodCyan = new THREE.DirectionalLight(0x38bdf8, 1.45);
    floodCyan.position.set(-12, 6, 12);
    scene.add(floodCyan);

    // Coastal Horizon Glow Dome (fades out into deep space at high altitude)
    const skyCanvas = document.createElement('canvas');
    skyCanvas.width = 64;
    skyCanvas.height = 256;
    const skg = skyCanvas.getContext('2d');
    const skyGrad = skg.createLinearGradient(0, 0, 0, 256);
    skyGrad.addColorStop(0.0, '#02040a');
    skyGrad.addColorStop(0.55, '#061024');
    skyGrad.addColorStop(0.84, '#0c2344');
    skyGrad.addColorStop(0.95, '#17375e');
    skyGrad.addColorStop(1.0, '#050811');
    skg.fillStyle = skyGrad;
    skg.fillRect(0, 0, 64, 256);
    const skyTex = new THREE.CanvasTexture(skyCanvas);
    skyTex.colorSpace = THREE.SRGBColorSpace;
    const skyDomeMat = new THREE.MeshBasicMaterial({
      map: skyTex,
      side: THREE.BackSide,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      fog: false,
    });
    const skyDome = new THREE.Mesh(new THREE.SphereGeometry(320, 32, 20), skyDomeMat);
    skyDome.renderOrder = -10;
    scene.add(skyDome);

    // 3D Starfield + Coastal Horizon Haze
    const starCount = isMobile ? 700 : 1600;
    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    const cWhite = new THREE.Color(0xf8fafc);
    const cBlue = new THREE.Color(0x93c5fd);
    const cWarm = new THREE.Color(0xfef3c7);

    for (let i = 0; i < starCount; i++) {
      const r = 65 + Math.random() * 210;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random()); // upper hemisphere
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.cos(phi) + 4;
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const pick = Math.random();
      const col = pick < 0.68 ? cWhite : pick < 0.9 ? cBlue : cWarm;
      starCol[i * 3] = col.r;
      starCol[i * 3 + 1] = col.g;
      starCol[i * 3 + 2] = col.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
    const starTex = makeGlowTexture('rgba(255,255,255,1)', 'rgba(200,235,255,0.45)', 'rgba(0,0,0,0)');
    const starMat = new THREE.PointsMaterial({
      size: 0.9,
      map: starTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    /* =========================================================
       LAUNCH COMPLEX A27: PAD DECK, FLAME TRENCH & TOWER
       ========================================================= */
    const padGroup = new THREE.Group();
    scene.add(padGroup);

    // Coastal ground plane & concrete launch apron
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(140, 48),
      new THREE.MeshStandardMaterial({
        color: 0x060911,
        roughness: 0.92,
        metalness: 0.08,
      })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.55;
    padGroup.add(ground);

    const mobileLauncher = new THREE.Mesh(
      new THREE.BoxGeometry(10.5, 0.95, 8.6),
      new THREE.MeshStandardMaterial({
        color: 0x161d2b,
        metalness: 0.65,
        roughness: 0.45,
      })
    );
    mobileLauncher.position.set(-1.1, -0.1, 0);
    padGroup.add(mobileLauncher);

    // Dark recessed flame trench throat beneath the rocket nozzles
    const flameTrench = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.2, 6.2),
      new THREE.MeshStandardMaterial({
        color: 0x030508,
        roughness: 0.9,
        metalness: 0.2,
      })
    );
    flameTrench.position.set(0, 0.3, 0);
    padGroup.add(flameTrench);

    // Pad deck warning strip / telemetry rings
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const padRing = new THREE.Mesh(new THREE.RingGeometry(2.4, 2.55, 64), ringMat);
    padRing.rotation.x = -Math.PI / 2;
    padRing.position.y = 0.4;
    padGroup.add(padRing);

    const shockwaveMat = new THREE.MeshBasicMaterial({
      color: 0xffd166,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const shockwaveRing = new THREE.Mesh(new THREE.RingGeometry(1.5, 2.4, 64), shockwaveMat);
    shockwaveRing.rotation.x = -Math.PI / 2;
    shockwaveRing.position.y = 0.44;
    padGroup.add(shockwaveRing);

    // Lattice Umbilical Tower beside the rocket (x = -4.2)
    const towerGroup = new THREE.Group();
    towerGroup.position.set(-4.2, 0.35, 0);
    padGroup.add(towerGroup);

    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x263244,
      metalness: 0.78,
      roughness: 0.36,
    });
    const towerHeight = 11.4;
    const towerHalf = 0.95;

    // 4 Vertical Tower Columns
    const colGeo = new THREE.BoxGeometry(0.16, towerHeight, 0.16);
    for (const sx of [-towerHalf, towerHalf]) {
      for (const sz of [-towerHalf, towerHalf]) {
        const col = new THREE.Mesh(colGeo, steelMat);
        col.position.set(sx, towerHeight / 2, sz);
        towerGroup.add(col);
      }
    }

    // Horizontal Platform Levels & Truss Diagonals
    const levels = 7;
    const deckGeo = new THREE.BoxGeometry(towerHalf * 2.15, 0.1, towerHalf * 2.15);
    const barGeoX = new THREE.BoxGeometry(towerHalf * 2.3, 0.06, 0.06);
    const barGeoZ = new THREE.BoxGeometry(0.06, 0.06, towerHalf * 2.3);
    for (let lv = 1; lv <= levels; lv++) {
      const y = (lv / levels) * (towerHeight - 0.6);
      const deck = new THREE.Mesh(deckGeo, steelMat);
      deck.position.y = y;
      towerGroup.add(deck);

      // Diagonal cross-members on front & back faces
      const prevY = ((lv - 1) / levels) * (towerHeight - 0.6);
      const midY = (y + prevY) * 0.5;
      for (const sz of [-towerHalf, towerHalf]) {
        const d1 = new THREE.Mesh(barGeoX, steelMat);
        d1.position.set(0, midY, sz);
        d1.rotation.z = 0.62;
        towerGroup.add(d1);

        const d2 = new THREE.Mesh(barGeoX, steelMat);
        d2.position.set(0, midY, sz);
        d2.rotation.z = -0.62;
        towerGroup.add(d2);
      }
      for (const sx of [-towerHalf, towerHalf]) {
        const d3 = new THREE.Mesh(barGeoZ, steelMat);
        d3.position.set(sx, midY, 0);
        d3.rotation.x = 0.62;
        towerGroup.add(d3);
      }
    }

    // Lightning Mast & Red Aviation Strobe Beacon on Tower Peak
    const mast = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.09, 2.2, 8),
      steelMat
    );
    mast.position.set(0, towerHeight + 1.0, 0);
    towerGroup.add(mast);

    const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff2a2a });
    const beaconMesh = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), beaconMat);
    beaconMesh.position.set(0, towerHeight + 2.1, 0);
    towerGroup.add(beaconMesh);

    const beaconLight = new THREE.PointLight(0xff2a2a, 2.0, 9);
    beaconLight.position.copy(beaconMesh.position);
    towerGroup.add(beaconLight);

    // 3 Hinged Umbilical Swing Arms + Cuttable Draped Cables connecting Tower to Rocket
    const swingArms = [];
    const umbilicalCables = [];
    const cableMat = new THREE.MeshStandardMaterial({
      color: 0xdbeafe,
      metalness: 0.45,
      roughness: 0.45,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.12,
    });
    const armHeights = [3.6, 6.2, 8.6];
    const armGeo = new THREE.BoxGeometry(3.1, 0.14, 0.22);

    function createCableCurveMesh(p0, p1, sag) {
      const mid = p0.clone().lerp(p1, 0.5);
      mid.y -= sag;
      const curve = new THREE.QuadraticBezierCurve3(p0, mid, p1);
      const geo = new THREE.TubeGeometry(curve, 12, 0.042, 6, false);
      const mesh = new THREE.Mesh(geo, cableMat);
      return mesh;
    }

    for (const ay of armHeights) {
      const hinge = new THREE.Group();
      hinge.position.set(towerHalf, ay, 0);
      const armMesh = new THREE.Mesh(armGeo, steelMat);
      armMesh.position.set(1.5, 0, 0);
      hinge.add(armMesh);

      // Pair of draped umbilical cables extending from arm tip to rocket hull (local x = 3.0 -> 2.55)
      for (const zOff of [-0.14, 0.14]) {
        const cablePivot = new THREE.Group();
        cablePivot.position.set(2.55, -0.05, zOff);
        const cableMesh = createCableCurveMesh(
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(0.7, -0.18, 0),
          0.24
        );
        cablePivot.add(cableMesh);
        hinge.add(cablePivot);
        umbilicalCables.push({
          pivot: cablePivot,
          baseRotZ: 0,
          whipDir: 1,
          phase: ay * 0.7 + zOff,
          worldAttach: new THREE.Vector3(-0.62, ay + 0.17, zOff),
        });
      }

      towerGroup.add(hinge);
      swingArms.push(hinge);
    }

    // 2 Tail Service Masts (TSMs) flanking Rocket Base with Cuttable Cryo Umbilicals
    const tailMasts = [];
    const tsmGeo = new THREE.BoxGeometry(0.42, 2.35, 0.58);
    const tsmMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.82,
      roughness: 0.34,
    });
    for (const side of [-1, 1]) {
      const tsmPivot = new THREE.Group();
      tsmPivot.position.set(side * 2.15, 0.35, 0);
      const tsmBody = new THREE.Mesh(tsmGeo, tsmMat);
      tsmBody.position.y = 1.15;
      tsmPivot.add(tsmBody);

      // Lower cryo umbilical cable connecting TSM head into rocket aft skirt
      const hosePivot = new THREE.Group();
      hosePivot.position.set(0, 2.05, 0);
      const hoseMesh = createCableCurveMesh(
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(-side * 1.45, -0.35, 0),
        0.34
      );
      hosePivot.add(hoseMesh);
      tsmPivot.add(hosePivot);

      padGroup.add(tsmPivot);
      tailMasts.push({ pivot: tsmPivot, side });
      umbilicalCables.push({
        pivot: hosePivot,
        baseRotZ: 0,
        whipDir: side,
        phase: side * 1.3,
        worldAttach: new THREE.Vector3(side * 0.72, 2.05, 0),
      });
    }

    // Pre-Ignition Water Deluge Nozzles & ROFI Hydrogen Burn-Off Spark Flashers
    const rofiLight = new THREE.PointLight(0xffb74d, 0, 22, 1.5);
    rofiLight.position.set(0, 0.65, 1.35);
    padGroup.add(rofiLight);

    const cableCutFlashLight = new THREE.PointLight(0xe0f2fe, 0, 18, 1.6);
    cableCutFlashLight.position.set(-0.7, 4.5, 0.5);
    padGroup.add(cableCutFlashLight);

    // 4 Pad Hold-Down Clamps around Rocket Base
    const clamps = [];
    const clampGeo = new THREE.BoxGeometry(0.18, 1.55, 0.34);
    const clampMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.85,
      roughness: 0.3,
    });
    for (let i = 0; i < 4; i++) {
      const pivot = new THREE.Group();
      pivot.rotation.y = (i * Math.PI) / 2 + Math.PI / 4;
      const arm = new THREE.Group();
      arm.position.set(0, 0.38, 1.85);
      const mesh = new THREE.Mesh(clampGeo, clampMat);
      mesh.position.y = 0.72;
      mesh.rotation.x = -0.2;
      arm.add(mesh);
      pivot.add(arm);
      padGroup.add(pivot);
      clamps.push(arm);
    }

    // Soft vertical-gradient volumetric xenon beams with gentle sweep animation
    const beamAlphaCanvas = document.createElement('canvas');
    beamAlphaCanvas.width = 64;
    beamAlphaCanvas.height = 256;
    const bag = beamAlphaCanvas.getContext('2d');
    const bGrad = bag.createLinearGradient(0, 0, 0, 256);
    bGrad.addColorStop(0.0, 'rgba(0,0,0,0)');
    bGrad.addColorStop(0.35, 'rgba(90,90,90,0.35)');
    bGrad.addColorStop(0.85, 'rgba(220,220,220,0.85)');
    bGrad.addColorStop(1.0, 'rgba(0,0,0,0)');
    bag.fillStyle = bGrad;
    bag.fillRect(0, 0, 64, 256);
    const beamAlphaTex = new THREE.CanvasTexture(beamAlphaCanvas);

    const beamMat = new THREE.MeshBasicMaterial({
      color: 0x9ed8ff,
      alphaMap: beamAlphaTex,
      transparent: true,
      opacity: 0.085,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    const beamGeo = new THREE.ConeGeometry(2.3, 18, 28, 1, true);
    beamGeo.translate(0, -9, 0);
    beamGeo.rotateX(Math.PI);

    const floodBeams = [];
    const floodPositions = [
      [11.5, 0.2, 10.5],
      [-11.5, 0.2, 10.5],
      [11.5, 0.2, -10.5],
      [-11.5, 0.2, -10.5],
    ];
    floodPositions.forEach(([fx, fy, fz], idx) => {
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.position.set(fx, fy, fz);
      beam.lookAt(0, 6.8, 0);
      beam.rotateX(Math.PI / 2);
      padGroup.add(beam);
      floodBeams.push({ mesh: beam, phase: idx * 1.4 });
    });

    /* =========================================================
       ROCKET ASSEMBLY, MACH-DIAMOND EXHAUST & ONBOARD CAM
       ========================================================= */
    const rocketGroup = new THREE.Group();
    rocketGroup.position.set(0, 0.38, 0);
    scene.add(rocketGroup);

    // Intense Engine Illumination Lights (bounce light onto smoke & tower)
    const thrusterLight = new THREE.PointLight(0xffb454, 0, 85, 1.25);
    thrusterLight.position.set(0, -0.6, 0);
    rocketGroup.add(thrusterLight);

    const padBounceLight = new THREE.PointLight(0xff7718, 0, 65, 1.35);
    padBounceLight.position.set(0, 1.4, 0);
    scene.add(padBounceLight);

    const plumeGroup = new THREE.Group();
    plumeGroup.position.set(0, 0.15, 0);
    plumeGroup.visible = false;
    rocketGroup.add(plumeGroup);

    // Outer blazing exhaust sheath
    const outerPlumeMat = new THREE.MeshBasicMaterial({
      color: 0xff8a2b,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    const outerPlumeGeo = new THREE.ConeGeometry(0.92, 6.8, 28, 1, true);
    outerPlumeGeo.rotateX(Math.PI);
    outerPlumeGeo.translate(0, -3.4, 0);
    const outerPlume = new THREE.Mesh(outerPlumeGeo, outerPlumeMat);
    plumeGroup.add(outerPlume);

    // Blinding white-yellow core
    const innerPlumeMat = new THREE.MeshBasicMaterial({
      color: 0xfff8dc,
      transparent: true,
      opacity: 0.98,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const innerPlumeGeo = new THREE.ConeGeometry(0.45, 4.1, 24);
    innerPlumeGeo.rotateX(Math.PI);
    innerPlumeGeo.translate(0, -2.05, 0);
    const innerPlume = new THREE.Mesh(innerPlumeGeo, innerPlumeMat);
    plumeGroup.add(innerPlume);

    // 5 Supersonic Mach Shock Diamonds inside the exhaust column
    const machDiamonds = [];
    const diamondGeo = new THREE.OctahedronGeometry(0.32, 1);
    const diamondMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    for (let i = 0; i < 5; i++) {
      const dm = new THREE.Mesh(diamondGeo, diamondMat);
      dm.scale.set(1 - i * 0.13, 1.8 - i * 0.2, 1 - i * 0.13);
      dm.position.set(0, -0.7 - i * 0.85, 0);
      plumeGroup.add(dm);
      machDiamonds.push(dm);
    }

    const nozzleGlowTex = makeGlowTexture(
      'rgba(255,255,245,1)',
      'rgba(255,175,65,0.85)',
      'rgba(255,75,0,0)'
    );
    const nozzleSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: nozzleGlowTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    nozzleSprite.scale.set(4.5, 4.5, 1);
    nozzleSprite.position.set(0, -0.35, 0);
    plumeGroup.add(nozzleSprite);

    /* =========================================================
       VOLUMETRIC BILLOWING SMOKE & DELUGE STEAM (NO SPARKLES)
       ========================================================= */
    const cloudTex = makeCloudTexture();

    // High-altitude atmospheric cloud deck that the rocket punches through during ascent
    const atmoClouds = [];
    const atmoCloudMatBase = new THREE.SpriteMaterial({
      map: cloudTex,
      transparent: true,
      opacity: 0.22,
      color: new THREE.Color(0x1f3252),
      depthWrite: false,
    });
    const atmoCloudCount = isMobile ? 12 : 42;
    for (let i = 0; i < atmoCloudCount; i++) {
      const sp = new THREE.Sprite(atmoCloudMatBase.clone());
      const ang = (i / atmoCloudCount) * Math.PI * 2 + Math.random() * 0.4;
      const rad = 6 + Math.random() * 44;
      sp.position.set(
        Math.cos(ang) * rad,
        24 + Math.random() * 14,
        Math.sin(ang) * rad
      );
      const sc = 16 + Math.random() * 20;
      sp.scale.set(sc * 1.4, sc * 0.75, 1);
      sp.material.rotation = Math.random() * Math.PI * 2;
      scene.add(sp);
      atmoClouds.push(sp);
    }

    const SMOKE_COUNT = isMobile ? 140 : 760;
    const smokeMatBase = new THREE.SpriteMaterial({
      map: cloudTex,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });
    const smokePool = Array.from({ length: SMOKE_COUNT }, () => {
      const sp = new THREE.Sprite(smokeMatBase.clone());
      sp.visible = false;
      scene.add(sp);
      return {
        sp,
        vx: 0, vy: 0, vz: 0,
        life: 0, maxLife: 1,
        startScale: 2, endScale: 10,
        rotSpeed: 0,
        turbPhase: Math.random() * Math.PI * 2,
        isCryo: false,
        isFireCloud: false,
      };
    });

    let smokeCursor = 0;
    function spawnSmokeAt(x, y, z, vx, vy, vz, startScale, endScale, maxLife, isCryo = true) {
      const s = smokePool[smokeCursor];
      smokeCursor = (smokeCursor + 1) % SMOKE_COUNT;
      s.isFireCloud = false;
      s.isCryo = isCryo;
      s.sp.position.set(x, y, z);
      s.vx = vx;
      s.vy = vy;
      s.vz = vz;
      s.maxLife = maxLife;
      s.life = maxLife;
      s.startScale = startScale;
      s.endScale = endScale;
      s.rotSpeed = (Math.random() - 0.5) * 0.9;
      s.sp.material.rotation = Math.random() * Math.PI * 2;
      s.sp.visible = true;
    }

    function spawnDelugeMist(count) {
      for (let i = 0; i < count; i++) {
        const sideX = (Math.random() < 0.5 ? -1 : 1) * (1.2 + Math.random() * 0.7);
        const dirZ = (Math.random() - 0.5) * 2.8;
        spawnSmokeAt(
          sideX,
          0.95 + Math.random() * 0.35,
          dirZ,
          -sideX * (1.4 + Math.random() * 1.4),
          -0.6 - Math.random() * 0.8,
          (Math.random() - 0.5) * 2.2,
          0.9,
          3.4,
          0.95 + Math.random() * 0.45,
          true
        );
      }
    }

    function spawnCableCutBurst() {
      for (const cb of umbilicalCables) {
        for (let k = 0; k < 4; k++) {
          spawnSmokeAt(
            cb.worldAttach.x + (Math.random() - 0.5) * 0.25,
            cb.worldAttach.y + (Math.random() - 0.5) * 0.25,
            cb.worldAttach.z + (Math.random() - 0.5) * 0.25,
            -cb.whipDir * (1.2 + Math.random() * 2.4),
            0.4 + Math.random() * 1.4,
            (Math.random() - 0.5) * 1.8,
            0.55,
            2.4,
            0.85 + Math.random() * 0.4,
            true
          );
        }
      }
    }

    function spawnSmoke(count, intensity, isCryo = false) {
      const actualCount = isMobile ? Math.max(1, Math.round(count * 0.45)) : count;
      const ry = rocketGroup.position.y;
      for (let i = 0; i < actualCount; i++) {
        const s = smokePool[smokeCursor];
        smokeCursor = (smokeCursor + 1) % SMOKE_COUNT;
        const ang = Math.random() * Math.PI * 2;
        s.isFireCloud = false;

        if (isCryo) {
          // Cold LOX venting drifting off the upper body
          s.sp.position.set(-0.48, 7.1 + (Math.random() - 0.5) * 0.45, 0.2);
          s.vx = -0.9 - Math.random() * 1.2;
          s.vy = -0.35 + Math.random() * 0.55;
          s.vz = (Math.random() - 0.5) * 0.7;
          s.maxLife = 1.4 + Math.random() * 0.9;
          s.startScale = 0.75;
          s.endScale = 3.2;
        } else if (ry < 8.5) {
          // Pad A27 Flame-Trench Massive Steam & Smoke Deluge:
          // Core luminous fire-steam clouds at the nozzle/trench + huge rolling cumulus smoke banks
          const fireCore = Math.random() < 0.22;
          s.isFireCloud = fireCore;
          const trenchJet = Math.random() < 0.72;
          if (fireCore) {
            const dirZ = Math.random() < 0.5 ? 1 : -1;
            s.sp.position.set(
              (Math.random() - 0.5) * 1.4,
              0.65 + Math.random() * 0.7,
              dirZ * (0.4 + Math.random() * 1.8)
            );
            s.vx = (Math.random() - 0.5) * 3.8;
            s.vy = 0.3 + Math.random() * 2.4;
            s.vz = dirZ * (7 + Math.random() * 9) * intensity;
            s.maxLife = 0.65 + Math.random() * 0.45;
            s.startScale = 2.6;
            s.endScale = 7.8;
          } else if (trenchJet) {
            const dirZ = Math.random() < 0.5 ? 1 : -1;
            s.sp.position.set(
              (Math.random() - 0.5) * 3.0,
              0.7 + Math.random() * 1.1,
              dirZ * (1.2 + Math.random() * 2.8)
            );
            const jetSpd = (10 + Math.random() * 14) * intensity;
            s.vx = (Math.random() - 0.5) * 6.5;
            s.vy = 0.6 + Math.random() * 4.2;
            s.vz = dirZ * jetSpd;
            s.maxLife = 2.1 + Math.random() * 1.6;
            s.startScale = 3.2;
            s.endScale = 13.5 + Math.random() * 5.5;
          } else {
            const rad = 0.6 + Math.random() * 2.4;
            s.sp.position.set(Math.cos(ang) * rad, 0.75 + Math.random() * 1.0, Math.sin(ang) * rad);
            const spd = (4.5 + Math.random() * 8.5) * intensity;
            s.vx = Math.cos(ang) * spd;
            s.vy = 1.4 + Math.random() * 4.8;
            s.vz = Math.sin(ang) * spd;
            s.maxLife = 2.0 + Math.random() * 1.5;
            s.startScale = 3.0;
            s.endScale = 12.5 + Math.random() * 5.0;
          }
        } else {
          // Dense continuous churning vertical smoke pillar trailing behind the climbing rocket
          const fireCore = Math.random() < 0.20;
          s.isFireCloud = fireCore;
          const rad = Math.random() * (fireCore ? 0.55 : 1.15);
          s.sp.position.set(
            rocketGroup.position.x + Math.cos(ang) * rad,
            ry - (fireCore ? 1.8 : 3.2) - Math.random() * 1.6,
            rocketGroup.position.z + Math.sin(ang) * rad
          );
          s.vx = Math.cos(ang) * (fireCore ? 1.0 : 2.2 + Math.random() * 3.0);
          s.vy = fireCore ? -(10 + Math.random() * 6) : -(5.5 + Math.random() * 7.5);
          s.vz = Math.sin(ang) * (fireCore ? 1.0 : 2.2 + Math.random() * 3.0);
          s.maxLife = fireCore ? (0.45 + Math.random() * 0.3) : (1.8 + Math.random() * 1.4);
          s.startScale = fireCore ? 2.4 : 2.8;
          s.endScale = fireCore ? 5.8 : (10.5 + Math.random() * 4.5);
        }
        s.life = s.maxLife;
        s.rotSpeed = (Math.random() - 0.5) * 0.65;
        s.isCryo = isCryo;
        s.sp.material.rotation = Math.random() * Math.PI * 2;
        s.sp.visible = true;
      }
    }

    function updateParticles(dt, thrustActive) {
      for (let i = 0; i < SMOKE_COUNT; i++) {
        const s = smokePool[i];
        if (s.life <= 0) {
          if (s.sp.visible) s.sp.visible = false;
          continue;
        }
        s.life -= dt;
        const p = 1 - Math.max(0, s.life / s.maxLife);
        s.sp.position.x += (s.vx + Math.sin(p * 6 + s.turbPhase) * 0.85) * dt;
        s.sp.position.y += (s.vy + (s.isCryo || s.isFireCloud ? 0 : p * 3.4)) * dt;
        s.sp.position.z += (s.vz + Math.cos(p * 6 + s.turbPhase) * 0.85) * dt;
        if (!s.isCryo && s.sp.position.y < 1.05) {
          s.sp.position.y = 1.05;
          s.vy = Math.abs(s.vy) * 0.38 + 1.1;
          s.vx *= 1.018;
          s.vz *= 1.018;
        }
        s.vx *= 0.984;
        s.vz *= 0.984;

        const scale = s.startScale + (s.endScale - s.startScale) * Math.pow(p, 0.65);
        s.sp.scale.set(scale, scale, 1);
        s.sp.material.rotation += s.rotSpeed * dt;

        if (s.isCryo) {
          s.sp.material.color.setRGB(0.72, 0.88, 1.0);
          s.sp.material.opacity = Math.sin(p * Math.PI) * 0.32;
        } else if (s.isFireCloud) {
          // Luminous warm engine-core cloud puff blending seamlessly into the steam bank
          const cool = Math.pow(1 - p, 0.7);
          s.sp.material.color.setRGB(
            0.65 + cool * 0.35,
            0.35 + cool * 0.56,
            0.22 + cool * 0.45
          );
          s.sp.material.opacity = Math.sin(Math.min(1, p * 1.15) * Math.PI) * 0.78;
        } else {
          // Thick Artemis-1 cumulus steam: bright warm amber-cream near plume, silver-slate in floodlights
          const distToPlume = s.sp.position.distanceTo(rocketGroup.position);
          const coreGlow = thrustActive ? Math.pow(Math.max(0, 1 - distToPlume / 20), 1.25) : 0;
          s.sp.material.color.setRGB(
            0.52 + coreGlow * 0.48,
            0.56 + coreGlow * 0.34,
            0.64 + coreGlow * 0.14
          );
          const envAlpha = p < 0.15 ? p / 0.15 : Math.pow(1 - (p - 0.15) / 0.85, 0.75);
          s.sp.material.opacity = envAlpha * 0.76;
        }
      }
    }

    /* =========================================================
       LOAD ATTACHED ROCKET.GLB MODEL (WITH PROCEDURAL FALLBACK)
       ========================================================= */
    let exhausterMat = null;
    let activeRocketModel = null;
    let glbLoaded = false;

    function buildFallbackRocket() {
      const grp = new THREE.Group();
      const coreMat = new THREE.MeshStandardMaterial({ color: 0xd96b27, roughness: 0.55, metalness: 0.18 });
      const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.35, metalness: 0.25 });
      const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.65 });
      const nozzleMat = new THREE.MeshStandardMaterial({
        color: 0x334155,
        roughness: 0.35,
        metalness: 0.85,
        emissive: new THREE.Color(0xff6611),
        emissiveIntensity: 0.08,
      });
      exhausterMat = nozzleMat;

      // Orange Core Stage
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.5, 5.8, 24), coreMat);
      core.position.y = 3.2;
      grp.add(core);

      // Interstage + Upper Stage + Capsule + Launch Escape Tower
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.48, 1.85, 24), whiteMat);
      upper.position.y = 7.02;
      grp.add(upper);

      const capsule = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.95, 24), whiteMat);
      capsule.position.y = 8.42;
      grp.add(capsule);

      const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.07, 0.95, 12), whiteMat);
      tower.position.y = 9.32;
      grp.add(tower);

      // Twin Solid Rocket Boosters
      for (const sx of [-0.76, 0.76]) {
        const srb = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.25, 5.3, 20), whiteMat);
        srb.position.set(sx, 2.85, 0);
        grp.add(srb);

        const srbBand = new THREE.Mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.42, 20), darkMat);
        srbBand.position.set(sx, 4.9, 0);
        grp.add(srbBand);

        const srbCone = new THREE.Mesh(new THREE.ConeGeometry(0.23, 0.75, 20), whiteMat);
        srbCone.position.set(sx, 5.88, 0);
        grp.add(srbCone);

        const srbNoz = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.24, 0.42, 16), nozzleMat);
        srbNoz.position.set(sx, 0.12, 0);
        grp.add(srbNoz);
      }

      // Main RS-25 Engine Bell
      const mainNoz = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.3, 0.46, 20), nozzleMat);
      mainNoz.position.set(0, 0.14, 0);
      grp.add(mainNoz);

      return grp;
    }

    function activateFallbackRocket() {
      if (finished || modelReady || glbLoaded) return;
      const fallback = buildFallbackRocket();
      activeRocketModel = fallback;
      rocketGroup.add(fallback);
      modelReady = true;
      loadedBytesPct = 100;
      if (missionConfirmed) {
        if (progressWrap) progressWrap.hidden = true;
        if (metricsEl) metricsEl.hidden = false;
        beginSequence();
      }
    }

    // Ensure every mobile/device sees the 3D rocket launch immediately without stalling on 15.6 MB GLB
    const glbFallbackTimer = setTimeout(activateFallbackRocket, isMobile ? 1400 : 12000);

    const loader = new GLTFLoader();
    loader.load(
      './assets/rocket.glb',
      (gltf) => {
        if (finished) return;
        clearTimeout(safetyTimer);
        clearTimeout(glbFallbackTimer);
        glbLoaded = true;

        const model = gltf.scene;
        model.updateMatrixWorld(true);

        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const targetHeight = 9.8;
        const scale = targetHeight / Math.max(size.y, 0.001);
        model.scale.setScalar(scale);

        model.position.set(
          -center.x * scale,
          -box.min.y * scale,
          -center.z * scale
        );

        model.traverse((child) => {
          if (child.isMesh && child.material) {
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            for (const m of mats) {
              if (m.name === 'exhausters') {
                exhausterMat = m;
                m.emissive = new THREE.Color(0xff6611);
                m.emissiveIntensity = 0.08;
              }
            }
          }
        });

        // Swap out procedural fallback only if liftoff hasn't begun yet
        if (activeRocketModel && phase !== 'sequence') {
          rocketGroup.remove(activeRocketModel);
          activeRocketModel = null;
        }
        if (!activeRocketModel) {
          activeRocketModel = model;
          rocketGroup.add(model);
        }
        modelReady = true;
        loadedBytesPct = 100;

        if (missionConfirmed) {
          if (progressWrap) progressWrap.hidden = true;
          if (metricsEl) metricsEl.hidden = false;
          beginSequence();
        }
      },
      (xhr) => {
        if (xhr.lengthComputable && xhr.total > 0) {
          loadedBytesPct = Math.min(100, Math.round((xhr.loaded / xhr.total) * 100));
        }
      },
      () => {
        clearTimeout(glbFallbackTimer);
        activateFallbackRocket();
      }
    );

    function beginSequence() {
      if (finished || phase === 'sequence') return;
      phase = 'sequence';
      seqTime = 0;
      cablesCut = false;
      delugeTimer = 0;
      lastCountdownLabel = '';
      lastBigLabel = '';
      lastCueIdx = -1;
      broadcastHidden = false;
      if (missionPrompt) missionPrompt.hidden = true;
      if (launchBottomEl) launchBottomEl.hidden = false;
      if (broadcastEl) {
        broadcastEl.hidden = false;
        broadcastEl.classList.remove('is-fading');
      }
      overlay.classList.add('is-broadcasting');
      if (prepFillEl) prepFillEl.style.width = '0%';
      checkPills.forEach((pill) => pill.classList.remove('is-active', 'is-go'));
      if (countdownEl) countdownEl.textContent = 'T-minus 10';
      if (stageEl) stageEl.textContent = 'Pre-launch check';
      if (statusEl) statusEl.textContent = 'Sensors checked — telemetry nominal.';
      startPadStationAudio();
      window.__missionAudio?.duck?.(0.28);
    }

    const stereoCam = new THREE.StereoCamera();
    stereoCam.eyeSep = 0.085;
    let vrPitch = 0;
    let vrYaw = 0;
    let lastVrWasActive = false;

    // 3D World-Space Cockpit HUD + Deep-Space WebXR Tour for Meta Quest 2
    const vrHudCanvas = document.createElement('canvas');
    vrHudCanvas.width = 768;
    vrHudCanvas.height = 256;
    const vrHudCtx = vrHudCanvas.getContext('2d');
    const vrHudTex = new THREE.CanvasTexture(vrHudCanvas);
    vrHudTex.colorSpace = THREE.SRGBColorSpace;
    const vrHudMat = new THREE.MeshBasicMaterial({
      map: vrHudTex,
      transparent: true,
      depthTest: false,
      opacity: 0.94,
    });
    const vrHudMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 0.39), vrHudMat);
    vrHudMesh.position.set(0, -0.44, -1.68);
    vrHudMesh.rotation.x = -0.2;
    vrHudMesh.renderOrder = 999;
    vrHudMesh.visible = false;
    cameraRig.add(vrHudMesh);

    const vrSpaceGroup = new THREE.Group();
    vrSpaceGroup.visible = false;
    scene.add(vrSpaceGroup);

    let vrSpaceBuilt = false;
    let vrSpaceItems = [];
    let vrSpaceTravel = 0;
    let vrSpaceShowTeam = false;
    let vrSpaceLastTrigger = false;
    let vrSpaceLastGrip = false;
    let lastVrHudSig = '';

    function drawVrHud(lineTop, heroText, subText, footText) {
      const sig = `${lineTop}|${heroText}|${subText}|${footText}`;
      if (sig === lastVrHudSig || !vrHudCtx) return;
      lastVrHudSig = sig;
      const w = vrHudCanvas.width, h = vrHudCanvas.height;
      vrHudCtx.clearRect(0, 0, w, h);
      vrHudCtx.fillStyle = 'rgba(5, 9, 24, 0.78)';
      vrHudCtx.strokeStyle = 'rgba(56, 189, 248, 0.52)';
      vrHudCtx.lineWidth = 3;
      if (typeof vrHudCtx.roundRect === 'function') {
        vrHudCtx.beginPath();
        vrHudCtx.roundRect(10, 10, w - 20, h - 20, 22);
        vrHudCtx.fill();
        vrHudCtx.stroke();
      } else {
        vrHudCtx.fillRect(10, 10, w - 20, h - 20);
      }
      vrHudCtx.textAlign = 'center';
      vrHudCtx.fillStyle = '#7dd3fc';
      vrHudCtx.font = '700 20px monospace';
      vrHudCtx.fillText(lineTop, w / 2, 54);
      vrHudCtx.fillStyle = '#ffffff';
      vrHudCtx.font = '900 62px sans-serif';
      vrHudCtx.fillText(heroText, w / 2, 130);
      vrHudCtx.fillStyle = '#e2e8f0';
      vrHudCtx.font = '600 22px sans-serif';
      vrHudCtx.fillText(subText, w / 2, 178);
      vrHudCtx.fillStyle = 'rgba(148, 163, 184, 0.9)';
      vrHudCtx.font = '600 16px monospace';
      vrHudCtx.fillText(footText, w / 2, 222);
      vrHudTex.needsUpdate = true;
    }

    function buildVrSpaceScene() {
      if (vrSpaceBuilt) return;
      vrSpaceBuilt = true;
      const sun = new THREE.DirectionalLight(0xf1f7ff, 2.2);
      sun.position.set(-8, 5, 10);
      vrSpaceGroup.add(sun);
      const texLoader = new THREE.TextureLoader();
      const planetSpecs = [
        { title: 'AIRA A27 · EARTH', sub: 'NATIONWIDE ROBOTICS CHAMPIONSHIP', tex: './assets/8k_earth_dayma.jpg', x: 5.5, y: 0.4 },
        { title: 'COMET CHASE', sub: 'AUTONOMOUS ROBOTICS · 1ST ₹1,00,000', tex: './assets/planets/planet-2.webp', x: -5.8, y: -0.6 },
        { title: 'GALACTIC GOAL', sub: '2V2 ROBO FOOTBALL · 1ST ₹1,00,000', tex: './assets/planets/planet-3.webp', x: 5.8, y: 1.0 },
        { title: 'BUILT BY MAKERS', sub: 'ADITYA DEGREE COLLEGE · KAKINADA', tex: './assets/planets/planet-4.webp', x: -5.5, y: 0.2 },
        { title: 'PERKS & STAY', sub: '₹3,00,000 TOTAL PRIZE POOL', tex: './assets/planets/planet-5.webp', x: 5.2, y: -0.8 },
        { title: 'YOUR BOT OUR ARENA', sub: 'FEBRUARY 26, 2027 · KAKINADA', tex: './assets/planets/planet-6.webp', x: -5.4, y: 0.3 },
      ];
      const teamSpecs = [
        { title: 'G VEERASAI NAIDU', sub: 'TECH HEAD · LECTURER IN AI & ROBOTICS', tex: './assets/tech%20team/veera.jpg.jpeg', x: 5.0, y: 0.2 },
        { title: 'N LIKHITHA JASMINE', sub: 'TECH TEAM · ADITYA ROBOVERSE 2K27', tex: './assets/tech%20team/N%20Likitha%20Jasmine.jpeg', x: -5.0, y: -0.2 },
        { title: 'D SRIKARI', sub: 'TECH TEAM · ADITYA ROBOVERSE 2K27', tex: './assets/tech%20team/D%20Srikari.jpeg', x: 4.5, y: 0.3 },
        { title: 'K PRAHATHI', sub: 'TECH TEAM · ADITYA ROBOVERSE 2K27', tex: './assets/tech%20team/K%20Prahathi.jpeg', x: -5.0, y: 0.1 },
        { title: 'Y DINAKAR NAIDU', sub: 'TECH TEAM · ADITYA ROBOVERSE 2K27', tex: './assets/tech%20team/Y%20Dinakar%20Naidu.jpg', x: 5.0, y: -0.1 },
      ];

      const makeCard = (item, isTeam, idx) => {
        const z = -(idx * 26 + 18);
        const t = texLoader.load(item.tex);
        t.colorSpace = THREE.SRGBColorSpace;
        let mesh;
        if (isTeam) {
          mesh = new THREE.Mesh(
            new THREE.PlaneGeometry(4.8, 6.2),
            new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide })
          );
        } else {
          mesh = new THREE.Mesh(
            new THREE.SphereGeometry(3.4, 48, 32),
            new THREE.MeshStandardMaterial({ map: t, roughness: 0.65, metalness: 0.08 })
          );
        }
        mesh.position.set(item.x, item.y, z);
        vrSpaceGroup.add(mesh);
        vrSpaceItems.push({ mesh, isTeam, title: item.title, sub: item.sub, z });
      };

      planetSpecs.forEach((p, idx) => makeCard(p, false, idx));
      teamSpecs.forEach((m, idx) => makeCard(m, true, idx));
    }

    enterVrSpaceMode = () => {
      phase = 'vr_space';
      stopThrusterAudio();
      if (broadcastEl) broadcastEl.hidden = true;
      overlay.classList.remove('is-broadcasting');
      if (window.__missionAudio) {
        window.__missionAudio.duck?.(false);
        if (!window.__missionAudio.muted && !window.__missionAudio.playing) {
          window.__missionAudio.start?.({ silent: true });
        }
      }
      padGroup.visible = false;
      towerGroup.visible = false;
      rocketGroup.visible = false;
      plumeGroup.visible = false;
      skyDomeMat.opacity = 0;
      starMat.opacity = 1;
      starField.position.y = 0;
      scene.fog.density = 0.0012;
      buildVrSpaceScene();
      vrSpaceGroup.visible = true;
      vrSpaceTravel = 0;
      cameraRig.position.set(0, 0, 0);
      cameraRig.quaternion.identity();
      vrSpaceItems.forEach((it) => {
        it.mesh.visible = it.isTeam === vrSpaceShowTeam;
      });
    };

    window.__exitQuestXr = () => {
      if (xrSession) {
        const s = xrSession;
        xrSession = null;
        s.end().catch(() => {});
      }
    };

    async function requestQuestWebXR() {
      if (xrSession || !navigator.xr || typeof navigator.xr.requestSession !== 'function') return;
      try {
        const session = await navigator.xr.requestSession('immersive-vr', {
          optionalFeatures: ['local-floor', 'bounded-floor'],
        });
        xrSession = session;
        session.addEventListener('end', () => {
          xrSession = null;
          vrHudMesh.visible = false;
          if (typeof window.__setVrMode === 'function') window.__setVrMode(false);
          if (phase === 'vr_space' || !finished) {
            finishLaunch(true);
          }
        });
        await renderer.xr.setSession(session);
      } catch {
        // Fallback smoothly to SBS VR mode when no WebXR headset/runtime is attached
      }
    }

    let displaySyncPct = 0;
    let autoLaunchScheduled = false;
    const syncStartAt = performance.now();
    const MIN_SYNC_VISUAL_MS = reducedMotion ? 700 : 1850;

    function tickSyncUi() {
      if (finished || phase === 'sequence' || phase === 'vr_space') return;
      const elapsed = performance.now() - syncStartAt;
      const timeCap = Math.min(100, (elapsed / MIN_SYNC_VISUAL_MS) * 100);
      const targetPct = modelReady
        ? Math.round(timeCap)
        : Math.min(94, Math.round(Math.max(loadedBytesPct * 0.94, timeCap * 0.85)));
      if (targetPct > displaySyncPct) displaySyncPct = targetPct;

      if (progressBar) progressBar.style.width = `${displaySyncPct}%`;
      if (percentEl) percentEl.textContent = `${displaySyncPct}%`;
      if (missionSyncPct) missionSyncPct.textContent = `${displaySyncPct}%`;

      if (modelReady && displaySyncPct >= 100 && !autoLaunchScheduled) {
        autoLaunchScheduled = true;
        if (progressWrap) progressWrap.hidden = true;
        if (metricsEl) metricsEl.hidden = false;
        setTimeout(() => {
          if (finished || phase === 'sequence') return;
          phase = 'awaiting_yes';
          if (missionOrbitLoaderWrap) missionOrbitLoaderWrap.hidden = true;
          if (missionPromptKicker) missionPromptKicker.hidden = false;
          if (missionPromptTitle) {
            missionPromptTitle.hidden = false;
            missionPromptTitle.textContent = 'Ready to start the mission?';
          }
          if (missionPromptSub) missionPromptSub.hidden = true;
          if (missionPromptActions) missionPromptActions.hidden = false;
          if (countdownEl) countdownEl.textContent = 'Standby';
          if (stageEl) stageEl.textContent = 'Pad A27 ready';
          if (statusEl) statusEl.textContent = 'Standby on Pad A27 — awaiting mission authorization.';
        }, 320);
      } else if (!autoLaunchScheduled) {
        requestAnimationFrame(tickSyncUi);
      }
    }
    requestAnimationFrame(tickSyncUi);

    const unlockGestureAudio = () => {
      if (finished) return;
      if (window.__missionAudio && !window.__missionAudio.muted && !window.__missionAudio.playing) {
        window.__missionAudio.start?.({ silent: true, fromUserGesture: true });
      }
      ensureAudioCtx();
    };
    window.addEventListener('pointerdown', unlockGestureAudio, { once: true, passive: true });
    window.addEventListener('keydown', unlockGestureAudio, { once: true });

    function startMissionFromClick(enableVr = false) {
      if (finished) return;
      missionConfirmed = true;
      if (missionPrompt) missionPrompt.classList.remove('is-hold');

      if (enableVr) {
        requestQuestWebXR();
        if (typeof window.__setVrMode === 'function') {
          window.__setVrMode(true);
        } else {
          window.__vrMode = true;
          document.documentElement.classList.add('vr-mode');
          const vrExit = document.getElementById('vrExitBtn');
          if (vrExit) vrExit.hidden = false;
        }
        try {
          if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
            DeviceOrientationEvent.requestPermission().catch(() => {});
          }
        } catch {
          // Ignore on desktop browsers
        }
      }

      // Enter fullscreen on laptop/desktop only (never on mobile/touch) & start audio on user click
      if (!isMobile) {
        window.__enterMissionFullscreen?.();
      }
      if (window.__missionAudio && !window.__missionAudio.muted) {
        window.__missionAudio.start?.({ silent: true, fromUserGesture: true });
      }
      // Pre-warm speechSynthesis & resume WebAudio context inside user gesture
      try {
        if ('speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function') {
          window.speechSynthesis.resume?.();
          const warm = new SpeechSynthesisUtterance(' ');
          warm.volume = 0;
          window.speechSynthesis.speak(warm);
        }
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC && !thrustAudioCtx) {
          thrustAudioCtx = new AC();
          if (thrustAudioCtx.state === 'suspended') {
            thrustAudioCtx.resume().catch(() => {});
          }
        }
      } catch {
        // Safe fallback
      }

      if (modelReady) {
        beginSequence();
      } else if (missionPromptSub) {
        missionPromptSub.textContent = 'Vehicle telemetry syncing — launching momentarily…';
      }
    }

    missionYesBtn?.addEventListener('click', () => startMissionFromClick(false));
    missionVrBtn?.addEventListener('click', () => startMissionFromClick(true));

    missionNoBtn?.addEventListener('click', () => {
      if (finished) return;
      missionConfirmed = false;
      if (missionPrompt) missionPrompt.classList.add('is-hold');
      if (missionPromptSub) {
        missionPromptSub.textContent = 'Mission on hold — click YES whenever you are ready to launch.';
      }
      if (statusEl) statusEl.textContent = 'MISSION ON HOLD · STANDING BY AT PAD A27';
    });

    skipBtn?.addEventListener('click', () => {
      if (!isMobile) {
        window.__enterMissionFullscreen?.();
      }
      if (window.__missionAudio && !window.__missionAudio.muted) {
        window.__missionAudio.start?.({ silent: true, fromUserGesture: true });
      }
    });

    // Pointer parallax & resize
    window.addEventListener('pointermove', (e) => {
      ptrX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      ptrY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    }, { passive: true });

    window.addEventListener('resize', () => {
      isMobile = uaMobile || window.innerWidth <= 768 ||
        window.matchMedia('(pointer:coarse)').matches || window.matchMedia('(hover:none)').matches;
      if (!renderer || !camera || stopped) return;
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 1);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      composer?.setSize(w, h);
      bloomPass?.setSize(w, h);
    });

    /* =========================================================
       MAIN 10-SECOND MULTI-ANGLE CINEMATIC RENDER LOOP
       ========================================================= */
    let prev = performance.now();
    let cryoTimer = 0;
    let delugeTimer = 0;
    let cablesCut = false;

    let cutFlashTimer = 0;
    function setShotInfo(shotIdx, camText, stageText, statusText) {
      if (lastShot === shotIdx) return;
      lastShot = shotIdx;
      if (camLabelEl) camLabelEl.textContent = camText;
      if (stageEl) stageEl.textContent = stageText;
      if (statusEl) statusEl.textContent = statusText;
      overlay.classList.toggle('is-rumble', shotIdx >= 5 && shotIdx <= 8);
      if (shotIdx > 0) {
        overlay.classList.add('is-cut');
        clearTimeout(cutFlashTimer);
        cutFlashTimer = setTimeout(() => overlay.classList.remove('is-cut'), 95);
      }
      if (shotIdx >= 5 && audioStarted) {
        window.__missionAudio?.duck?.(true);
      }
    }

    // Multi-frequency acoustic & mechanical shock vibration generator
    function getAcousticShake(tSec, amp) {
      if (amp <= 0 || reducedMotion) return { x: 0, y: 0, z: 0, roll: 0 };
      const lowX = Math.sin(tSec * 68) * 0.45 + Math.sin(tSec * 43 + 1.1) * 0.35;
      const lowY = Math.cos(tSec * 74 + 0.7) * 0.5 + Math.sin(tSec * 37) * 0.3;
      const crackleX = (Math.random() - 0.5) * 0.9;
      const crackleY = (Math.random() - 0.5) * 0.9;
      return {
        x: (lowX + crackleX) * amp,
        y: (lowY + crackleY) * amp,
        z: (Math.sin(tSec * 52) * 0.35 + (Math.random() - 0.5) * 0.5) * amp,
        roll: (Math.sin(tSec * 49) * 0.012 + (Math.random() - 0.5) * 0.016) * (amp / 0.14),
      };
    }

    function updatePrelaunchDialogue(currentClimb = 0) {
      if (prepFillEl) {
        const pct = Math.min(100, Math.round((seqTime / T_IGNITION) * 100));
        prepFillEl.style.width = `${pct}%`;
      }
      if (seqTime < T_IGNITION) {
        let activeCueIdx = 0;
        for (let i = 0; i < STATION_CUES.length; i++) {
          if (seqTime >= STATION_CUES[i].at) activeCueIdx = i;
        }
        if (activeCueIdx !== lastCueIdx) {
          lastCueIdx = activeCueIdx;
          const cue = STATION_CUES[activeCueIdx];
          if (commsSpeakerEl) commsSpeakerEl.textContent = cue.speaker;
          if (dialogueEl) {
            dialogueEl.textContent = cue.text;
            dialogueEl.classList.remove('is-swap');
            void dialogueEl.offsetWidth;
            dialogueEl.classList.add('is-swap');
          }
          checkPills.forEach((pill, idx) => {
            pill.classList.toggle('is-go', idx < cue.checkIdx);
            pill.classList.toggle('is-active', idx === cue.checkIdx);
          });
          playQuindarTone(true);
          playStationMilestoneSfx(cue.checkIdx);
          speakCallout(cue.speech);
        }

        const remSec = Math.max(1, Math.min(10, Math.ceil(T_IGNITION - seqTime)));
        const bigStr = `T-minus ${remSec}`;
        if (bigStr !== lastBigLabel) {
          lastBigLabel = bigStr;
          if (bigPrefixEl) bigPrefixEl.textContent = '';
          if (bigTimerEl) {
            bigTimerEl.textContent = bigStr;
            bigTimerEl.classList.remove('is-liftoff', 'is-tick');
            bigTimerEl.classList.toggle('is-critical', remSec <= 3);
            void bigTimerEl.offsetWidth;
            bigTimerEl.classList.add('is-tick');
          }
          playCountdownTick(remSec, false);
        }
      } else {
        if (lastBigLabel !== 'LIFTOFF') {
          lastBigLabel = 'LIFTOFF';
          checkPills.forEach((pill) => {
            pill.classList.remove('is-active');
            pill.classList.add('is-go');
          });
          if (bigPrefixEl) bigPrefixEl.textContent = '';
          if (bigTimerEl) {
            bigTimerEl.textContent = 'Liftoff · T+0';
            bigTimerEl.classList.remove('is-critical', 'is-tick');
            bigTimerEl.classList.add('is-liftoff', 'is-tick');
          }
          if (commsSpeakerEl) commsSpeakerEl.textContent = 'Flight Director · Pad A27';
          playQuindarTone(false);
          playCountdownTick(0, true);
          speakCallout('Liftoff! Mission Aira A 27!');
        }
        let ascentIdx = 0;
        for (let i = 0; i < ASCENT_CAPTIONS.length; i++) {
          if (seqTime >= ASCENT_CAPTIONS[i].at) ascentIdx = i;
        }
        const ascentCueId = 100 + ascentIdx;
        if (lastCueIdx !== ascentCueId) {
          lastCueIdx = ascentCueId;
          const plusSec = Math.max(0, Math.floor(seqTime - T_IGNITION));
          if (bigTimerEl && ascentIdx > 0) {
            bigTimerEl.textContent = `T+${plusSec}s · ${Math.round(currentClimb * 1.15)} km`;
          }
          if (dialogueEl) {
            dialogueEl.textContent = ASCENT_CAPTIONS[ascentIdx].text;
            dialogueEl.classList.remove('is-swap');
            void dialogueEl.offsetWidth;
            dialogueEl.classList.add('is-swap');
          }
        } else if (bigTimerEl && ascentIdx > 0) {
          const plusSec = Math.max(0, Math.floor(seqTime - T_IGNITION));
          bigTimerEl.textContent = `T+${plusSec}s · ${(currentClimb * 1.15).toFixed(1)} km`;
        }
        if (seqTime >= TOTAL_SEQ_DURATION - 1.2 && broadcastEl && !broadcastHidden) {
          broadcastHidden = true;
          broadcastEl.classList.add('is-fading');
          overlay.classList.remove('is-broadcasting');
          setTimeout(() => {
            if (broadcastEl) broadcastEl.hidden = true;
          }, 680);
        }
      }
    }

    const vrLookMat = new THREE.Matrix4();
    const vrLookTarget = new THREE.Vector3();
    const vrUp = new THREE.Vector3(0, 1, 0);
    function setCameraShot(px, py, pz, lx, ly, lz, fovDeg, rollZ = 0) {
      if (renderer && renderer.xr && renderer.xr.isPresenting) {
        cameraRig.position.set(px, py, pz);
        vrLookMat.lookAt(cameraRig.position, vrLookTarget.set(lx, ly, lz), vrUp);
        cameraRig.quaternion.setFromRotationMatrix(vrLookMat);
        return;
      }
      cameraRig.position.set(0, 0, 0);
      cameraRig.quaternion.identity();
      const aspect = window.innerWidth / Math.max(window.innerHeight, 1);
      const portraitFovBoost = aspect < 0.85 ? Math.min(18, (0.85 - aspect) * 26) : 0;
      camera.fov = fovDeg + portraitFovBoost;
      camera.updateProjectionMatrix();
      camera.position.set(px, py, pz);
      camera.lookAt(lx, ly, lz);
      if (rollZ) camera.rotateZ(rollZ);
    }

    function animate(now) {
      if (stopped) return;
      try {

      const dt = Math.min(0.05, Math.max(0.001, (now - prev) / 1000));
      prev = now;
      const isXrPresenting = Boolean(renderer && renderer.xr && renderer.xr.isPresenting);
      vrHudMesh.visible = isXrPresenting && (phase === 'sequence' || phase === 'vr_space');

      smoothPtrX += (ptrX - smoothPtrX) * Math.min(1, dt * 5);
      smoothPtrY += (ptrY - smoothPtrY) * Math.min(1, dt * 5);

      // Blinking tower aviation beacon & subtle floodlight breath
      const beaconPulse = Math.pow(0.5 + 0.5 * Math.sin(now * 0.006), 3);
      beaconLight.intensity = 0.5 + beaconPulse * 3.5;
      for (const fb of floodBeams) {
        fb.mesh.rotation.z = Math.sin(now * 0.0007 + fb.phase) * 0.025;
      }

      starField.rotation.y += dt * 0.008;

      let thrustActive = false;
      if (!isXrPresenting) camera.rotation.z = 0;

      if (phase === 'vr_space') {
        // Meta Quest 2 WebXR Post-Launch Space Flight through Planets & Tech Team
        let stickForward = 0;
        let triggerPressed = false;
        let gripPressed = false;
        if (xrSession && xrSession.inputSources) {
          for (const src of xrSession.inputSources) {
            const gp = src.gamepad;
            if (!gp) continue;
            const axY = gp.axes.length >= 4 ? gp.axes[3] : (gp.axes[1] || 0);
            if (Math.abs(axY) > 0.14) stickForward -= axY;
            if (gp.buttons[0]?.pressed) triggerPressed = true;
            if (gp.buttons[1]?.pressed) gripPressed = true;
          }
        }
        if (triggerPressed && !vrSpaceLastTrigger) vrSpaceTravel += 26;
        if (gripPressed && !vrSpaceLastGrip) {
          vrSpaceShowTeam = !vrSpaceShowTeam;
          vrSpaceTravel = 0;
          vrSpaceItems.forEach((it) => { it.mesh.visible = it.isTeam === vrSpaceShowTeam; });
        }
        vrSpaceLastTrigger = triggerPressed;
        vrSpaceLastGrip = gripPressed;

        const filtered = vrSpaceItems.filter((it) => it.isTeam === vrSpaceShowTeam);
        const totalSpan = Math.max(1, filtered.length * 26);
        const autoSpeed = Math.abs(stickForward) > 0.12 ? stickForward * 24 : 3.2;
        vrSpaceTravel = (vrSpaceTravel + dt * autoSpeed + totalSpan) % totalSpan;
        cameraRig.position.set(0, 0, -vrSpaceTravel);
        cameraRig.quaternion.identity();

        let closest = filtered[0];
        let bestDist = Infinity;
        for (const it of filtered) {
          if (!it.isTeam) it.mesh.rotation.y += dt * 0.22;
          const dist = Math.abs(it.z - (-vrSpaceTravel));
          if (dist < bestDist) { bestDist = dist; closest = it; }
        }
        if (closest) {
          drawVrHud(
            vrSpaceShowTeam ? 'META QUEST 2 · TECH TEAM' : 'META QUEST 2 · MISSION AIRA A27',
            closest.title,
            closest.sub,
            'THUMBSTICK: FLY · TRIGGER: NEXT · GRIP: SWITCH PLANETS/TEAM'
          );
        }
      } else if (phase === 'loading' || phase === 'awaiting_yes') {
        // Hold smoothly on Pad A27 wide floodlit frame with gentle LOX venting while awaiting YES
        cryoTimer += dt;
        if (cryoTimer > 0.09) {
          cryoTimer = 0;
          spawnSmoke(1, 0.28, true);
        }
        setCameraShot(
          -14.5 + smoothPtrX * 0.7,
          2.2 - smoothPtrY * 0.35,
          isMobile ? 16.5 : 14.0,
          -1.2, 5.4, 0,
          isMobile ? 40 : 30
        );
      } else if (phase === 'sequence') {
        seqTime += dt;

        // Calculate slow, realistic heavy-lift trajectory:
        // 0..2s: 2s Launch Commit Hold -> 2..17s: 15s authentic Artemis-1 ascent (no rushing to space!)
        let climb = 0;
        let speed = 0;
        const maxSkyProgress = clamp((seqTime - T_IGNITION) / (TOTAL_SEQ_DURATION - T_IGNITION), 0, 1);

        // Sky dome & atmospheric clouds subtly darken to deep space only near the end
        skyDomeMat.opacity = Math.max(0.05, 0.92 * (1 - Math.pow(maxSkyProgress, 2.2)));
        starMat.opacity = 0.45 + Math.pow(maxSkyProgress, 1.4) * 0.55;

        if (seqTime >= T_IGNITION) {
          const ignElapsed = seqTime - T_IGNITION;
          const ignP = Math.min(1, ignElapsed / 1.15);
          // Realistic SLS gravity-turn ascent: heavy slow tower clear (0.7s..4.5s), graceful cloud pierce (4.5s..12.6s)
          const liftT = Math.max(0, ignElapsed - 0.65);
          const liftDur = TOTAL_SEQ_DURATION - (T_IGNITION + 0.65);
          const lp = Math.min(1.15, liftT / Math.max(liftDur, 0.001));
          climb = Math.pow(lp, 2.65) * 92;
          speed = (2.65 * Math.pow(lp, 1.65) * 92) / Math.max(liftDur, 0.001);

          thrustActive = true;
          plumeGroup.visible = true;
          rofiLight.intensity = 0;

          if (!cablesCut) {
            cablesCut = true;
            spawnCableCutBurst();
          }
          // Brief crisp pyro flash when cables & hold-down bolts release
          cableCutFlashLight.intensity = ignElapsed < 0.32 ? (1 - ignElapsed / 0.32) * 18 : 0;

          if (!audioStarted) {
            triggerThrusterAudio(Math.max(2.0, TOTAL_SEQ_DURATION - seqTime));
          }

          // Retract tower umbilical swing arms, whip severed cables, tilt TSMs & open hold-down clamps
          const retract = Math.min(1, ignP * 1.35);
          const whipEase = Math.min(1, ignElapsed / 0.5);
          swingArms.forEach((arm, idx) => {
            arm.rotation.y = -retract * (1.02 + idx * 0.08);
          });
          for (const tm of tailMasts) {
            tm.pivot.rotation.z = -tm.side * retract * 0.48;
          }
          for (const cb of umbilicalCables) {
            const whipOsc = Math.sin(ignElapsed * 18 + cb.phase) * Math.exp(-ignElapsed * 3.0) * 0.35;
            cb.pivot.rotation.z = -cb.whipDir * (whipEase * 1.15 + whipOsc);
          }
          for (const arm of clamps) {
            arm.rotation.x = retract * 0.85;
          }

          // Animate Mach Diamonds + Flickering Plume
          const flicker = 0.86 + Math.random() * 0.32;
          const ramp = Math.min(1, ignP * 1.35);
          outerPlume.scale.set(
            (0.78 + ramp * 0.48) * (0.95 + Math.random() * 0.1),
            (0.58 + ramp * 1.25) * flicker,
            (0.78 + ramp * 0.48) * (0.95 + Math.random() * 0.1)
          );
          innerPlume.scale.set(0.68 + ramp * 0.42, (0.52 + ramp * 1.18) * flicker, 0.68 + ramp * 0.42);
          machDiamonds.forEach((dm, idx) => {
            const wave = 0.84 + 0.28 * Math.sin(now * 0.048 - idx * 1.35);
            dm.scale.set((1 - idx * 0.13) * wave, (1.85 - idx * 0.2) * ramp * wave, (1 - idx * 0.13) * wave);
          });

          nozzleSprite.material.opacity = (0.48 + ramp * 0.52) * flicker;
          thrusterLight.intensity = (16 + ramp * 42) * flicker;
          padBounceLight.color.setHex(0xff8c3a);
          padBounceLight.intensity = Math.max(0, 1 - climb / 28) * (22 + ramp * 36) * flicker;
          if (exhausterMat) exhausterMat.emissiveIntensity = 0.38 + ramp * 2.0;

          // Illuminate atmospheric cloud deck from below as the rocket approaches & pierces it
          for (const ac of atmoClouds) {
            const dist = Math.abs(ac.position.y - climb);
            const warm = Math.max(0, 1 - dist / 24) * ramp;
            ac.material.color.setRGB(0.14 + warm * 0.72, 0.22 + warm * 0.44, 0.36 + warm * 0.12);
            ac.material.opacity = 0.18 + warm * 0.28;
          }

          // Pad Ignition Flash & Shockwave Ring
          if (ignP < 0.32) {
            overlay.classList.add('is-flash');
          } else {
            overlay.classList.remove('is-flash');
          }
          shockwaveRing.scale.setScalar(1 + ignP * 7.8);
          shockwaveMat.opacity = Math.max(0, (1 - ignP) * 0.72);

          // Dense billowing steam & exhaust smoke (zero sparkle dots)
          spawnSmoke(climb < 9.5 ? 14 : 9, 0.85 + ramp * 0.55, false);

          // Pad Twang + realistic gravity-turn pitchover + multi-frequency airframe vibration
          const twang = ignElapsed < 1.3 ? Math.sin(ignElapsed * 14) * Math.exp(-ignElapsed * 2.4) * 0.024 : 0;
          const pitchOver = climb > 12 ? Math.min(0.15, ((climb - 12) / 80) * 0.15) : 0;
          const vibeAmp = climb < 10 ? 0.072 : 0.032;
          const rv = getAcousticShake(seqTime, vibeAmp);
          rocketGroup.position.set(rv.x * 0.65, 0.38 + climb, rv.z * 0.65);
          rocketGroup.rotation.z = twang - pitchOver;
          rocketGroup.rotation.y = Math.max(0, lp - 0.18) * 0.45;
        } else {
          // 0.0s -> 10.0s: Rocket held securely on Pad A27 while station checks, audio & 10..1 timer run
          if (!stationAudioStarted) startPadStationAudio();
          updatePrelaunchDialogue(0);

          cryoTimer += dt;
          if (cryoTimer > (seqTime >= T_PRE_FUEL ? 0.05 : 0.08)) {
            cryoTimer = 0;
            spawnSmoke(seqTime >= T_PRE_FUEL ? 2 : 1, 0.3, true);
          }

          if (seqTime >= T_PRE_DELUGE) {
            delugeTimer += dt;
            if (delugeTimer > 0.036) {
              delugeTimer = 0;
              spawnDelugeMist(5);
            }
            if (delugeAmbientGain && thrustAudioCtx) {
              delugeAmbientGain.gain.setTargetAtTime(0.26, thrustAudioCtx.currentTime, 0.2);
            }
          }

          // Engine gimbal & telemetry visual pulse during gimbal check (3.8s -> 5.8s)
          const inGimbalCheck = seqTime >= T_PRE_GIMBAL && seqTime < T_PRE_DELUGE;
          if (exhausterMat) {
            exhausterMat.emissiveIntensity = inGimbalCheck
              ? 0.26 + 0.34 * (0.5 + 0.5 * Math.sin(seqTime * 11))
              : 0.08;
          }
          if (inGimbalCheck) {
            padBounceLight.color.setHex(0xff9944);
            padBounceLight.intensity = 6 + 4 * Math.sin(seqTime * 11);
          } else if (seqTime >= T_PRE_DELUGE) {
            padBounceLight.color.setHex(0x7dd3fc);
            padBounceLight.intensity = 5 + 3.5 * Math.sin(seqTime * 9);
          } else {
            padBounceLight.intensity = 0;
          }

          if (seqTime >= T_PRE_ROFI) {
            rofiLight.intensity = (0.45 + Math.random() * 1.1) * 9.5;
          } else {
            rofiLight.intensity = 0;
          }

          rocketGroup.position.set(0, 0.38, 0);
          rocketGroup.rotation.z = inGimbalCheck ? Math.sin(seqTime * 7.5) * 0.004 : 0;
        }

        // Update telemetry readouts & Big 10-Second Countdown -> Ignition Liftoff Clock
        if (seqTime >= T_IGNITION) {
          updatePrelaunchDialogue(climb);
        }
        if (altEl) altEl.textContent = `${(climb * 1.15).toFixed(1).padStart(5, '0')} KM`;
        if (velEl) velEl.textContent = `MACH ${(speed * 0.085).toFixed(1)}`;

        let hudReadout = null;
        if (seqTime < T_IGNITION) {
          const rem = Math.max(1, Math.min(10, Math.ceil(T_IGNITION - seqTime)));
          hudReadout = `T - ${String(rem).padStart(2, '0')}`;
        } else {
          const plus = Math.floor(seqTime - T_IGNITION);
          hudReadout = `T + ${String(plus).padStart(2, '0')}`;
        }
        if (hudReadout !== lastCountdownLabel) {
          lastCountdownLabel = hudReadout;
          if (countdownEl) countdownEl.textContent = hudReadout;
        }
        overlay.classList.toggle('is-final-count', seqTime < T_IGNITION);

        if (isXrPresenting) {
          const timerTxt = seqTime < T_IGNITION ? `T - ${String(Math.max(1, Math.ceil(T_IGNITION - seqTime))).padStart(2, '0')}` : 'LIFTOFF!';
          const activeCue = STATION_CUES[Math.max(0, lastCueIdx)];
          drawVrHud(
            'ADITYA ROBOVERSE 2K27 · PAD A27',
            timerTxt,
            seqTime < T_IGNITION ? (activeCue?.text || 'PRE-LAUNCH') : 'VEHICLE HAS CLEARED THE TOWER!',
            `ALT ${(climb * 1.15).toFixed(1)} KM  ·  MACH ${(speed * 0.085).toFixed(1)}`
          );
        }

        // -----------------------------------------------------
        // 10s PRE-LAUNCH STATION ANGLES + 12s ARTEMIS-1 ASCENT
        // -----------------------------------------------------
        if (seqTime < T_PRE_FUEL) {
          // 0.0s -> 1.8s: Sensors Checked · West Telephoto Hero Sweep
          const p = seqTime / T_PRE_FUEL;
          setShotInfo(
            0,
            'Pad A27 · West telephoto',
            'Sensor check',
            'Sensors checked — telemetry and guidance nominal.'
          );
          setCameraShot(
            -15.2 + p * 1.1 + smoothPtrX * 0.7,
            2.1 + p * 0.4 - smoothPtrY * 0.35,
            (isMobile ? 17.5 : 14.8) - p * 0.9,
            -1.2, 5.4, 0,
            isMobile ? 42 : 31
          );
        } else if (seqTime < T_PRE_GIMBAL) {
          // 1.8s -> 3.8s: Fuel Filled · Cryo LOX & Swing-Arm Upper Inspection
          const p = (seqTime - T_PRE_FUEL) / (T_PRE_GIMBAL - T_PRE_FUEL);
          setShotInfo(
            1,
            'Pad A27 · Cryo tanking bay',
            'Fuel filled',
            'Liquid oxygen and hydrogen tanks filled — cryogenic venting.'
          );
          setCameraShot(
            -6.2 + p * 1.8 + smoothPtrX * 0.45,
            6.8 + p * 0.7 - smoothPtrY * 0.3,
            8.4 - p * 0.9,
            -0.4, 6.2, 0,
            isMobile ? 40 : 32
          );
        } else if (seqTime < T_PRE_DELUGE) {
          // 3.8s -> 5.8s: Engine Gimbal & Avionics Verification · Low Aft Bay Angle
          const p = (seqTime - T_PRE_GIMBAL) / (T_PRE_DELUGE - T_PRE_GIMBAL);
          setShotInfo(
            2,
            'Pad A27 · Aft engine bay',
            'Gimbal verified',
            'Engine gimbal and flight computers verified.'
          );
          setCameraShot(
            4.2 - p * 1.3 + smoothPtrX * 0.35,
            1.4 + p * 0.65 - smoothPtrY * 0.25,
            4.9 - p * 0.5,
            0, 1.8, 0,
            isMobile ? 48 : 38
          );
        } else if (seqTime < T_PRE_ROFI) {
          // 5.8s -> 8.4s: Water Deluge Activation · Umbilical & TSM Deck
          const p = (seqTime - T_PRE_DELUGE) / (T_PRE_ROFI - T_PRE_DELUGE);
          setShotInfo(
            3,
            'Pad A27 · Deluge & TSM deck',
            'Deluge active',
            'Water deluge suppression active — pad conditions nominal.'
          );
          setCameraShot(
            -11.8 + p * 1.8 + smoothPtrX * 0.5,
            2.4 + p * 0.8 - smoothPtrY * 0.25,
            (isMobile ? 14.0 : 11.4) - p * 1.0,
            -0.8, 3.8, 0,
            isMobile ? 44 : 35
          );
        } else if (seqTime < T_IGNITION) {
          // 8.4s -> 10.0s: Final Readiness & ROFI Igniter Spark · Trench Nozzle Pit
          const p = (seqTime - T_PRE_ROFI) / (T_IGNITION - T_PRE_ROFI);
          setShotInfo(
            4,
            'Pad A27 · ROFI igniter deck',
            'Ready for takeoff',
            'Conditions all satisfied — ready to take off!'
          );
          setCameraShot(
            -2.1 + p * 1.4 + smoothPtrX * 0.3,
            1.55 + p * 0.5 - smoothPtrY * 0.2,
            5.3 - p * 0.7,
            -0.2, 2.8, 0,
            isMobile ? 54 : 44
          );
        } else if (seqTime < T_TOWER_CAM) {
          // 10.0s -> 12.64s: Flame Trench Pit Looking Up — Cable Cut, Clamp Release & Ignition
          const p = (seqTime - T_IGNITION) / (T_TOWER_CAM - T_IGNITION);
          setShotInfo(
            5,
            'Pad A27 · Trench nozzle pit',
            'Ignition · Cable cut',
            'Umbilicals severed — flame trench deluge blast.'
          );
          overlay.classList.add('is-ignition');

          const s = isXrPresenting ? { x: 0, y: 0, z: 0, roll: 0 } : getAcousticShake(seqTime, 0.16 + p * 0.08);
          setCameraShot(
            2.7 + s.x + smoothPtrX * 0.3,
            0.78 + p * 0.45 + s.y,
            4.3 + p * 1.6 + s.z,
            -0.3, 3.4 + climb * 0.85, 0,
            isMobile ? 68 : 62,
            s.roll
          );
        } else if (seqTime < T_PAD_UP_CAM) {
          // 12.64s -> 15.28s: Tower Peak Look-Down Clearing Steelwork
          const p = (seqTime - T_TOWER_CAM) / (T_PAD_UP_CAM - T_TOWER_CAM);
          setShotInfo(
            6,
            'Pad A27 · Tower peak',
            'Tower clear',
            'Clearing launch tower — Mach plume active.'
          );
          overlay.classList.remove('is-ignition');
          overlay.classList.add('is-liftoff');

          const s = isXrPresenting ? { x: 0, y: 0, z: 0, roll: 0 } : getAcousticShake(seqTime, 0.13 * (1 - p * 0.25));
          setCameraShot(
            -3.4 + s.x,
            12.2 + p * 0.9 + s.y,
            -3.2 + p * 1.4 + s.z,
            0.4, Math.max(1.4, climb + 0.6), 0.3,
            isMobile ? 58 : 52,
            s.roll * 0.75
          );
        } else if (seqTime < T_ROCKET_CAM) {
          // 15.28s -> 18.16s: East Apron Low-Angle Up-Look Piercing Cloud Deck
          const p = (seqTime - T_PAD_UP_CAM) / (T_ROCKET_CAM - T_PAD_UP_CAM);
          setShotInfo(
            7,
            'Pad A27 · East apron up-look',
            'Pitchover · Clouds',
            'Riding the Mach column — piercing the cloud deck.'
          );

          const s = isXrPresenting ? { x: 0, y: 0, z: 0, roll: 0 } : getAcousticShake(seqTime, 0.095 * (1 - p * 0.35));
          setCameraShot(
            9.2 + s.x + smoothPtrX * 0.5,
            0.65 + s.y,
            -9.2 + s.z,
            -0.4, climb + 2.8, 0,
            isMobile ? 66 : 60,
            s.roll * 0.5
          );
        } else if (seqTime < T_TRACK_CAM) {
          // 18.16s -> 20.08s: Iconic Onboard Downward "Rocket-Cam"
          const p = (seqTime - T_ROCKET_CAM) / (T_TRACK_CAM - T_ROCKET_CAM);
          setShotInfo(
            8,
            'Vehicle A27 · Onboard rocket-cam',
            'Max-Q ascent',
            'Onboard rocket-cam looking back at the pad.'
          );

          const s = isXrPresenting ? { x: 0, y: 0, z: 0, roll: 0 } : getAcousticShake(seqTime, 0.068);
          setCameraShot(
            rocketGroup.position.x + 1.2 + s.x * 0.45,
            rocketGroup.position.y + 7.6 + s.y * 0.45,
            rocketGroup.position.z + 0.98 + s.z * 0.45,
            rocketGroup.position.x * 0.25, Math.max(0, climb - 20 - p * 30), 0,
            isMobile ? 78 : 74,
            s.roll * 0.5
          );
        } else {
          // 20.08s -> 22.0s: Long-Lens Coastal Track -> Deep Space
          const p = Math.min(1, (seqTime - T_TRACK_CAM) / (TOTAL_SEQ_DURATION - T_TRACK_CAM));
          setShotInfo(
            9,
            'Coastal track · Deep space',
            'Orbit insertion',
            'Entering the deep-space flight corridor.'
          );

          const s = isXrPresenting ? { x: 0, y: 0, z: 0, roll: 0 } : getAcousticShake(seqTime, 0.032 * (1 - p));
          setCameraShot(
            -18.0 + p * 5.5 + smoothPtrX * 1.0 + s.x,
            15.0 + climb * 0.48 + s.y,
            -26.0 + p * 3.5,
            0, climb + 3.2, 0,
            (isMobile ? 36 : 26) + p * 34,
            s.roll * 0.25
          );

          // Gently drift starfield as upper atmosphere clears into space
          starField.position.y = -Math.max(0, climb - 45) * 0.35;

          if (seqTime >= TOTAL_SEQ_DURATION - 0.15 && !finished) {
            finishLaunch(false);
          }
        }
      } else if (phase === 'exiting') {
        rocketGroup.position.y += dt * 42;
        spawnSmoke(6, 0.9, false);
      }

      updateParticles(dt, thrustActive);
      const vrActive = Boolean(window.__vrMode);
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 1);
      if (isXrPresenting) {
        renderer.setScissorTest(false);
        renderer.render(scene, camera);
      } else if (vrActive) {
        lastVrWasActive = true;
        const headX = typeof window.__vrHeadX === 'number' ? window.__vrHeadX : smoothPtrX;
        const headY = typeof window.__vrHeadY === 'number' ? window.__vrHeadY : smoothPtrY;
        vrYaw += ((-headX * 0.24) - vrYaw) * Math.min(1, dt * 8);
        vrPitch += ((-headY * 0.16) - vrPitch) * Math.min(1, dt * 8);
        camera.rotateY(vrYaw);
        camera.rotateX(vrPitch);

        const targetAspect = (w * 0.5) / h;
        if (Math.abs(camera.aspect - targetAspect) > 0.001) {
          camera.aspect = targetAspect;
          camera.updateProjectionMatrix();
        }
        camera.updateMatrixWorld();
        stereoCam.update(camera);

        const halfW = Math.floor(w * 0.5);
        renderer.setScissorTest(true);
        renderer.setScissor(0, 0, halfW, h);
        renderer.setViewport(0, 0, halfW, h);
        renderer.render(scene, stereoCam.cameraL);

        renderer.setScissor(halfW, 0, w - halfW, h);
        renderer.setViewport(halfW, 0, w - halfW, h);
        renderer.render(scene, stereoCam.cameraR);
      } else {
        if (lastVrWasActive) {
          lastVrWasActive = false;
          renderer.setScissorTest(false);
          renderer.setViewport(0, 0, w, h);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        }
        if (composer) {
          try {
            composer.render();
          } catch {
            composer = null;
            renderer.render(scene, camera);
          }
        } else {
          renderer.render(scene, camera);
        }
      }
      } catch (err) {
        console.error('Launch frame error:', err);
        if (renderer?.setAnimationLoop) renderer.setAnimationLoop(null);
        stopped = true;
        run2DFallbackLaunch();
      }
    }

    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      if (finished) return;
      stopped = true;
      if (renderer?.setAnimationLoop) renderer.setAnimationLoop(null);
      cancelAnimationFrame(rafId);
      run2DFallbackLaunch();
    });

    renderer.setAnimationLoop(animate);
  } catch (err) {
    console.warn('WebGL launch unavailable, switching to 2D canvas rocket launch:', err);
    run2DFallbackLaunch();
  }

  function run2DFallbackLaunch() {
    const ctx2d = canvas.getContext('2d');
    if (!ctx2d) {
      finishLaunch(true, false);
      return;
    }
    let w = 0, h = 0, dpr = 1;
    function fit2d() {
      w = Math.max(window.innerWidth || 0, canvas.clientWidth || 0, 320);
      h = Math.max(window.innerHeight || 0, canvas.clientHeight || 0, 480);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    fit2d();
    window.addEventListener('resize', fit2d);

    const stars2d = Array.from({ length: 90 }, () => ({
      x: Math.random(), y: Math.random() * 0.85, r: 0.6 + Math.random() * 1.4, a: 0.35 + Math.random() * 0.65
    }));
    const puffs = [];
    let t2d = 0, prev2d = performance.now(), cue2d = -1, big2d = '';

    // Show launch prompt right away in 2D mode
    if (missionOrbitLoaderWrap) missionOrbitLoaderWrap.hidden = true;
    if (missionPromptKicker) missionPromptKicker.hidden = false;
    if (missionPromptTitle) {
      missionPromptTitle.hidden = false;
      missionPromptTitle.textContent = 'Ready to start the mission?';
    }
    if (missionPromptSub) missionPromptSub.hidden = true;
    if (missionPromptActions) missionPromptActions.hidden = false;
    if (missionVrBtn) missionVrBtn.hidden = true;
    if (camLabelEl) camLabelEl.textContent = 'Pad A27 · Wide flood';

    missionYesBtn?.addEventListener('click', () => {
      if (finished || phase === 'sequence') return;
      phase = 'sequence';
      t2d = 0;
      if (missionPrompt) missionPrompt.hidden = true;
      if (launchBottomEl) launchBottomEl.hidden = false;
      if (broadcastEl) {
        broadcastEl.hidden = false;
        broadcastEl.classList.remove('is-fading');
      }
      overlay.classList.add('is-broadcasting');
      window.__missionAudio?.start?.({ silent: true, fromUserGesture: true });
      startPadStationAudio();
    }, { once: true });

    const dur2d = reducedMotion ? 8 : 16;
    const ign2d = reducedMotion ? 3 : 7;

    function tick2d(now) {
      if (finished || stopped) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - prev2d) / 1000));
      prev2d = now;

      const sky = ctx2d.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#03050b');
      sky.addColorStop(0.7, '#081326');
      sky.addColorStop(1, '#102542');
      ctx2d.fillStyle = sky;
      ctx2d.fillRect(0, 0, w, h);

      for (const s of stars2d) {
        ctx2d.fillStyle = `rgba(241,245,249,${s.a})`;
        ctx2d.fillRect(s.x * w, s.y * h, s.r, s.r);
      }

      const groundY = h * 0.82;
      ctx2d.fillStyle = '#070a12';
      ctx2d.fillRect(0, groundY, w, h - groundY);

      let lift = 0;
      if (phase === 'sequence') {
        t2d += dt;
        if (t2d < ign2d) {
          const rem = Math.max(1, Math.ceil(ign2d - t2d));
          const lbl = `T-minus ${rem}`;
          if (lbl !== big2d) {
            big2d = lbl;
            if (bigTimerEl) bigTimerEl.textContent = lbl;
            playCountdownTick(rem, false);
          }
          const idx = Math.min(STATION_CUES.length - 1, Math.floor((t2d / ign2d) * STATION_CUES.length));
          if (idx !== cue2d) {
            cue2d = idx;
            if (dialogueEl) dialogueEl.textContent = STATION_CUES[idx].text;
          }
        } else {
          if (big2d !== 'LIFTOFF') {
            big2d = 'LIFTOFF';
            if (bigTimerEl) bigTimerEl.textContent = 'Liftoff · T+0';
            if (dialogueEl) dialogueEl.textContent = 'We have liftoff! Vehicle has cleared Launch Pad A27.';
            triggerThrusterAudio(dur2d - ign2d);
          }
          const p = Math.min(1, (t2d - ign2d) / (dur2d - ign2d));
          lift = Math.pow(p, 2.2) * (h * 0.95);
          for (let k = 0; k < 3; k++) {
            puffs.push({
              x: w * 0.5 + (Math.random() - 0.5) * 26,
              y: groundY - lift + 6,
              vx: (Math.random() - 0.5) * 90,
              vy: 25 + Math.random() * 55,
              r: 10 + Math.random() * 14,
              life: 1,
            });
          }
          if (p >= 1) {
            finishLaunch(false, true);
            return;
          }
        }
      }

      // Draw pad tower
      const cx = w * 0.5;
      const rH = Math.min(150, h * 0.24);
      ctx2d.strokeStyle = '#334155';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(cx - 42, groundY - rH * 1.05, 18, rH * 1.05);

      // Update & draw smoke puffs
      for (let i = puffs.length - 1; i >= 0; i--) {
        const pf = puffs[i];
        pf.x += pf.vx * dt;
        pf.y = Math.min(groundY, pf.y + pf.vy * dt);
        pf.r += 26 * dt;
        pf.life -= dt * 0.9;
        if (pf.life <= 0) { puffs.splice(i, 1); continue; }
        ctx2d.fillStyle = `rgba(226,232,240,${pf.life * 0.35})`;
        ctx2d.beginPath();
        ctx2d.arc(pf.x, pf.y, pf.r, 0, Math.PI * 2);
        ctx2d.fill();
      }

      // Draw SLS rocket + exhaust
      const ry = groundY - lift;
      if (t2d >= ign2d && phase === 'sequence') {
        const grad = ctx2d.createLinearGradient(cx, ry, cx, ry + 75);
        grad.addColorStop(0, '#fffbeb');
        grad.addColorStop(0.4, '#fb923c');
        grad.addColorStop(1, 'rgba(239,68,68,0)');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - 12, ry);
        ctx2d.lineTo(cx + 12, ry);
        ctx2d.lineTo(cx, ry + 72 + Math.random() * 18);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#d96b27';
      ctx2d.fillRect(cx - 8, ry - rH * 0.65, 16, rH * 0.65);
      ctx2d.fillStyle = '#f8fafc';
      ctx2d.fillRect(cx - 15, ry - rH * 0.56, 6, rH * 0.56);
      ctx2d.fillRect(cx + 9, ry - rH * 0.56, 6, rH * 0.56);
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 8, ry - rH * 0.65);
      ctx2d.lineTo(cx + 8, ry - rH * 0.65);
      ctx2d.lineTo(cx, ry - rH);
      ctx2d.closePath();
      ctx2d.fill();

      rafId = requestAnimationFrame(tick2d);
    }
    rafId = requestAnimationFrame(tick2d);
  }
})();
