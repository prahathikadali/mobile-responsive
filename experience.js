/* ASTRAL Spatial Engine + MISSION AIRA A27 (Aditya RoboVerse 2K27) */

if (document.fonts) {
  document.fonts.load("700 64px 'Unbounded'").catch(() => { });
  document.fonts.load("700 64px 'Gear8'").catch(() => { });
  document.fonts.load("400 14px 'JetBrains Mono'").catch(() => { });
}

/* =========================================================
   MISSION AIRA A27 EVENT DATA & LIVE COUNTDOWN
   ========================================================= */
const EVENT_DATE = new Date('2027-02-26T07:30:00+05:30').getTime();

(() => {
  const countdownEl = document.getElementById('countdownReadout');
  if (!countdownEl) return;
  const pad = n => String(n).padStart(2, '0');
  function updateCountdown() {
    const diff = Math.max(0, EVENT_DATE - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff / 3600000) % 24);
    const m = Math.floor((diff / 60000) % 60);
    const s = Math.floor((diff / 1000) % 60);
    const next = `${pad(d)}D · ${pad(h)}H · ${pad(m)}M · ${pad(s)}S`;
    if (typeof countdownEl.__scrambleSetWord === 'function') {
      countdownEl.__scrambleSetWord(next);
    } else {
      countdownEl.textContent = next;
    }
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);
})();

const CATEGORIES = [
  {
    id: 'autonomous',
    no: '01',
    title: 'Comet Chase',
    subtitle: 'Autonomous Robotics',
    name: 'Comet Chase',
    fee: 800,
    cta: 'Register for Comet Chase',
    image: './assets/autonomous.png',
    rulebook: './assets/comet-chase-rulebook.pdf?v=2',
    prizes: [
      { place: '1st Place · Winner', amount: '₹1,00,000' },
      { place: '2nd Place · Runner-Up', amount: '₹50,000' },
    ],
    specs: [
      ['Dimensions', '30×30×30 cm'],
      ['Max Weight', '3 kg'],
      ['Power', '12V DC max'],
      ['Run Time', '3 min'],
    ],
    rules: [
      'Zero human intervention once the run begins.',
      'Navigation by onboard sensors or vision only.',
      'Mandatory wireless emergency kill-switch.',
      'Penalties for leaving the arena boundary.',
      'Technical inspection before the match.',
    ],
  },
  {
    id: 'robo_football',
    no: '02',
    title: 'Galactic Goal',
    subtitle: 'Robo Football',
    name: 'Galactic Goal',
    fee: 800,
    cta: 'Register for Galactic Goal',
    image: './assets/football.png',
    rulebook: './assets/galactic-goal-rulebook.pdf?v=2',
    tag: '1v1 · Knockout · Golden Goal',
    prizes: [
      { place: '1st Place · Winner', amount: '₹1,00,000' },
      { place: '2nd Place · Runner-Up', amount: '₹50,000' },
    ],
    specs: [
      ['Dimensions', '25×25×25 cm'],
      ['Max Weight', '2.5 kg'],
      ['Arena', '1v1'],
      ['Match', '2 halves × 3 min'],
    ],
    rules: [
      'Wireless manual or semi-autonomous control.',
      'No trapping the ball for more than 3 seconds.',
      'No destructive weapons or sharp edges.',
      '2 bots per team in a 1v1 knockout.',
      'Standard referee foul and golden-goal rules.',
    ],
  },
];

const FAQS = [
  {
    q: 'Who is eligible to participate in MISSION AIRA A27?',
    a: 'Any undergraduate or diploma student currently enrolled in a recognized college or university across India can participate. Inter-college teams are permitted as long as every member carries a valid college ID card on event day.',
  },
  {
    q: 'How many members can be on a single team?',
    a: 'Each squad can have up to 4 members (1 Team Lead + up to 3 teammates). You can register with 3 members (1 Lead + 2 Members), and a solo builder is welcome in Comet Chase (Autonomous Robotics).',
  },
  {
    q: 'Can the same team participate in both Comet Chase and Galactic Goal?',
    a: 'Yes, provided you submit a separate registration and entry fee for each category and ensure your match schedules do not overlap during arena inspection.',
  },
  {
    q: 'How and when are the ₹1,00,000 and ₹50,000 cash prizes awarded?',
    a: 'Each category has its own independent prize pool of ₹1,00,000 for 1st Place and ₹50,000 for 2nd Place (₹3,00,000 total). Official participation certificates are provided to all participants, and prizes, trophies, and winner certificates are awarded during the closing ceremony on February 26, 2027.',
  },
  {
    q: 'What should we bring to the venue on February 26, 2027?',
    a: 'Bring your assembled robot, spare batteries and chargers, repair tools, laptop/controllers, valid college ID cards for all registered members, and your official registration pass (soft copy or hard copy accepted) for check-in between 07:30 AM and 10:00 AM.',
  },
  {
    q: 'Will power outlets and practice arenas be available at Aditya Degree College, Kakinada?',
    a: 'Yes. Practice runs on the arena tracks/goals are open from 07:30 AM to 08:30 AM on a first-come, first-served basis before matches begin.',
  },
];

const CONTACT_DIRECTORY = [
  {
    group: 'Event Coordinators',
    entries: [
      { name: 'P. Dharma Teja', phone: '78422 49449' },
      { name: 'J.N.Vaishnavi Rao', phone: '9494562154' },
    ],
  },
  {
    group: 'Technical Support Team',
    entries: [
      { name: 'N.L.Jasmine', phone: '9014966855' },
      { name: 'K.S.Prahathi', phone: '9493365577' },
    ],
  },
  {
    group: 'Event Coordinators (Faculty)',
    entries: [
      { name: 'K. Akhila', phone: '7013078147' },
      { name: 'G. Veera Sai', phone: '7794925663' },
    ],
  }
];

// Tech Team 3D Showcase Roster (/assets/tech team/)
const TEAM_MEMBERS = [
  { photo: './assets/tech%20team/veera.jpg.jpeg', heading: 'Tech Head', name: 'G Veerasai Naidu', role: 'Trainer in Artificial Intelligence & Robotics', group: '', tag: '' },
  { photo: './assets/tech%20team/N%20Likitha%20Jasmine.jpeg', heading: 'Tech Team', name: 'N Likhitha Jasmine', role: '', group: '', tag: '' },
  { photo: './assets/tech%20team/D%20Srikari.jpeg', heading: 'Tech Team', name: 'D Srikari', role: '', group: '', tag: '', pos: [0.17, -0.03] },
  { photo: './assets/tech%20team/K%20Prahathi.jpeg', heading: 'Tech Team', name: 'K Prahathi', role: '', group: '', tag: '' },
  { photo: './assets/tech%20team/Y%20Dinakar%20Naidu.jpg', heading: 'Tech Team', name: 'Y Dinakar Naidu', role: '', group: '', tag: '' }
];

/* =========================================================
   ASTRAL 3D SPACE-FLIGHT ENGINE & PROCEDURAL TEXTURES
   ========================================================= */
(() => {
  'use strict';

  const canvas = document.getElementById('space');
  const ctx = canvas.getContext('2d', { alpha: false }) || canvas.getContext('2d');
  if (!ctx) return;

  let mobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || '') ||
    matchMedia('(max-width:768px)').matches ||
    (matchMedia('(pointer:coarse)').matches && innerWidth <= 1040);
  let isPortrait = innerWidth < innerHeight && innerWidth <= 1040;
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const TAU = Math.PI * 2;
  const STORY_TRAVEL_SCALE = 4;
  const REST_U = 0.353;
  const openingStoryPhase = Math.round(692 * STORY_TRAVEL_SCALE * REST_U);
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const wrap = (n, d) => ((n % d) + d) % d;
  const smooth = (a, b, x) => {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };

  let seed = 714;
  function rnd() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function normal() {
    return Math.sqrt(-2 * Math.log(Math.max(rnd(), 1e-7))) * Math.cos(TAU * rnd());
  }
  function seeded(id, salt, fn) {
    const saved = seed;
    seed = (Math.imul(id | 0, 0x9e3779b1) ^ salt) >>> 0;
    try { return fn(); } finally { seed = saved; }
  }

  // Per-section procedural nebula pigment sprites (01..06)
  const sectionNebulaPalettes = [
    ['rgba(8,145,178,', 'rgba(29,78,216,'],     // 01: Deep Cyan & Sapphire Blue
    ['rgba(13,148,136,', 'rgba(6,182,212,'],    // 02: Teal & Emerald-Cyan
    ['rgba(124,58,237,', 'rgba(79,70,229,'],    // 03: Violet & Electric Indigo
    ['rgba(217,119,6,', 'rgba(245,158,11,'],    // 04: Warm Amber & Solar Gold
    ['rgba(190,18,60,', 'rgba(162,28,175,'],    // 05: Crimson & Rose-Violet
    ['rgba(56,189,248,', 'rgba(34,211,238,'],   // 06: Ice Blue & Electric Cyan
  ];
  const cloudsPerSection = 4;
  const sectionClouds = sectionNebulaPalettes.map((cols, secIdx) =>
    Array.from({ length: cloudsPerSection }, (_, varIdx) => {
      const c = document.createElement('canvas');
      c.width = c.height = 256;
      const x = c.getContext('2d');
      seeded(secIdx * 17 + varIdx + 11, 0x4b1d, () => {
        for (let i = 0; i < 6; i++) {
          const px = 64 + rnd() * 128;
          const py = 64 + rnd() * 128;
          const r = 55 + rnd() * 75;
          const g = x.createRadialGradient(px, py, 0, px, py, r);
          const col = cols[i % 2];
          g.addColorStop(0, col + '0.22)');
          g.addColorStop(0.45, col + '0.09)');
          g.addColorStop(1, col + '0)');
          x.fillStyle = g;
          x.fillRect(0, 0, 256, 256);
        }
      });
      return c;
    })
  );
  const nebulaWeights = [1, 0, 0, 0, 0, 0];

  // 6 distinct procedural planets (1 world per section 01-06)
  const planetColors = [
    { name: 'Terra Alpha', base: [42, 108, 175], mid: [72, 165, 224], high: [215, 232, 248], air: [88, 198, 255] },
    { name: 'Emerald Ion', base: [14, 98, 92], mid: [36, 172, 162], high: [165, 244, 238], air: [72, 226, 206] },
    { name: 'Indigo Expanse', base: [58, 34, 132], mid: [116, 76, 214], high: [198, 178, 255], air: [158, 124, 255] },
    { name: 'Auric Sphere', base: [148, 86, 24], mid: [216, 148, 52], high: [252, 224, 152], air: [248, 196, 102] },
    { name: 'Crimson Forge', base: [128, 24, 58], mid: [194, 56, 104], high: [244, 152, 198], air: [238, 108, 168] },
    { name: 'Cryo Cyan', base: [26, 84, 158], mid: [64, 168, 235], high: [204, 244, 255], air: [118, 224, 255] },
  ];

  function hash2(ix, iy, s) {
    const n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(s, 1442695041);
    const t = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((t ^ (t >>> 16)) >>> 0) / 4294967296;
  }
  function valNoise(x, y, s) {
    const ix = Math.floor(x), iy = Math.floor(y);
    const fx = x - ix, fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
    const a = hash2(ix, iy, s), b = hash2(ix + 1, iy, s);
    const c = hash2(ix, iy + 1, s), d = hash2(ix + 1, iy + 1, s);
    return (a * (1 - ux) + b * ux) * (1 - uy) + (c * (1 - ux) + d * ux) * uy;
  }
  function fbm(x, y, s) {
    return valNoise(x, y, s) * 0.55 + valNoise(x * 2.1, y * 2.1, s + 7) * 0.30 + valNoise(x * 4.4, y * 4.4, s + 19) * 0.15;
  }

  const planetMaps = planetColors.map((pc, idx) => {
    const w = 256, h = 128;
    const data = new Uint8ClampedArray(w * h * 4);
    const banded = idx === 1 || idx === 2 || idx === 5;
    for (let y = 0; y < h; y++) {
      const v = y / h;
      const lat = Math.sin(v * Math.PI);
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const ang = u * TAU;
        const nx = Math.cos(ang) * 2.2 * lat + 4;
        const nz = Math.sin(ang) * 2.2 * lat + 4;
        const ny = v * 4.4;
        let n = banded
          ? fbm(nx * 0.6, ny * 2.4, idx * 31 + 3) * 0.6 + Math.sin(v * 26 + valNoise(nx, ny, idx) * 3) * 0.18 + 0.22
          : fbm(nx + ny * 0.2, nz + ny * 0.8, idx * 31 + 5);
        n = clamp(n, 0, 1);
        const k = (y * w + x) * 4;
        for (let ch = 0; ch < 3; ch++) {
          const lo = pc.base[ch], md = pc.mid[ch], hi = pc.high[ch];
          data[k + ch] = n < 0.5 ? lo + (md - lo) * (n * 2) : md + (hi - md) * ((n - 0.5) * 2);
        }
        data[k + 3] = 255;
      }
    }
    return { data, w, h };
  });

  let atmosphereMap = (() => {
    const w = 256, h = 128;
    const data = new Uint8ClampedArray(w * h * 4);
    for (let y = 0; y < h; y++) {
      const v = y / h;
      const lat = Math.sin(v * Math.PI);
      for (let x = 0; x < w; x++) {
        const ang = (x / w) * TAU;
        const n = fbm(Math.cos(ang) * 2.6 * lat + 8, Math.sin(ang) * 2.6 * lat + v * 5, 991);
        const c = clamp((n - 0.42) * 2.4, 0, 1) * 255;
        const k = (y * w + x) * 4;
        data[k] = data[k + 1] = data[k + 2] = c;
        data[k + 3] = 255;
      }
    }
    return { data, w, h };
  })();

  const palette = ['#d9e8ff', '#8cbbff', '#8bd7e4', '#b5a1e9', '#e2a6cf', '#efc4a1', '#fff0d8'];
  let W, H, D, F, bgGradient, edgeGradient;
  let canRepositionObjects = false;
  let touch = null;

  function resize() {
    const nextW = Math.max(1, canvas.clientWidth || innerWidth);
    const nextH = Math.max(1, canvas.clientHeight || innerHeight);
    if (touch !== null && W && Math.abs(nextW - W) < 4) return;
    W = nextW;
    H = nextH;
    mobile = W <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || '') ||
      (matchMedia('(pointer:coarse)').matches && W <= 1040);
    isPortrait = W < H && W <= 1040;
    D = Math.min(devicePixelRatio || 1, mobile ? 1.25 : 1.65, Math.sqrt((mobile ? 550000 : 4000000) / (W * H)));
    F = isPortrait ? Math.min(H * 0.84, W * 1.45) : (W <= 1040 ? H * 0.86 : H * 0.91);
    const cw = Math.max(1, Math.round(W * D));
    const ch = Math.max(1, Math.round(H * D));
    if (canvas.width !== cw) canvas.width = cw;
    if (canvas.height !== ch) canvas.height = ch;
    ctx.setTransform(D, 0, 0, D, 0, 0);
    if (canRepositionObjects) {
      if (mobile) {
        if (storyTimeline.length) syncWorld(travel);
      } else {
        for (const o of objects) {
          if (o.isMobileOrbital) continue;
          const defaultPos = planetPositionBySection[wrap(o.id, planetPositionBySection.length)];
          const [rawX, rawY] = (techTeamMode && TEAM_MEMBERS[o.id]?.pos) ? TEAM_MEMBERS[o.id].pos : defaultPos;
          const laneX = isPortrait ? 0 : rawX;
          const laneY = isPortrait ? (techTeamMode ? 0 : 0.06) : rawY;
          o.worldX = laneX * W * planetHorizon / F;
          o.worldY = laneY * H * planetHorizon / F;
          o.r = isPortrait ? (techTeamMode ? 240 : 215) : (techTeamMode ? 310 : 150);
        }
      }
    }

    bgGradient = ctx.createLinearGradient(0, 0, W, H);
    bgGradient.addColorStop(0, '#070910');
    bgGradient.addColorStop(0.55, '#05060B');
    bgGradient.addColorStop(1, '#070910');

    edgeGradient = ctx.createRadialGradient(W * 0.5, H * 0.47, H * 0.12, W * 0.5, H * 0.47, Math.hypot(W, H) * 0.58);
    edgeGradient.addColorStop(0, '#02040a18');
    edgeGradient.addColorStop(0.55, '#02040a00');
    edgeGradient.addColorStop(1, '#02040a75');
  }
  resize();
  addEventListener('resize', resize);
  if (window.visualViewport) visualViewport.addEventListener('resize', resize);
  addEventListener('pageshow', resize);

  const depth = 2800, cellSize = 700, planetHorizon = 2800;
  const planetFadeDistance = 600;
  let stars = [], gas = [], objects = [];
  const cells = new Map(), planetCells = new Map();
  let lastCell = null, lastPlanetCell = null, lastPlanetCycle = null;

  function makeCell(id) {
    return seeded(id, 714, () => {
      const stars = [], gas = [], z0 = id * cellSize;
      function star(x, y, z, bright, col) {
        stars.push({ x, y, z, r: 0.35 + Math.pow(bright, 7) * 2.5, a: 0.28 + bright * 0.66, col, phase: rnd() * TAU, dx: 0, dy: 0 });
      }
      for (let i = 0; i < (mobile ? 480 : 4250); i++) {
        const z = z0 + rnd() * cellSize;
        star(normal() * 470 + 48 * Math.sin(z * 0.0017), normal() * 300, z, rnd(), Math.floor(rnd() * palette.length));
      }
      for (let i = 0; i < (mobile ? 180 : 1625); i++) {
        const z = z0 + rnd() * cellSize, side = rnd() < 0.5 ? -1 : 1;
        star(
          side * (220 + 65 * Math.sin(z * 0.0021 + side)) + Math.sin(z * 0.006) * 82 + normal() * 125,
          Math.sin(z * 0.004 + side) * 110 + normal() * 115,
          z, 0.20 + rnd() * 0.72, side > 0 ? 3 + Math.floor(rnd() * 3) : 1 + Math.floor(rnd() * 3)
        );
      }
      for (let i = 0; i < (mobile ? 80 : 550); i++) {
        const z = z0 + rnd() * cellSize;
        star(normal() * 155, normal() * 135, z, 0.22 + rnd() * 0.68, Math.floor(rnd() * palette.length));
      }
      for (let i = 0; i < (mobile ? 6 : 16); i++) {
        const z = z0 + rnd() * cellSize, side = i % 2 ? 1 : -1;
        gas.push({
          x: side * (200 + normal() * 90) + Math.sin(z * 0.004) * 72,
          y: Math.sin(z * 0.0026 + side) * 100 + normal() * 100,
          z, r: 240 + rnd() * 250, rot: (rnd() - 0.5) * 2.4,
          tex: Math.floor(rnd() * cloudsPerSection), a: 0.032 + rnd() * 0.034, phase: rnd() * TAU
        });
      }
      return { stars, gas };
    });
  }

  const planetColorBySection = [0, 1, 2, 3, 4, 5];
  const planetPositionBySection = [
    [0.24, 0.02],   // 01: Right (text Left)
    [-0.24, -0.08], // 02: Left  (text Low-Right)
    [0.24, 0.08],   // 03: Right (text High-Left)
    [-0.24, 0.0],   // 04: Left  (text Right)
    [0.24, -0.10],  // 05: Right (text Center)
    [-0.24, 0.02],  // 06: Left  (text Right)
  ];
  let currentPlanetSection = 0, currentPlanetCycle = 0;
  let techTeamMode = false;
  let teamZAnim = { slot: 0, zPos: 0, scale: 1, alpha: 1, blur: 0 };
  canRepositionObjects = true;
  const teamPortraits = TEAM_MEMBERS.map((m, idx) => {
    const entry = { img: null, ready: false, accent: null };
    if (m.photo) {
      const im = new Image();
      im.addEventListener('load', () => {
        entry.img = im;
        entry.ready = true;
        try {
          const sc = document.createElement('canvas');
          sc.width = 96; sc.height = 96;
          const sx = sc.getContext('2d', { willReadFrequently: true });
          if (sx) {
            sx.drawImage(im, 0, 0, 96, 96);
            entry.accent = extractPlanetAccent({ data: sx.getImageData(0, 0, 96, 96).data, w: 96, h: 96 }, [56, 189, 248]);
          }
        } catch {
          // Safe fallback
        }
      });
      im.src = m.photo;
    }
    return entry;
  });

  const mobileOrbitalCells = new Map();

  function makeLaptopPlanet(id, cycle) {
    const slot = wrap(id, chapters.length);
    const section = storyTimeline[slot];
    const sectionCenterTravel = cycle * storyCycle + section.start + section.holdSpan / 2;
    const worldZ = sectionCenterTravel + planetHorizon - section.holdSpan / 2;
    const defaultPos = planetPositionBySection[wrap(slot, planetPositionBySection.length)];
    const [rawX, rawY] = (techTeamMode && TEAM_MEMBERS[slot]?.pos) ? TEAM_MEMBERS[slot].pos : defaultPos;
    const laneX = isPortrait ? 0 : rawX;
    const laneY = isPortrait ? (techTeamMode ? 0 : 0.06) : rawY;
    const cIdx = wrap(slot, planetColorBySection.length);
    return seeded(slot + 1, 0x89af3, () => {
      return {
        id: slot,
        worldX: laneX * W * planetHorizon / F,
        worldY: laneY * H * planetHorizon / F,
        worldZ,
        r: isPortrait ? (techTeamMode ? 240 : 215) : (techTeamMode ? 310 : 150),
        color: planetColorBySection[cIdx],
        spin: (slot % 2 === 0 ? 1 : -1) * (0.14 + rnd() * 0.08),
        phase: rnd() * TAU,
        ringed: slot === 2 || slot === 4,
        ringTilt: slot === 2 ? -0.32 : 0.28
      };
    });
  }

  function makeMobilePlanet(id) {
    const slot = wrap(id, chapters.length);
    const cIdx = wrap(slot, planetColorBySection.length);
    return seeded(slot + 1, 0x89af3, () => {
      const ph = rnd() * TAU;
      return {
        id: slot,
        isMobileOrbital: true,
        color: planetColorBySection[cIdx],
        spin: (slot % 2 === 0 ? 1 : -1) * (0.14 + rnd() * 0.08),
        phase: ph,
        spinAngle: ph,
        cloudAngle: ph + 0.17 * TAU,
        ringed: slot === 2 || slot === 4,
        ringTilt: slot === 2 ? -0.32 : 0.28,
        worldX: 0,
        worldY: 0,
        worldZ: 1800,
        r: 195,
        opacity: 0,
      };
    });
  }

  function syncWorld(travelPos) {
    const k = Math.floor(travelPos / cellSize);
    if (k !== lastCell) {
      lastCell = k;
      const lo = k - 1, hi = k + Math.ceil(depth / cellSize) + 1;
      for (const id of cells.keys()) if (id < lo || id > hi) cells.delete(id);
      for (let id = lo; id <= hi; id++) if (!cells.has(id)) cells.set(id, makeCell(id));
      stars = []; gas = [];
      for (let id = lo; id <= hi; id++) {
        const c = cells.get(id);
        stars.push(...c.stars);
        gas.push(...c.gas);
      }
    }

    if (!mobile) {
      const p = currentPlanetSection;
      const cycle = currentPlanetCycle;
      const activeKey = `${cycle}:${p}`;
      if (p !== lastPlanetCell || cycle !== lastPlanetCycle || (objects[0] && objects[0].isMobileOrbital)) {
        lastPlanetCell = p;
        lastPlanetCycle = cycle;
        if (objects[0] && objects[0].isMobileOrbital) planetCells.clear();
        if (!planetCells.has(activeKey)) {
          planetCells.set(activeKey, makeLaptopPlanet(p, cycle));
        }
        if (planetCells.size > 2) {
          for (const key of planetCells.keys()) {
            if (key !== activeKey) {
              const oldObj = planetCells.get(key);
              const oldDz = oldObj.worldZ - travelPos;
              if (oldDz <= 15 || oldDz > planetHorizon + 300) planetCells.delete(key);
            }
          }
        }
        objects = Array.from(planetCells.values());
      }
      let pruned = false;
      for (const [key, o] of planetCells.entries()) {
        const dz = o.worldZ - travelPos;
        if (key !== activeKey && (dz <= 15 || dz > planetHorizon + 300)) {
          planetCells.delete(key);
          pruned = true;
          continue;
        }
        o.opacity = smooth(planetHorizon, planetHorizon - planetFadeDistance, dz) * smooth(15, 220, dz);
      }
      if (pruned) objects = Array.from(planetCells.values());
      return;
    }

    if (!storyTimeline.length || !storyCycle) return;
    if (mobileOrbitalCells.size !== chapters.length || !objects.length || !objects[0]?.isMobileOrbital) {
      for (let i = 0; i < chapters.length; i++) {
        if (!mobileOrbitalCells.has(i)) mobileOrbitalCells.set(i, makeMobilePlanet(i));
      }
      objects = Array.from({ length: chapters.length }, (_, i) => mobileOrbitalCells.get(i));
    }

    const localTravel = wrap(travelPos, storyCycle);
    const restZ = 1850;
    const baseR = isPortrait
      ? clamp(Math.min(W, H) * 0.42, 126, 180)
      : clamp(Math.min(W, H) * 0.34, 116, 168);

    for (let slot = 0; slot < storyTimeline.length; slot++) {
      const o = mobileOrbitalCells.get(slot);
      if (!o) continue;
      const entry = storyTimeline[slot];
      const restCenter = entry.start + entry.span * REST_U;
      let d = localTravel - restCenter;
      if (d > storyCycle * 0.5) d -= storyCycle;
      if (d < -storyCycle * 0.5) d += storyCycle;

      const dz = restZ - d * 0.58;
      if (dz < 900 || dz > 2760) {
        o.opacity = 0;
        continue;
      }

      const opacity = smooth(2720, 2120, dz) * smooth(920, 1440, dz);
      const [rawX, rawY] = planetPositionBySection[wrap(slot, planetPositionBySection.length)];
      const laneX = isPortrait ? 0 : rawX * 0.72;
      const laneY = isPortrait ? ((slot === 4 || slot === 5) ? 0.22 : (slot === 1 || slot === 2) ? 0.20 : 0.13) : rawY * 0.90;

      o.worldX = laneX * W * restZ / F;
      o.worldY = laneY * H * restZ / F;
      o.worldZ = travelPos + dz;
      o.r = baseR;
      o.opacity = opacity;
    }
  }

  let meteor = null, nextMeteor = 1.6;
  function newMeteor() {
    const side = rnd() < 0.5 ? -1 : 1;
    const x = side === 1 ? (-0.08 + rnd() * 0.48) : (1.08 - rnd() * 0.48);
    const y = 0.05 + rnd() * 0.5;
    return { born: time, x, y, vx: side * (0.64 + rnd() * 0.23), vy: 0.17 + rnd() * 0.24, life: 1.05 + rnd() * 0.45, col: [0, 2, 4, 6][Math.floor(rnd() * 4)] };
  }

  // Modal / prelaunch lock check so wheel/touch inside HUD drawers or prelaunch never drives space flight
  function isPrelaunchActive() {
    return document.documentElement.classList.contains('prelaunch-active');
  }
  function isModalOpen() {
    return isPrelaunchActive() || Array.from(document.querySelectorAll('.hud-backdrop')).some(
      el => !el.hidden && getComputedStyle(el).display !== 'none'
    );
  }

  let target = openingStoryPhase, travel = openingStoryPhase, storyTarget = openingStoryPhase, storyTravel = openingStoryPhase;
  let hover = 0, hoverTarget = 0, active = 0, activeTarget = 0;
  let mouseX = W / 2, mouseY = H / 2, mx = 0, my = 0, tx = 0, ty = 0;
  let lastInput = performance.now(), last = lastInput, time = 0, velocity = 0;
  let lastChapterEnteredAt = 0;
  const rewindState = {
    active: false,
    startTime: 0,
    durationMs: 2100,
    fromTravel: 0,
    toTravel: 0,
    fromStory: 0,
    toStory: 0,
  };

  function move(delta) {
    if (isModalOpen() || rewindState.active) return;
    if (delta > 0 && typeof storyCycle === 'number' && typeof storyTimeline !== 'undefined') {
      const lastIdx = chapters.length - 1;
      const currentSlot = getSlotForPos(storyTravel);
      if (currentSlot === lastIdx) {
        const lastEntry = storyTimeline[lastIdx];
        const local = wrap(storyTarget, storyCycle);
        const pastLastTitle = (local + delta * STORY_TRAVEL_SCALE) >= (lastEntry.end - 120);
        if (pastLastTitle) {
          startRewindToStart();
          return;
        }
      }
    }
    const nextTarget = Math.max(openingStoryPhase, target + delta * STORY_TRAVEL_SCALE);
    const appliedDelta = nextTarget - target;
    target = nextTarget;
    storyTarget = Math.max(openingStoryPhase, storyTarget + appliedDelta);
    lastInput = performance.now();
  }
  function pointer(x, y) {
    mouseX = x; mouseY = y;
    tx = (x / W - 0.5) * 2;
    ty = (y / H - 0.5) * 2;
    activeTarget = 1;
  }

  addEventListener('pointermove', e => {
    if (e.pointerType !== 'touch' && touch === null) pointer(e.clientX, e.clientY);
  });
  document.documentElement.addEventListener('pointerleave', () => { activeTarget = 0; tx = ty = 0; });
  addEventListener('blur', () => { activeTarget = 0; hoverTarget = 0; touchFinish(); });
  addEventListener('wheel', e => {
    if (isModalOpen()) return;
    e.preventDefault();
    move(e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? H : 1) * 0.48);
  }, { passive: false });

  let touchMomentum = 0;
  function beginFinger(x, y) {
    touchMomentum = 0;
    touch = { x, y, startX: x, startY: y, axis: null, lastTime: performance.now(), vy: 0 };
    mouseX = x; mouseY = y;
    activeTarget = 0.65;
    lastInput = performance.now();
  }
  function moveFinger(x, y) {
    if (touch === null || isModalOpen()) return;
    mouseX = x; mouseY = y;
    const now = performance.now();
    const dtMs = Math.max(4, now - touch.lastTime);
    lastInput = now;
    const dx = x - touch.startX, dy = y - touch.startY;
    if (!touch.axis && Math.max(Math.abs(dx), Math.abs(dy)) >= 6) {
      touch.axis = Math.abs(dy) > Math.abs(dx) ? 'y' : 'x';
      if (touch.axis === 'y') {
        const step = (touch.startY - y) * 1.45;
        move(step);
        touch.vy = (step / dtMs) * 16.67;
      }
    } else if (touch.axis === 'y') {
      const step = (touch.y - y) * 1.45;
      move(step);
      touch.vy = touch.vy * 0.55 + (step / dtMs) * 16.67 * 0.45;
    }
    touch.x = x; touch.y = y; touch.lastTime = now;
  }
  function touchFinish() {
    if (touch && touch.axis === 'y' && Math.abs(touch.vy) > 0.45) {
      touchMomentum = clamp(touch.vy, -26, 26);
    }
    touch = null; activeTarget = 0; lastInput = performance.now();
  }

  if (window.PointerEvent) {
    let finger = null;
    const shouldIgnoreTouchTarget = (t) => !t || typeof t.closest !== 'function' ||
      Boolean(t.closest('button, a, input, select, textarea, label, .hud-backdrop, .chapter-rail'));

    window.addEventListener('pointerdown', e => {
      if (isModalOpen() || e.pointerType === 'mouse' || (finger !== null && touch !== null)) return;
      if (shouldIgnoreTouchTarget(e.target)) return;
      finger = e.pointerId;
      beginFinger(e.clientX, e.clientY);
    }, { passive: true });
    window.addEventListener('pointermove', e => { if (finger === e.pointerId) moveFinger(e.clientX, e.clientY); }, { passive: true });
    const end = e => { if (finger === e.pointerId) { finger = null; touchFinish(); } };
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  }

  addEventListener('keydown', e => {
    if (isModalOpen()) return;
    if (['ArrowDown', 'PageDown', 'ArrowUp', 'PageUp', ' '].includes(e.key) &&
      !['BUTTON', 'A', 'INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      move(['ArrowUp', 'PageUp'].includes(e.key) ? -160 : 160);
    }
  });

  let camX = 0, camY = 0, yaw = 0, pitch = 0;
  function project(x, y, z, far = depth, eyeCamShift = 0, eyeCenterX = W * 0.5) {
    let dx = x - (camX + eyeCamShift), dy = y - camY, dz = z - travel;
    if (mobile && W < H) dx *= 0.62;
    const X = dx - yaw * dz, Y = dy - pitch * dz, Z = dz + yaw * dx + pitch * dy;
    if (Z < 5 || dz < 5 || dz > far) return null;
    const scale = F / Z;
    return [eyeCenterX + X * scale, H * 0.5 + Y * scale, scale, Z, dz];
  }
  function visible(p, r, minX = 0, maxX = W) {
    return p && p[0] > minX - r && p[0] < maxX + r && p[1] > -r && p[1] < H + r;
  }

  function drawSprite(im, p, r, rot, a) {
    if (!visible(p, r * 1.4)) return;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(p[0], p[1]);
    ctx.rotate(rot);
    ctx.drawImage(im, -r, -r, r * 2, r * 2);
    ctx.restore();
  }

  const halos = palette.map(col => {
    const c = document.createElement('canvas');
    c.width = c.height = 40;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(20, 20, 0, 20, 20, 20);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.13, col);
    g.addColorStop(0.30, col + '50');
    g.addColorStop(1, col + '00');
    x.fillStyle = g;
    x.fillRect(0, 0, 40, 40);
    return c;
  });

  const sparkles = palette.map(col => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, '#fff');
    g.addColorStop(0.09, col);
    g.addColorStop(0.32, col + '30');
    g.addColorStop(1, col + '00');
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 64);
    for (let axis = 0; axis < 2; axis++) {
      x.save();
      x.translate(32, 32);
      x.rotate(axis * Math.PI / 2);
      const beam = x.createLinearGradient(-29, 0, 29, 0);
      beam.addColorStop(0, col + '00');
      beam.addColorStop(0.5, '#ffffff');
      beam.addColorStop(1, col + '00');
      x.fillStyle = beam;
      x.beginPath();
      x.moveTo(-29, 0); x.lineTo(0, -1.5); x.lineTo(29, 0); x.lineTo(0, 1.5);
      x.closePath();
      x.fill();
      x.restore();
    }
    return c;
  });

  const planetBuffers = new Map(), sphereGeometry = new Map();
  function loadSphereTexture(src, onReady) {
    const img = new Image();
    img.addEventListener('load', () => {
      const textureCanvas = document.createElement('canvas');
      textureCanvas.width = 512;
      textureCanvas.height = 256;
      const textureContext = textureCanvas.getContext('2d', { willReadFrequently: true });
      if (!textureContext) return;
      textureContext.drawImage(img, 0, 0, textureCanvas.width, textureCanvas.height);
      onReady({
        data: textureContext.getImageData(0, 0, textureCanvas.width, textureCanvas.height).data,
        w: textureCanvas.width,
        h: textureCanvas.height,
      });
      planetBuffers.clear();
    });
    img.addEventListener('error', () => console.error(`Unable to load ${src}.`));
    img.src = src;
  }

  const planetAccents = planetColors.map(pc => `rgb(${pc.air[0]}, ${pc.air[1]}, ${pc.air[2]})`);
  function extractPlanetAccent(mapData, fallbackRgb) {
    const d = mapData.data;
    let rSum = 0, gSum = 0, bSum = 0, wSum = 0;
    for (let i = 0; i < d.length; i += 16) {
      const r = d[i], g = d[i + 1], b = d[i + 2];
      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      if (max < 48) continue;
      const sat = (max - min) / max;
      if (sat < 0.16) continue;
      const w = sat * sat * (0.4 + 0.6 * (max / 255));
      rSum += r * w; gSum += g * w; bSum += b * w; wSum += w;
    }
    let r = wSum > 0 ? rSum / wSum : fallbackRgb[0];
    let g = wSum > 0 ? gSum / wSum : fallbackRgb[1];
    let b = wSum > 0 ? bSum / wSum : fallbackRgb[2];
    const peak = Math.max(r, g, b, 1);
    const boost = Math.max(1, 232 / peak);
    r = Math.round(clamp(r * boost * 0.78 + 42, 75, 255));
    g = Math.round(clamp(g * boost * 0.78 + 42, 75, 255));
    b = Math.round(clamp(b * boost * 0.78 + 42, 75, 255));
    return `rgb(${r}, ${g}, ${b})`;
  }
  function syncPlanetAccent(slotIdx) {
    const s = wrap(slotIdx, chapters.length);
    const customAccent = techTeamMode ? teamPortraits[s]?.accent : null;
    const col = customAccent || planetAccents[wrap(s, planetAccents.length)];
    document.documentElement.style.setProperty('--planet-accent', col);
  }

  [
    './assets/8k_earth_dayma.jpg',
    './assets/planets/planet-2.webp',
    './assets/planets/planet-3.webp',
    './assets/planets/planet-4.webp',
    './assets/planets/planet-5.webp',
    './assets/planets/planet-6.webp',
  ].forEach((src, idx) => {
    loadSphereTexture(src, mapData => {
      planetMaps[idx] = mapData;
      planetAccents[idx] = extractPlanetAccent(mapData, planetColors[idx].air);
      if (wrap(currentPlanetSection, planetAccents.length) === idx) {
        syncPlanetAccent(idx);
      }
    });
  });
  loadSphereTexture('./assets/planets/clouds.jpg', mapData => { atmosphereMap = mapData; });

  function sphereData(n) {
    if (sphereGeometry.has(n)) return sphereGeometry.get(n);
    const c = Math.cos(0.20), s = Math.sin(0.20);
    const pixList = [], uList = [], vList = [], lList = [], rList = [], aList = [];
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const X = (x + 0.5 - n / 2) / (n * 0.47);
        const Y = (y + 0.5 - n / 2) / (n * 0.47);
        const r2 = X * X + Y * Y;
        if (r2 > 1) continue;
        const Z = Math.sqrt(1 - r2);
        const u = Math.atan2(X * c + Y * s, Z) / TAU + 0.5;
        const v = clamp(Math.asin(clamp(Y * c - X * s, -1, 1)) / Math.PI + 0.5, 0, 0.99999);
        const sun = Math.max(0, -X * 0.52 - Y * 0.33 + Z * 0.787);
        const light = 0.16 + 0.94 * Math.pow(sun, 0.68);
        const rim = Math.pow(1 - Z, 3.5) * (0.22 + 0.78 * Math.max(0, -X * 0.65 - Y * 0.30 + Z * 0.55));
        const alpha = clamp((1 - Math.sqrt(r2)) * n * 0.47, 0, 1);
        pixList.push((y * n + x) * 4);
        uList.push(u);
        vList.push(v);
        lList.push(light);
        rList.push(rim);
        aList.push(Math.round(alpha * 255));
      }
    }
    const packed = {
      count: pixList.length,
      pixIdx: new Uint32Array(pixList),
      uBase: new Float32Array(uList),
      vBase: new Float32Array(vList),
      light: new Float32Array(lList),
      rim: new Float32Array(rList),
      alphaByte: new Uint8Array(aList),
    };
    sphereGeometry.set(n, packed);
    return packed;
  }

  function drawTeamPhotoZ(eyeCenterX = W * 0.5, eyeCamShift = 0) {
    const alpha = clamp(teamZAnim.alpha ?? 0, 0, 1);
    if (alpha <= 0.01) return;
    const slot = wrap(teamZAnim.slot || 0, TEAM_MEMBERS.length);
    const portrait = teamPortraits[slot];
    const defaultPos = planetPositionBySection[wrap(slot, planetPositionBySection.length)];
    const [rawX, rawY] = TEAM_MEMBERS[slot]?.pos ? TEAM_MEMBERS[slot].pos : defaultPos;
    const useMobileCenter = isPortrait || W <= 768;
    const cx = useMobileCenter ? eyeCenterX : ((eyeCenterX + rawX * 1.536 * W) - eyeCamShift * 14);
    const cy = useMobileCenter ? (H * 0.34) : (H * (0.5 + rawY * 1.536));
    const [ar, ag, ab] = planetColors[wrap(planetColorBySection[wrap(slot, planetColorBySection.length)], planetColors.length)].air;

    const iw = (portrait?.ready && portrait.img) ? (portrait.img.naturalWidth || portrait.img.width || 3) : 3;
    const ih = (portrait?.ready && portrait.img) ? (portrait.img.naturalHeight || portrait.img.height || 4) : 4;
    const baseH = useMobileCenter ? Math.min(H * 0.22, W * 0.48) : Math.min(H * 0.44, 380);
    const zScale = mobile ? 1 : clamp(teamZAnim.scale || 1, 0.28, 6.5);
    const dh = baseH * zScale;
    const dw = dh * (iw / Math.max(1, ih));
    const x = cx - dw * 0.5;
    const y = cy - dh * 0.5;
    const rad = Math.min(22, dw * 0.07);

    ctx.save();
    ctx.globalAlpha = alpha;
    if (!mobile && teamZAnim.blur > 0.35 && 'filter' in ctx) {
      ctx.filter = `blur(${Math.min(8, teamZAnim.blur).toFixed(1)}px)`;
    }

    const glow = ctx.createRadialGradient(cx, cy, Math.min(dw, dh) * 0.2, cx, cy, Math.max(dw, dh) * 0.85);
    glow.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, 0.24)`);
    glow.addColorStop(1, `rgba(${ar}, ${ag}, ${ab}, 0)`);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(dw, dh) * 0.85, 0, TAU);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, dw, dh, rad);
    } else {
      ctx.rect(x, y, dw, dh);
    }
    ctx.clip();

    if (portrait?.ready && portrait.img) {
      ctx.drawImage(portrait.img, 0, 0, iw, ih, x, y, dw, dh);
    } else {
      const bg = ctx.createLinearGradient(x, y, x, y + dh);
      bg.addColorStop(0, 'rgba(18, 26, 52, 0.94)');
      bg.addColorStop(1, 'rgba(7, 10, 22, 0.96)');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, dw, dh);
      if (dw > 48) {
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `700 ${Math.max(12, Math.round(dw * 0.22))}px Unbounded, sans-serif`;
        ctx.fillText(String(slot + 1).padStart(2, '0'), cx, cy);
      }
    }
    ctx.restore();

    if (dw > 16) {
      ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, 0.42)`;
      ctx.lineWidth = Math.max(1, dw * 0.006);
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(x, y, dw, dh, rad);
      } else {
        ctx.rect(x, y, dw, dh);
      }
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawTeamPhoto(o, p, r) {
    const alpha = clamp(o.opacity ?? 1, 0, 1);
    const cx = p[0], cy = p[1];
    const [ar, ag, ab] = planetColors[wrap(o.color, planetColors.length)].air;
    const portrait = teamPortraits[o.id];

    const iw = (portrait?.ready && portrait.img) ? (portrait.img.naturalWidth || portrait.img.width || 3) : 3;
    const ih = (portrait?.ready && portrait.img) ? (portrait.img.naturalHeight || portrait.img.height || 4) : 4;
    const targetH = Math.min(H * 0.68, r * 2.45);
    const targetW = targetH * (iw / Math.max(1, ih));
    const maxW = Math.min(W * (isPortrait ? 0.94 : (mobile ? 0.72 : 0.38)), r * 2.2);
    const scale = targetW > maxW ? (maxW / Math.max(1, targetW)) : 1;
    const dw = targetW * scale;
    const dh = targetH * scale;
    const x = cx - dw * 0.5;
    const y = cy - dh * 0.5;
    const rad = Math.min(18, dw * 0.07);

    ctx.save();
    ctx.globalAlpha = alpha;

    // Soft ambient backdrop glow behind the floating photo
    const glow = ctx.createRadialGradient(cx, cy, Math.min(dw, dh) * 0.2, cx, cy, Math.max(dw, dh) * 0.85);
    glow.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, 0.24)`);
    glow.addColorStop(1, `rgba(${ar}, ${ag}, ${ab}, 0)`);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(dw, dh) * 0.85, 0, TAU);
    ctx.fill();

    // Rounded rectangular frame preserving the full uncropped photo
    ctx.save();
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, dw, dh, rad);
    } else {
      ctx.rect(x, y, dw, dh);
    }
    ctx.clip();

    if (portrait?.ready && portrait.img) {
      ctx.drawImage(portrait.img, 0, 0, iw, ih, x, y, dw, dh);
    } else {
      const bg = ctx.createLinearGradient(x, y, x, y + dh);
      bg.addColorStop(0, 'rgba(18, 26, 52, 0.94)');
      bg.addColorStop(1, 'rgba(7, 10, 22, 0.96)');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, dw, dh);
      if (dw > 48) {
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `700 ${Math.max(12, Math.round(dw * 0.22))}px Unbounded, sans-serif`;
        ctx.fillText(String(o.id + 1).padStart(2, '0'), cx, cy);
      }
    }
    ctx.restore();

    if (dw > 16) {
      ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, 0.42)`;
      ctx.lineWidth = Math.max(1, dw * 0.006);
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(x, y, dw, dh, rad);
      } else {
        ctx.rect(x, y, dw, dh);
      }
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawPlanet(o, p, r) {
    if (r < 0.35) return;
    if (techTeamMode) {
      drawTeamPhoto(o, p, r);
      return;
    }
    const map = planetMaps[o.color], air = atmosphereMap;
    const n = o.isMobileOrbital
      ? (r < 16 ? 48 : 128)
      : (r < 18 ? 48 : r < 55 ? 96 : r < 110 ? 144 : r < 220 ? 256 : 360);
    const geom = sphereData(n);
    let b = planetBuffers.get(o);
    if (!b || b.n !== n) {
      const c = document.createElement('canvas');
      c.width = c.height = n;
      const x = c.getContext('2d', { willReadFrequently: true }) || c.getContext('2d');
      b = { n, c, x, im: x.createImageData(n, n), last: -999, lastTime: -1, mw: -1, mh: -1, aw: -1, ah: -1, mapRow: null, airRow: null };
      planetBuffers.set(o, b);
    }
    if (b.mw !== map.w || b.mh !== map.h) {
      b.mw = map.w; b.mh = map.h;
      const rows = new Uint32Array(geom.count);
      for (let i = 0; i < geom.count; i++) rows[i] = Math.floor(geom.vBase[i] * map.h) * map.w;
      b.mapRow = rows;
    }
    if (b.aw !== air.w || b.ah !== air.h) {
      b.aw = air.w; b.ah = air.h;
      const rows = new Uint32Array(geom.count);
      for (let i = 0; i < geom.count; i++) rows[i] = Math.floor(geom.vBase[i] * air.h) * air.w;
      b.airRow = rows;
    }

    const spinFps = o.isMobileOrbital ? 36 : (n >= 300 ? 45 : 60);
    if (time - b.last > 1 / spinFps) {
      let spinFrac, cloudFrac;
      if (o.isMobileOrbital) {
        const prevT = b.lastTime >= 0 ? b.lastTime : time;
        const stepDt = clamp(time - prevT, 0, 0.1);
        b.lastTime = time;
        const curSpin = Number.isFinite(o.spinAngle) ? o.spinAngle : o.phase;
        const curCloud = Number.isFinite(o.cloudAngle) ? o.cloudAngle : (o.phase + 0.17 * TAU);
        o.spinAngle = curSpin + stepDt * (reduced ? 0 : o.spin * 0.85);
        o.cloudAngle = curCloud + stepDt * (reduced ? 0 : o.spin * 1.35);
        spinFrac = wrap(o.spinAngle / TAU, 1);
        cloudFrac = wrap(o.cloudAngle / TAU, 1);
      } else {
        spinFrac = wrap(o.phase / TAU + time * o.spin / TAU, 1);
        cloudFrac = wrap(o.phase / TAU + time * o.spin * 1.65 / TAU + 0.17, 1);
      }

      const d = b.im.data;
      const glow = planetColors[o.color].air;
      const cloudColor = o.color === 0 ? [245, 249, 255] : glow;
      const cloudAmt = [0.38, 0.14, 0.18, 0.24, 0.10, 0.16][o.color];
      const rimAmt = [0.34, 0.28, 0.30, 0.24, 0.26, 0.30][o.color];
      const gR = glow[0] * rimAmt, gG = glow[1] * rimAmt, gB = glow[2] * rimAmt;
      const cR = cloudColor[0], cG = cloudColor[1], cB = cloudColor[2];
      const mapData = map.data, airData = air.data;
      const mw = map.w, aw = air.w;
      const { count, pixIdx, uBase, light, rim, alphaByte } = geom;
      const mapRow = b.mapRow, airRow = b.airRow;

      for (let i = 0; i < count; i++) {
        let u = uBase[i] + spinFrac;
        if (u >= 1) u -= 1;
        if (u >= 1) u -= 1;
        let cu = uBase[i] + cloudFrac;
        if (cu >= 1) cu -= 1;
        if (cu >= 1) cu -= 1;

        const k = (mapRow[i] + ((u * mw) | 0)) << 2;
        const ca = (airRow[i] + ((cu * aw) | 0)) << 2;
        const cloud = (airData[ca] * (1 / 255)) * cloudAmt;
        const invCloud = 1 - cloud;
        const lt = light[i];
        const rm = rim[i];
        const pi = pixIdx[i];

        const vr = (mapData[k] * invCloud + cR * cloud) * lt + gR * rm;
        const vg = (mapData[k + 1] * invCloud + cG * cloud) * lt + gG * rm;
        const vb = (mapData[k + 2] * invCloud + cB * cloud) * lt + gB * rm;
        d[pi] = vr > 255 ? 255 : vr;
        d[pi + 1] = vg > 255 ? 255 : vg;
        d[pi + 2] = vb > 255 ? 255 : vb;
        d[pi + 3] = alphaByte[i];
      }
      b.x.putImageData(b.im, 0, 0);
      b.last = time;
    }

    const alpha = clamp(o.opacity ?? 1, 0, 1);
    const [ar, ag, ab] = planetColors[o.color].air;

    if (!o.isMobileOrbital) {
      if (o.ringed && r > 14) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p[0], p[1]);
        ctx.rotate(o.ringTilt);
        ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, 0.34)`;
        ctx.lineWidth = Math.max(1.0, r * 0.03);
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 1.55, r * 0.36, 0, 0, TAU);
        ctx.stroke();
        ctx.restore();
      }
      ctx.globalAlpha = alpha;
      ctx.drawImage(b.c, p[0] - r / 0.94, p[1] - r / 0.94, (r * 2) / 0.94, (r * 2) / 0.94);
      ctx.globalAlpha = 1;
      return;
    }

    if (r > 18) {
      const corona = ctx.createRadialGradient(p[0], p[1], r * 0.85, p[0], p[1], r * 1.38);
      corona.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, 0.20)`);
      corona.addColorStop(0.55, `rgba(${ar}, ${ag}, ${ab}, 0.07)`);
      corona.addColorStop(1, `rgba(${ar}, ${ag}, ${ab}, 0)`);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(p[0], p[1], r * 1.38, 0, TAU);
      ctx.fill();
    }

    const drawRingArc = (startAng, endAng) => {
      if (!o.ringed || r <= 14) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p[0], p[1]);
      ctx.rotate(o.ringTilt);
      ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, 0.36)`;
      ctx.lineWidth = Math.max(1.2, r * 0.028);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.56, r * 0.36, 0, startAng, endAng);
      ctx.stroke();
      ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, 0.16)`;
      ctx.lineWidth = Math.max(0.8, r * 0.012);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.72, r * 0.40, 0, startAng, endAng);
      ctx.stroke();
      ctx.restore();
    };

    // Back half of 3D ring occluded behind sphere
    drawRingArc(Math.PI, TAU);

    ctx.globalAlpha = alpha;
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(b.c, p[0] - r / 0.94, p[1] - r / 0.94, (r * 2) / 0.94, (r * 2) / 0.94);

    // Front half of 3D ring passing in front of sphere
    drawRingArc(0, Math.PI);
    ctx.globalAlpha = 1;
  }

  function starDepthLayer(draw, x, y, z, margin) {
    let layer = -1;
    for (let i = 0; i < draw.length; i++) {
      const [, p, r] = draw[i], dx = x - p[0], dy = y - p[1], d2 = dx * dx + dy * dy, reach = r + margin;
      if (d2 > reach * reach) continue;
      const surfaceZ = p[3] - (r / p[2]) * Math.sqrt(Math.max(0, 1 - d2 / (r * r)));
      if (z < surfaceZ) layer = i;
    }
    return layer;
  }

  function paintDepthStar(s, x, y, r, a, near, pulse, glow, speedTrail, z) {
    ctx.globalAlpha = a;
    ctx.fillStyle = palette[s.col];
    if (r < 1.2) {
      ctx.fillRect(x - r * 0.5, y - r * 0.5, r, r);
    } else {
      ctx.drawImage(halos[s.col], x - r * 2.4, y - r * 2.4, r * 4.8, r * 4.8);
      ctx.globalAlpha = a * 0.7;
      ctx.fillRect(x - 0.45, y - 0.45, 0.9, 0.9);
    }
    if (near > 0.2 && ((pulse > 0.78 && s.r > 1.45) || (glow > 0.28 && s.r > 0.68))) {
      const size = clamp(r * (3.6 + glow * 5 + pulse * 1.8), 4, 26);
      ctx.globalAlpha = clamp(near * (pulse * 0.52 + glow * 0.95), 0, 0.92);
      ctx.drawImage(sparkles[s.col], x - size / 2, y - size / 2, size, size);
    }
    if (speedTrail && z < 200 && r > 1.3) {
      ctx.globalAlpha = a * 0.16;
      ctx.strokeStyle = palette[s.col];
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - (x - W * 0.5) * 0.018, y - (y - H * 0.5) * 0.018);
      ctx.stroke();
    }
  }

  function drawEye(dt, viewX, viewW, eyeCamShift, eyeCenterX) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(viewX, 0, viewW, H);
    ctx.clip();

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = bgGradient;
    ctx.fillRect(viewX, 0, viewW, H);

    ctx.globalCompositeOperation = 'screen';
    const cloudDraw = [];
    for (const o of gas) {
      const t = time * 0.22 + o.phase;
      const p = project(o.x + Math.sin(t) * 18 + Math.cos(t * 0.61) * 8, o.y + Math.cos(t * 0.82) * 14, o.z, depth, eyeCamShift, eyeCenterX);
      if (!p || p[4] < 30 || p[4] > depth) continue;
      const r = Math.min(mobile ? W * 1.55 : W * 2.4, o.r * p[2]) * (1 + 0.055 * Math.sin(t * 0.73));
      if (visible(p, r * 1.4, viewX, viewX + viewW)) cloudDraw.push([o, p, r, t]);
    }
    cloudDraw.sort((a, b) => b[1][3] - a[1][3]);
    for (const [o, p, r, t] of cloudDraw) {
      const fade = smooth(30, 160, p[4]) * (1 - smooth(depth - 800, depth, p[4]));
      const baseAlpha = o.a * 2.15 * fade * (0.82 + 0.09 * Math.sin(t * 0.9));
      for (let s = 0; s < sectionClouds.length; s++) {
        if (nebulaWeights[s] < 0.015) continue;
        drawSprite(sectionClouds[s][o.tex % cloudsPerSection], p, r, o.rot + 0.16 * Math.sin(t * 0.65), baseAlpha * nebulaWeights[s]);
      }
    }

    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    const draw = [];
    for (const o of planetBuffers.keys()) if (!objects.includes(o)) planetBuffers.delete(o);
    if (!techTeamMode) {
      if (!mobile) {
        for (const o of objects) {
          if (o.isMobileOrbital) continue;
          const p = project(o.worldX, o.worldY, o.worldZ, planetHorizon, eyeCamShift, eyeCenterX);
          if (!p) continue;
          const rMax = H * 0.33;
          const r = Math.min(rMax, o.r * p[2]);
          if (o.opacity <= 0.01) continue;
          if (r >= 0.35 && visible(p, r * 1.2, viewX, viewX + viewW)) draw.push([o, p, r]);
        }
      } else {
        const rMax = isPortrait ? Math.min(W * 0.34, H * 0.175) : H * 0.28;
        const softStart = rMax * 0.74;
        const softSpan = Math.max(1, rMax - softStart);
        for (const o of objects) {
          if (!o.isMobileOrbital || o.opacity <= 0.015) continue;
          const p = project(o.worldX, o.worldY, o.worldZ, planetHorizon, eyeCamShift, eyeCenterX);
          if (!p) continue;
          const rawR = o.r * p[2];
          const r = rawR > softStart
            ? rMax - softSpan * Math.exp(-(rawR - softStart) / softSpan)
            : rawR;
          if (r >= 0.35 && visible(p, r * 1.85, viewX, viewX + viewW)) draw.push([o, p, r]);
        }
      }
    }
    draw.sort((a, b) => b[1][3] - a[1][3]);

    const foreground = draw.map(() => []);
    const radius = Math.max(mobile ? 96 : 92, Math.min(W, H) * (mobile ? 0.255 : 0.205));
    const repelStrength = mobile ? 122 : 158;
    const spring = 1 - Math.exp(-dt * 10);
    const speedTrail = Math.abs(velocity) > 85;

    for (const s of stars) {
      if (s.z - travel < 5 || s.z - travel > depth) { s.dx = s.dy = 0; continue; }
      const p = project(s.x, s.y, s.z, depth, eyeCamShift, eyeCenterX);
      if (!p || !visible(p, 180, viewX, viewX + viewW)) { s.dx = 0; s.dy = 0; continue; }
      let x = p[0], y = p[1], force = 0, glow = 0, wantX = 0, wantY = 0;
      if (active > 0.0001 || hover > 0.0001) {
        const dx = x - mouseX, dy = y - mouseY, dist = Math.hypot(dx, dy) || 0.1;
        force = Math.max(0, 1 - dist / radius);
        const reach = 1 - smooth(350, 1250, p[4]);
        force = Math.pow(force, 1.72) * active * reach;
        const hx = x - eyeCenterX, hy = y - H * 0.53, hd = Math.hypot(hx, hy) || 1;
        const push = hover * reach * (40 + 100 * Math.exp(-hd / Math.max(200, H * 0.65)));
        wantX = (dx / dist) * force * repelStrength + (hx / hd) * push;
        wantY = (dy / dist) * force * repelStrength + (hy / hd) * push;
        glow = active * reach * Math.pow(Math.max(0, 1 - dist / (radius * 1.15)), 1.25);
      }
      s.dx += (wantX - s.dx) * spring;
      s.dy += (wantY - s.dy) * spring;
      x += s.dx; y += s.dy;

      const near = smooth(5, 65, p[4]) * (1 - smooth(depth - 700, depth, p[4]));
      const tw = 0.5 + 0.5 * Math.sin(time * (1.15 + s.a * 2.4) + s.phase * 9);
      const pulse = Math.pow(tw, 9);
      const r = clamp(s.r * (0.48 + Math.min(1.85, p[2] * 0.30)), 0.45, 4.0) * (1 + force * 0.85 + pulse * 0.14);
      const a = clamp(s.a * (0.64 + 0.36 * tw) * near * (1 + glow * 1.8), 0, 1);

      const sparkSize = near > 0.2 && ((pulse > 0.78 && s.r > 1.45) || (glow > 0.28 && s.r > 0.68))
        ? clamp(r * (3.6 + glow * 5 + pulse * 1.8), 4, 26) / 2 : 0;
      const layer = starDepthLayer(draw, x, y, p[3], Math.max(r * 2.4, sparkSize));
      if (layer >= 0) foreground[layer].push([s, x, y, r, a, near, pulse, glow, speedTrail, p[3]]);
      else paintDepthStar(s, x, y, r, a, near, pulse, glow, speedTrail, p[3]);
    }

    ctx.globalAlpha = 1;
    for (let i = 0; i < draw.length; i++) {
      const [o, p, r] = draw[i];
      ctx.globalAlpha = o.opacity;
      drawPlanet(o, p, r);
      ctx.globalAlpha = 1;
      for (const q of foreground[i]) paintDepthStar(...q);
    }
    if (techTeamMode) {
      drawTeamPhotoZ(eyeCenterX, eyeCamShift);
    }

    ctx.globalAlpha = 1;
    if (meteor) {
      const m = meteor, t = (time - m.born) / m.life;
      if (t < 1) {
        const x = viewX + (m.x + m.vx * t) * viewW, y = (m.y + m.vy * t) * H;
        const tail = Math.min(0.21, t), qx = x - m.vx * tail * viewW, qy = y - m.vy * tail * H;
        const a = Math.min(1, t * 9, (1 - t) * 6), col = palette[m.col];
        if (a > 0) {
          ctx.globalAlpha = a * 0.85;
          const g = ctx.createLinearGradient(qx, qy, x, y);
          g.addColorStop(0, col + '00');
          g.addColorStop(0.65, col + '30');
          g.addColorStop(1, '#ffffff');
          ctx.strokeStyle = g;
          ctx.lineWidth = mobile ? 1 : 1.5;
          ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(qx, qy); ctx.lineTo(x, y); ctx.stroke();
          const r = mobile ? 5 : 7;
          ctx.drawImage(halos[m.col], x - r, y - r, r * 2, r * 2);
          ctx.globalAlpha = a;
          ctx.fillStyle = '#fff';
          ctx.fillRect(x - 0.6, y - 0.6, 1.2, 1.2);
          ctx.globalAlpha = 1;
        }
      }
    }

    ctx.fillStyle = edgeGradient;
    ctx.fillRect(viewX, 0, viewW, H);
    ctx.restore();
  }

  function render(dt) {
    const gyroYaw = typeof window.__vrHeadX === 'number' ? window.__vrHeadX : 0;
    const gyroPitch = typeof window.__vrHeadY === 'number' ? window.__vrHeadY : 0;
    const sway = isPortrait ? 0.25 : 1;
    camX = (38 * Math.sin(travel * 0.0044 / STORY_TRAVEL_SCALE) + 18 * Math.sin(travel * 0.0018 / STORY_TRAVEL_SCALE)) * sway + mx * 7;
    camY = (19 * Math.sin(travel * 0.006 / STORY_TRAVEL_SCALE)) * sway - my * 5;
    yaw = (0.07 * Math.cos(travel * 0.0044 / STORY_TRAVEL_SCALE) - 0.07) * sway + (mx + gyroYaw * 2.5) * 0.036;
    pitch = (0.045 * Math.sin(travel * 0.006 / STORY_TRAVEL_SCALE)) * sway + (my + gyroPitch * 2.5) * 0.035;

    syncWorld(travel);
    ctx.setTransform(D, 0, 0, D, 0, 0);

    if (!reduced && !meteor && time >= nextMeteor) meteor = newMeteor();
    if (meteor && (time - meteor.born) / meteor.life >= 1) {
      meteor = null;
      nextMeteor = time + 3.8 + rnd() * 5.2;
    }

    if (window.__vrMode) {
      const halfW = W * 0.5;
      drawEye(dt, 0, halfW, -24, W * 0.25);
      drawEye(dt, halfW, W - halfW, 24, W * 0.75);
    } else {
      drawEye(dt, 0, W, 0, W * 0.5);
    }
  }

  /* =========================================================
     SCROLL-DRIVEN EDITORIAL CHAPTERS (MISSION AIRA A27)
     ========================================================= */
  const missionChapters = [
    {
      label: ['MISSION'],
      short: '',
      title: ['AIRA A27'],
      telemetry: ['NATIONWIDE AI & AUTONOMOUS ROBOTICS TECH-FEST'],
      side: 'center',
      span: 460,
    },
    {
      label: 'COMPETITION 01 · ZERO HUMAN TOUCH',
      short: '02 · Comet Chase',
      title: ['COMET', 'CHASE'],
      mobileSingleLine: true,
      subtitleFirst: true,
      telemetry: ['Autonomous Robotics', '1ST ₹1,00,000 · 2ND ₹50,000'],
      side: 'low-right',
      span: 460,
      actions: [
        { label: 'Register Comet Chase →', primary: true, action: 'register', cat: 'autonomous' },
        { label: 'Rulebook PDF ↗', href: './assets/comet-chase-rulebook.pdf?v=2' },
        { label: 'Reference Video ▶', action: 'refVideo', cat: 'autonomous', breakBefore: true },
      ],
    },
    {
      label: 'COMPETITION 02 · 1v1 KNOCKOUT',
      short: '03 · Galactic Goal',
      title: ['GALACTIC', 'GOAL'],
      mobileSingleLine: true,
      subtitleFirst: true,
      telemetry: ['Robo Football', '1ST ₹1,00,000 · 2ND ₹50,000'],
      side: 'high-left',
      span: 460,
      actions: [
        { label: 'Register Galactic Goal →', primary: true, action: 'register', cat: 'robo_football' },
        { label: 'Rulebook PDF ↗', href: './assets/galactic-goal-rulebook.pdf?v=2' },
        { label: 'Reference Video ▶', action: 'refVideo', cat: 'robo_football', breakBefore: true },
      ],
    },
    {
      label: 'PURPOSE & VISION',
      short: '04 · About',
      title: ['BUILT BY MAKERS', 'PROVEN ON TRACK'],
      telemetry: ['BEYOND TEXTBOOK THEORY · REAL ENGINEERING UNDER PRESSURE', 'TURN YOUR CODE, SENSORS & HARDWARE INTO ARENA-READY MACHINES', 'HOSTED BY DEPT. OF AI · ADITYA DEGREE COLLEGE · MISSION AIRA A27'],
      side: 'right',
      span: 460,
    },
    {
      label: 'PARTICIPANT PERKS & LOGISTICS',
      short: '05 · Perks & Stay',
      title: ['PERKS', '& STAY'],
      mobileSingleLine: true,
      telemetry: ['₹3,00,000 TOTAL PRIZE POOL ACROSS BOTH ARENAS', 'BUILT FOR TEAMS FROM PRACTICE RUNS TO FINALS', ''],
      side: 'left',
      span: 520,
    },
    {
      label: 'COMPETITION CHECK-IN & CONTACT',
      short: '06 · Contact',
      title: ['YOUR BOT', 'OUR ARENA'],
      mobileSingleLine: true,
      telemetry: ['COMPETITION CHECK-IN 07:30–10:00 AM · ADITYA DEGREE COLLEGE, KAKINADA', '', ''],
      side: 'right',
      span: 520,
    },
  ];

  function splitTeamTitle(name) {
    const clean = String(name || '').trim().toUpperCase();
    if (!clean) return ['TECH', 'TEAM'];
    const parts = clean.split(/\s+/);
    if (parts.length <= 2 || clean.length <= 12) return [clean];
    const mid = Math.ceil(parts.length / 2);
    return [parts.slice(0, mid).join(' '), parts.slice(mid).join(' ')];
  }

  function buildTeamChapters() {
    return TEAM_MEMBERS.map((m, idx) => {
      const mainTitle = m.name || m.heading || 'TECH TEAM';
      const eyebrow = m.heading || m.group || 'TECH TEAM';
      return {
        label: eyebrow.toUpperCase(),
        short: `${String(idx + 1).padStart(2, '0')} · ${m.name || m.heading || 'Tech Team'}`,
        title: [String(mainTitle).trim().toUpperCase()],
        telemetry: [m.role || '', m.tag || ''],
        side: idx % 2 === 0 ? 'left' : 'right',
        span: 460,
        actions: [{ label: '← Back to Mission', primary: true, action: 'exitTeam' }],
      };
    });
  }

  const story = document.getElementById('story');
  const storyEyebrow = document.getElementById('storyEyebrow');
  const storyTitle = document.getElementById('storyTitle');
  const storyLines = storyTitle.querySelectorAll('.story-line');
  const storyActions = document.getElementById('storyActions');
  const storyPanelExtra = document.getElementById('storyPanelExtra');
  const chapterRail = document.getElementById('chapterRail');

  const FADE_SPAN = 64 * STORY_TRAVEL_SCALE;
  const SECTION_HOLD_EXTENSION = 72 * STORY_TRAVEL_SCALE;
  const TRANSITION_BUFFER = 160 * STORY_TRAVEL_SCALE;

  let chapters = missionChapters;
  let storyTimeline = [];
  let storyCycle = 0;
  let railDots = [];
  let storyChapter = null, lastActiveSlot = 0, storyVisible = false, lastStoryAlpha = null, lastStoryScale = null, lastInteractive = false;

  function applyStoryChapters(nextList) {
    chapters = nextList;
    storyTimeline = chapters.reduce((list, c) => {
      const start = list.length ? list[list.length - 1].end : 0;
      const holdSpan = (c.span || 460) * STORY_TRAVEL_SCALE + SECTION_HOLD_EXTENSION;
      const span = holdSpan + TRANSITION_BUFFER;
      list.push({ start, end: start + span, holdSpan, span, c });
      return list;
    }, []);
    storyCycle = storyTimeline[storyTimeline.length - 1].end;

    chapterRail.replaceChildren();
    railDots = storyTimeline.map((entry, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chapter-dot' + (idx === 0 ? ' active' : '');
      btn.dataset.label = entry.c.short;
      btn.setAttribute('aria-label', 'Warp to ' + (entry.c.short || '01 · Home'));
      btn.addEventListener('click', () => warpToChapter(idx));
      chapterRail.appendChild(btn);
      return btn;
    });

    lastPlanetCell = null;
    lastPlanetCycle = null;
    planetCells.clear();
    objects = [];
    currentPlanetSection = 0;
    currentPlanetCycle = 0;
    lastActiveSlot = -1;
    resetFlight();
    syncPlanetAccent(0);
  }
  applyStoryChapters(missionChapters);

  function getSlotForPos(pos) {
    const local = wrap(pos, storyCycle);
    const found = storyTimeline.findIndex(e => local < e.end);
    return found === -1 ? 0 : found;
  }

  function startRewindToStart() {
    if (rewindState.active) return;
    const cycle = Math.floor(storyTravel / storyCycle);
    const toStory = cycle * storyCycle + openingStoryPhase;
    const span = storyTravel - toStory;
    if (span <= 1) return;
    rewindState.active = true;
    rewindState.startTime = performance.now();
    rewindState.durationMs = reduced ? 550 : 2100;
    rewindState.fromTravel = travel;
    rewindState.toTravel = Math.max(openingStoryPhase, travel - span);
    rewindState.fromStory = storyTravel;
    rewindState.toStory = toStory;
    target = rewindState.toTravel;
    storyTarget = rewindState.toStory;
    lastInput = rewindState.startTime;
  }

  function warpToChapter(slotIdx) {
    rewindState.active = false;
    const cycle = Math.floor(storyTarget / storyCycle);
    const currentSlot = getSlotForPos(storyTarget);
    const entry = storyTimeline[slotIdx];
    const targetCycle = (slotIdx === 0 && currentSlot === chapters.length - 1) ? cycle + 1 : cycle;
    const desired = targetCycle * storyCycle + entry.start + Math.round(entry.span * REST_U);
    const delta = desired - storyTarget;
    storyTarget = Math.max(openingStoryPhase, desired);
    target = Math.max(openingStoryPhase, target + delta);
    lastInput = performance.now();
  }

  function buildTitle(c) {
    storyTitle.setAttribute('aria-label', c.title.join(' '));
    for (let row = 0; row < storyLines.length; row++) {
      const line = storyLines[row];
      line.textContent = '';
      line.setAttribute('aria-hidden', 'true');
      const text = c.title[row] || '';
      for (const char of Array.from(text)) {
        if (char === ' ') {
          line.appendChild(document.createTextNode(' '));
          continue;
        }
        const letter = document.createElement('span');
        letter.className = 'story-letter';
        letter.textContent = char;
        line.appendChild(letter);
      }
    }
  }

  function buildActions(c) {
    storyActions.innerHTML = '';
    for (const act of c.actions || []) {
      if (act.breakBefore) {
        const br = document.createElement('span');
        br.className = 'story-actions-break';
        br.setAttribute('aria-hidden', 'true');
        storyActions.appendChild(br);
      }
      const el = document.createElement(act.href ? 'a' : 'button');
      el.className = 'story-pill' + (act.primary ? ' primary' : '');
      el.textContent = act.label;
      if (act.href) {
        el.href = act.href;
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
      } else {
        el.type = 'button';
        el.addEventListener('click', () => window.__missionAction(act.action, act.cat));
      }
      storyActions.appendChild(el);
    }
  }

  function buildStoryPanelExtra(slot) {
    if (!storyPanelExtra) return;
    if (techTeamMode) {
      storyPanelExtra.replaceChildren();
      storyPanelExtra.hidden = true;
      return;
    }
    if (slot === 4) {
      storyPanelExtra.innerHTML = `
        <div class="story-prize-grid">
          <article class="story-prize-card">
            <small>What Every Team Gets</small>
            <strong>Participant &amp; Event Perks</strong>
            <p>Lunch &amp; snacks on Feb 26 for all participants, official participation certificates &amp; track practice from 07:30 AM – 09:30 AM on 26th Feb 2027 (first-come, first-served).</p>
          </article>
          <article class="story-prize-card">
            <small>Outstation Hospitality</small>
            <strong>Accommodation · ₹250 / Day</strong>
            <p>₹250 per member / day including breakfast, lunch &amp; dinner.</p>
          </article>
        </div>`;
      storyPanelExtra.hidden = false;
    } else if (slot === 5) {
      storyPanelExtra.innerHTML = `
        <div class="story-dir-grid">
          ${CONTACT_DIRECTORY.map(grp => `
            <article class="story-dir-group">
              <small>${grp.group}</small>
              ${grp.entries.map(p => `<p>${p.name} – <a href="tel:${p.phone.replace(/\s+/g, '')}">${p.phone}</a></p>`).join('')}
              ${grp.email ? `<p>Email: <a href="mailto:${grp.email}">${grp.email}</a></p>` : ''}
            </article>
          `).join('')}
        </div><p class="story-dir-email">Official Contact: <a href="mailto:aira.a27@aditya.ac.in">aira.a27@aditya.ac.in</a></p>`;
      storyPanelExtra.hidden = false;
    } else {
      storyPanelExtra.replaceChildren();
      storyPanelExtra.hidden = true;
    }
  }

  function updateStory(sm) {
    if (!rewindState.active) {
      storyTravel += (storyTarget - storyTravel) * sm;
    }
    const cycle = Math.floor(storyTravel / storyCycle);
    const rawLocal = wrap(storyTravel, storyCycle);
    const local = rawLocal >= storyCycle ? 0 : rawLocal;
    const foundSlot = storyTimeline.findIndex(e => local < e.end);
    const slot = foundSlot === -1 ? 0 : foundSlot;
    const entry = storyTimeline[slot];
    const idx = cycle * chapters.length + slot;
    const phase = local - entry.start;
    const u = clamp(phase / entry.span, 0, 1);
    const transition = smooth(0.70, 1.00, u);

    // Static on mobile (zero Z-axis zoom in/out), default 3D Z-axis fly-through on laptop/desktop
    const zPos = (mobile || reduced) ? 0 : (760 - 2110 * Math.pow(1 - u, 2.345));
    const spread = (mobile || reduced) ? 0 : (u > 0.55 ? Math.pow((u - 0.55) / 0.45, 1.8) * 0.28 : 0);

    const maxFarBlur = 12;
    const maxNearBlur = 13;
    const focusBlur = (lu) => {
      if (mobile || reduced) return 0;
      if (lu < 0.24) return Math.pow((0.24 - lu) / 0.24, 1.45) * maxFarBlur;
      if (lu > 0.56) return Math.pow((lu - 0.56) / 0.44, 1.4) * maxNearBlur;
      return 0;
    };
    const toFilter = (px) => ((mobile || px <= 0.15) ? 'none' : `blur(${px.toFixed(2)}px)`);

    const uEyebrow = clamp(u - (mobile ? 0.025 : 0.045), 0, 1);
    const uSupport = clamp(u + (mobile ? 0.025 : 0.045), 0, 1);
    const a = mobile
      ? smooth(0.00, 0.14, u) * (1 - smooth(0.74, 0.98, u))
      : smooth(0.00, 0.18, u) * (1 - smooth(0.68, 0.97, u));
    const aEyebrow = mobile
      ? smooth(0.02, 0.16, uEyebrow) * (1 - smooth(0.74, 0.98, uEyebrow))
      : smooth(0.02, 0.22, uEyebrow) * (1 - smooth(0.70, 0.99, uEyebrow));
    const aSupport = mobile
      ? smooth(0.00, 0.14, uSupport) * (1 - smooth(0.70, 0.96, uSupport))
      : smooth(0.00, 0.16, uSupport) * (1 - smooth(0.62, 0.92, uSupport));
    teamZAnim = {
      slot,
      zPos,
      scale: mobile ? 1 : (900 / Math.max(70, 900 - zPos)),
      alpha: a,
      blur: focusBlur(u),
    };

    currentPlanetSection = slot;
    currentPlanetCycle = cycle;
    const sectionPigmentScale = [1.0, 0.78, 1.0, 1.0, 1.0, 0.78]; // [01, 02, 03, 04, 05, 06]
    const nextSlot = (slot + 1) % chapters.length;
    nebulaWeights.fill(0);
    nebulaWeights[slot] = (1 - transition) * (sectionPigmentScale[slot] ?? 1);
    nebulaWeights[nextSlot] = transition * (sectionPigmentScale[nextSlot] ?? 1);

    if (slot !== lastActiveSlot) {
      lastActiveSlot = slot;
      syncPlanetAccent(slot);
      window.__triggerSideTelemetryPulse?.();
      if (slot === chapters.length - 1) lastChapterEnteredAt = performance.now();
      railDots.forEach((d, k) => d.classList.toggle('active', k === slot));
    }

    if (idx !== storyChapter) {
      storyChapter = idx;
      const c = entry.c;
      story.dataset.side = c.side;
      storyEyebrow.textContent = '';
      if (Array.isArray(c.label)) {
        c.label.forEach((line, lineIdx) => {
          const span = document.createElement('span');
          const isMission = c.label.length === 1 && slot === 0;
          span.className = (lineIdx === 0 && !isMission) ? 'eyebrow-main' : 'eyebrow-sub';
          span.textContent = line;
          storyEyebrow.appendChild(span);
        });
      } else {
        storyEyebrow.textContent = c.label;
      }
      buildTitle(c);
      story.classList.toggle('mobile-single-line', Boolean(c.mobileSingleLine));
      buildActions(c);
      buildStoryPanelExtra(slot);
      story.classList.toggle('has-panel-extra', Boolean(storyPanelExtra && !storyPanelExtra.hidden));
      const supportEl = document.getElementById('storySupport');
      const primaryEl = document.getElementById('telemetryPrimary');
      const secondaryEl = document.getElementById('telemetrySecondary');
      const numeric = document.getElementById('telemetryNumeric');
      primaryEl.textContent = c.telemetry[0] || '';
      primaryEl.hidden = !c.telemetry[0];
      primaryEl.classList.toggle('is-subtitle', Boolean(c.subtitleFirst));
      primaryEl.classList.toggle('is-eyebrow-style', !techTeamMode && slot === 0);
      secondaryEl.textContent = c.telemetry[1] || '';
      secondaryEl.hidden = !c.telemetry[1];
      if (!techTeamMode && slot === 0 && c.telemetry[2]) {
        numeric.hidden = false;
        numeric.innerHTML = `<span style="color:#facc15;font-size:14px;">&#9733;</span> <span>${c.telemetry[2]}</span>`;
        numeric.style.cssText = 'display:inline-flex;align-items:center;gap:8px;margin-top:8px;padding:7px 15px;border-radius:999px;font-size:13px;font-weight:700;letter-spacing:0.14em;color:#ffffff;background:linear-gradient(90deg,rgba(56,189,248,0.24),rgba(250,204,21,0.18));border:1px solid rgba(56,189,248,0.75);box-shadow:0 0 24px rgba(56,189,248,0.38),inset 0 0 12px rgba(255,255,255,0.08);text-shadow:0 0 12px rgba(56,189,248,0.85);';
      } else {
        numeric.textContent = c.telemetry[2] || '';
        numeric.hidden = !c.telemetry[2];
        numeric.style.cssText = '';
      }
      if (supportEl) supportEl.hidden = primaryEl.hidden && secondaryEl.hidden && numeric.hidden;
      railDots.forEach((d, k) => d.classList.toggle('active', k === slot));
    }

    const alpha = a.toFixed(3);
    const zStr = zPos.toFixed(1) + 'px';
    if (alpha !== lastStoryAlpha || zStr !== lastStoryScale) {
      lastStoryAlpha = alpha;
      lastStoryScale = zStr;
      story.style.setProperty('--story-z', zStr);
      story.style.setProperty('--story-spread', spread.toFixed(4) + 'em');
      story.style.setProperty('--story-alpha', alpha);
      story.style.setProperty('--eyebrow-alpha', aEyebrow.toFixed(3));
      story.style.setProperty('--support-alpha', aSupport.toFixed(3));
      story.style.setProperty('--eyebrow-filter', toFilter(focusBlur(uEyebrow)));
      story.style.setProperty('--title-filter', toFilter(focusBlur(u)));
      story.style.setProperty('--support-filter', toFilter(focusBlur(uSupport)));
    }

    const vis = a > 0.01 || aEyebrow > 0.01 || aSupport > 0.01;
    if (vis !== storyVisible) {
      storyVisible = vis;
      story.classList.toggle('visible', vis);
      story.setAttribute('aria-hidden', String(!vis));
    }
    const inter = mobile ? (a > 0.45) : (a > 0.45 && zPos >= -350 && zPos <= 480);
    if (inter !== lastInteractive) {
      lastInteractive = inter;
      story.classList.toggle('interactive', inter);
    }
  }

  /* =========================================================
     FRAME LOOP & TELEMETRY READOUTS
     ========================================================= */
  const distanceEl = document.getElementById('distance');
  const sectorEl = document.getElementById('sector');
  let lastDraw = 0, frames = 0, lastReadout = 0, sceneFrame = 0;

  function frame(now) {
    sceneFrame = 0;
    if (document.hidden) return;
    lastDraw = now;
    const dt = Math.min(0.10, (now - last) / 1000);
    last = now;
    if (touch === null && Math.abs(touchMomentum) > 0.05) {
      move(touchMomentum * (dt * 60));
      touchMomentum *= Math.exp(-dt * 4.5);
    } else if (touch === null) {
      touchMomentum = 0;
      if (mobile && !rewindState.active && !isModalOpen() && typeof storyCycle === 'number' && storyTimeline.length) {
        const local = wrap(storyTarget, storyCycle);
        const slot = getSlotForPos(storyTarget);
        const entry = storyTimeline[slot];
        const cycleBase = Math.floor(storyTarget / storyCycle) * storyCycle;
        const u = clamp((local - entry.start) / entry.span, 0, 1);
        let restPos = null;
        if (u < 0.08 || (u > 0.76 && u <= 0.84)) {
          restPos = cycleBase + entry.start + Math.round(entry.span * REST_U);
        } else if (u > 0.84 && slot < chapters.length - 1) {
          const nextEntry = storyTimeline[slot + 1];
          restPos = cycleBase + nextEntry.start + Math.round(nextEntry.span * REST_U);
        }
        if (restPos !== null) {
          const diff = restPos - storyTarget;
          const settle = diff * Math.min(1, dt * 2.8);
          storyTarget = Math.max(openingStoryPhase, storyTarget + settle);
          target = Math.max(openingStoryPhase, target + settle);
        }
      }
    }
    if (mobile && touch === null) {
      tx = 0;
      ty = 0;
    }
    const sm = 1 - Math.exp(-dt * (mobile ? 8.2 : 10));
    mx += (tx - mx) * sm;
    my += (ty - my) * sm;
    active += (activeTarget - active) * sm;
    hover += (hoverTarget - hover) * sm;

    const old = travel;
    if (rewindState.active) {
      const p = clamp((now - rewindState.startTime) / rewindState.durationMs, 0, 1);
      const ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      travel = rewindState.fromTravel + (rewindState.toTravel - rewindState.fromTravel) * ease;
      storyTravel = rewindState.fromStory + (rewindState.toStory - rewindState.fromStory) * ease;
      target = travel;
      storyTarget = storyTravel;
      velocity += ((travel - old) / Math.max(dt, 0.001) - velocity) * sm;
      if (p >= 1) {
        rewindState.active = false;
        travel = rewindState.toTravel;
        target = rewindState.toTravel;
        storyTravel = rewindState.toStory;
        storyTarget = rewindState.toStory;
        lastInput = now;
      }
    } else {
      travel += (target - travel) * sm;
      velocity += ((travel - old) / Math.max(dt, 0.001) - velocity) * sm;
    }
    time += dt * (reduced ? 0 : 1);

    if (!isPrelaunchActive()) updateStory(sm);
    render(dt);
    frames++;

    if (!canvas.classList.contains('ready')) {
      canvas.classList.add('ready');
      document.documentElement.classList.add('running');
    }

    if (now - lastReadout >= 80 || frames === 1) {
      lastReadout = now;
      const distance = 10000 + Math.floor(Math.max(0, travel - openingStoryPhase));
      distanceEl.textContent = 'FLIGHT — +' + String(distance).padStart(5, '0') + ' AU';
      sectorEl.textContent = techTeamMode
        ? `${String(currentPlanetSection + 1).padStart(2, '0')} / TECH TEAM`
        : [
          '01 / LAUNCH SECTOR',
          '02 / COMET CHASE SECTOR',
          '03 / GALACTIC GOAL ORBIT',
          '04 / MAKER NEBULA',
          '05 / PERKS & PRIZES',
          '06 / CHECK-IN & CONTACT',
        ][currentPlanetSection];
    }

    sceneFrame = requestAnimationFrame(frame);
  }

  if (mobile) {
    const ctrlSpan = document.querySelector('.controls span');
    if (ctrlSpan) ctrlSpan.textContent = 'SWIPE TO EXPLORE';
  }

  function resetFlight() {
    rewindState.active = false;
    target = openingStoryPhase; travel = openingStoryPhase;
    storyTarget = openingStoryPhase; storyTravel = openingStoryPhase;
    storyChapter = null; storyVisible = false; lastStoryAlpha = null; lastStoryScale = null; lastInteractive = false;
    hoverTarget = 0; lastInput = performance.now();
  }
  document.getElementById('home').addEventListener('click', e => {
    e.preventDefault();
    if (techTeamMode) setTechTeamMode(false);
    else resetFlight();
    flash('Flight reset to Launchpad Kakinada');
  });

  // Notice Toast
  const notice = document.getElementById('notice');
  let noticeTimer;
  function flash(text) {
    notice.textContent = text;
    notice.classList.add('on');
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => notice.classList.remove('on'), 2600);
  }
  window.__flash = flash;
  window.__warpToChapter = warpToChapter;

  /* =========================================================
     MISSION SOUNDTRACK CONTROLLER (assets/mission-theme.mp3)
     ========================================================= */
  const TARGET_MUSIC_VOL = 1.0;
  const music = document.getElementById('bgMusic') || new Audio('./assets/mission-theme.mp3');
  music.loop = true;
  music.preload = 'auto';
  music.volume = TARGET_MUSIC_VOL;

  let fullscreenAttempted = false;
  let userExitedFullscreen = false;
  function tryEnterFullscreen() {
    const isMobileOrTouchUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || '');
    const isTouchPrimary = matchMedia('(pointer:coarse)').matches || matchMedia('(hover:none)').matches;
    if (mobile || isMobileOrTouchUA || isTouchPrimary || window.innerWidth <= 1040 || matchMedia('(max-width:768px)').matches || userExitedFullscreen || document.fullscreenElement) return;
    const el = document.documentElement;
    if (el && typeof el.requestFullscreen === 'function') {
      fullscreenAttempted = true;
      el.requestFullscreen().catch(() => { });
    }
  }
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && fullscreenAttempted) {
      userExitedFullscreen = true;
    }
  });
  tryEnterFullscreen();

  let playing = false;
  let userMuted = false;
  let audioBusy = false;
  let fadeRaf = 0;
  let unlockArmed = false;
  let duckTargetVol = null;

  function syncSoundButtons() {
    // Show sound enabled by default unless the user explicitly muted it
    const activeState = String(!userMuted);
    document.querySelectorAll('#sound, #launchSoundBtn').forEach(btn => {
      btn.setAttribute('aria-pressed', activeState);
      btn.classList.toggle('awaiting-unlock', !userMuted && !playing);
    });
  }

  function fadeVolume(toVol, durationMs, pauseOnZero = false) {
    cancelAnimationFrame(fadeRaf);
    const fromVol = music.volume;
    const start = performance.now();
    function step(now) {
      const t = Math.min(1, (now - start) / Math.max(durationMs, 1));
      const eased = 1 - Math.pow(1 - t, 3);
      music.volume = Math.max(0, Math.min(1, fromVol + (toVol - fromVol) * eased));
      if (t < 1) {
        fadeRaf = requestAnimationFrame(step);
      } else if (pauseOnZero && toVol === 0) {
        music.pause();
      }
    }
    fadeRaf = requestAnimationFrame(step);
  }

  function removeUnlockListeners() {
    if (!unlockArmed) return;
    unlockArmed = false;
    window.removeEventListener('pointerdown', handleFirstGesture, true);
    window.removeEventListener('mousedown', handleFirstGesture, true);
    window.removeEventListener('click', handleFirstGesture, true);
    window.removeEventListener('touchstart', handleFirstGesture, true);
    window.removeEventListener('touchend', handleFirstGesture, true);
    window.removeEventListener('keydown', handleFirstGesture, true);
  }

  function handleFirstGesture(e) {
    if (isPrelaunchActive()) return;
    tryEnterFullscreen();
    if (userMuted || playing) {
      removeUnlockListeners();
      return;
    }
    if (e.target && typeof e.target.closest === 'function' && e.target.closest('#sound, #launchSoundBtn')) {
      return;
    }
    startMusic({ silent: true, fromUserGesture: true });
  }

  function armUnlockListeners() {
    if (unlockArmed || userMuted) return;
    unlockArmed = true;
    window.addEventListener('pointerdown', handleFirstGesture, { capture: true, passive: true });
    window.addEventListener('mousedown', handleFirstGesture, { capture: true, passive: true });
    window.addEventListener('click', handleFirstGesture, { capture: true, passive: true });
    window.addEventListener('touchstart', handleFirstGesture, { capture: true, passive: true });
    window.addEventListener('touchend', handleFirstGesture, { capture: true, passive: true });
    window.addEventListener('keydown', handleFirstGesture, { capture: true, passive: true });
  }

  async function startMusic({ silent = false, fromUserGesture = false } = {}) {
    if (userMuted && !fromUserGesture) return false;
    userMuted = false;
    try {
      if (music.paused) {
        music.volume = 0.05;
        await music.play();
      }
      playing = !music.paused;
      removeUnlockListeners();
      syncSoundButtons();
      fadeVolume(duckTargetVol !== null ? duckTargetVol : TARGET_MUSIC_VOL, 750, false);
      if (!silent) flash('Mission soundtrack enabled');
      return true;
    } catch {
      playing = false;
      syncSoundButtons();
      armUnlockListeners();
      return false;
    }
  }

  function stopMusic({ silent = false, explicitMute = true } = {}) {
    if (explicitMute) {
      userMuted = true;
      removeUnlockListeners();
    }
    playing = false;
    syncSoundButtons();
    fadeVolume(0, 420, true);
    if (!silent) flash('Audio muted');
  }

  async function toggleMusic(silentToast = false) {
    if (audioBusy) return;
    audioBusy = true;
    try {
      if (playing && !userMuted) {
        stopMusic({ silent: silentToast, explicitMute: true });
      } else {
        const ok = await startMusic({ silent: silentToast, fromUserGesture: true });
        if (!ok && !silentToast) flash('Audio unavailable in this browser');
      }
    } finally {
      audioBusy = false;
    }
  }

  function duckMusic(ducked) {
    if (typeof ducked === 'number') {
      duckTargetVol = Math.max(0, Math.min(TARGET_MUSIC_VOL, ducked));
    } else if (ducked) {
      duckTargetVol = 0.72;
    } else {
      duckTargetVol = null;
    }
    if (!playing) return;
    fadeVolume(duckTargetVol !== null ? duckTargetVol : TARGET_MUSIC_VOL, duckTargetVol !== null ? 320 : 900, false);
  }

  window.__enterMissionFullscreen = tryEnterFullscreen;
  window.__missionAudio = {
    start: startMusic,
    stop: stopMusic,
    toggle: toggleMusic,
    duck: duckMusic,
    syncButtons: syncSoundButtons,
    get playing() { return playing; },
    get muted() { return userMuted; },
  };

  const soundBtn = document.getElementById('sound');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => toggleMusic(false));
  }
  const launchSoundBtn = document.getElementById('launchSoundBtn');
  if (launchSoundBtn) {
    launchSoundBtn.addEventListener('click', () => toggleMusic(true));
  }

  // Wait for user confirmation if prelaunch is active; otherwise enable music by default
  syncSoundButtons();
  if (!isPrelaunchActive()) {
    startMusic({ silent: true });
    music.addEventListener('canplaythrough', () => {
      if (!playing && !userMuted) startMusic({ silent: true });
    }, { once: true });
    window.addEventListener('load', () => {
      if (!playing && !userMuted) startMusic({ silent: true });
    }, { once: true });
  }

  function startLoop() {
    if (!sceneFrame && !document.hidden) {
      last = performance.now();
      sceneFrame = requestAnimationFrame(frame);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(sceneFrame); sceneFrame = 0; }
    else startLoop();
  });
  window.addEventListener('pageshow', () => { resize(); startLoop(); });
  window.addEventListener('load', () => { resize(); startLoop(); });

  function setTechTeamMode(enable) {
    const next = Boolean(enable);
    if (next === techTeamMode) return;
    techTeamMode = next;
    document.documentElement.classList.toggle('tech-team-active', techTeamMode);
    const loveBtn = document.getElementById('teamLoveBtn');
    if (loveBtn) {
      loveBtn.classList.toggle('is-active', techTeamMode);
      loveBtn.setAttribute('aria-pressed', String(techTeamMode));
    }
    applyStoryChapters(techTeamMode ? buildTeamChapters() : missionChapters);
    window.__triggerSideTelemetryPulse?.();
    flash(techTeamMode ? 'Tech Team Space Showcase — Scroll to explore' : 'Returned to Mission AIRA A27');
  }

  document.getElementById('teamLoveBtn')?.addEventListener('click', () => {
    setTechTeamMode(!techTeamMode);
  });
  document.getElementById('footerTechTeamBtn')?.addEventListener('click', () => {
    setTechTeamMode(!techTeamMode);
  });

  const vrExitBtn = document.getElementById('vrExitBtn');
  let gyroRefGamma = null, gyroRefBeta = null;
  function handleVrOrientation(e) {
    if (!window.__vrMode || e.gamma == null || e.beta == null) return;
    if (gyroRefGamma === null) {
      gyroRefGamma = e.gamma;
      gyroRefBeta = e.beta;
    }
    window.__vrHeadX = clamp((e.gamma - gyroRefGamma) / 35, -1, 1);
    window.__vrHeadY = clamp((e.beta - gyroRefBeta) / 35, -1, 1);
  }
  window.__vrMode = document.documentElement.classList.contains('vr-mode');
  window.__vrHeadX = 0;
  window.__vrHeadY = 0;
  window.__setVrMode = (enabled) => {
    const next = Boolean(enabled);
    window.__vrMode = next;
    document.documentElement.classList.toggle('vr-mode', next);
    if (vrExitBtn) vrExitBtn.hidden = !next;
    gyroRefGamma = null;
    gyroRefBeta = null;
    window.__vrHeadX = 0;
    window.__vrHeadY = 0;
    if (next) {
      window.addEventListener('deviceorientation', handleVrOrientation, { passive: true });
      flash('VR Stereoscopic Mode Active');
    } else {
      window.removeEventListener('deviceorientation', handleVrOrientation);
      window.__exitQuestXr?.();
      flash('VR Mode exited');
    }
  };
  vrExitBtn?.addEventListener('click', () => window.__setVrMode(false));

  window.__astral = {
    get travel() { return travel; },
    get storyChapter() { return storyChapter; },
    get chapters() { return missionChapters.map(c => c.short); },
    get techTeamMode() { return techTeamMode; },
    setTechTeamMode,
    warpToChapter: (idx) => {
      if (techTeamMode) setTechTeamMode(false);
      warpToChapter(idx);
    },
    resetFlight,
  };

  resize();
  startLoop();
})();

/* =========================================================
   PROXIMITY RINGS, NAV SCRAMBLE, MAGNETIC PULL & COMET CURSOR
   ========================================================= */
(() => {
  const ns = 'http://www.w3.org/2000/svg';
  const buttons = [...document.querySelectorAll('.social, #sound, #headerRegisterBtn')];
  const make = (name, attrs) => {
    const n = document.createElementNS(ns, name);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    return n;
  };
  const rings = buttons.map((el, i) => {
    const id = 'astral-ring-' + i;
    const svg = make('svg', { class: 'proximity-ring', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
    const defs = make('defs', {});
    const g = make('radialGradient', { id, gradientUnits: 'userSpaceOnUse', cx: 50, cy: 0, r: 72 });
    for (const [offset, opacity] of [['0%', '1'], ['25%', '.9'], ['70%', '.24'], ['100%', '0']]) {
      g.appendChild(make('stop', { offset, 'stop-color': '#38bdf8', 'stop-opacity': opacity }));
    }
    defs.appendChild(g);
    svg.append(defs, make('rect', { x: 1.5, y: 1.5, width: 97, height: 97, rx: 48.5, fill: 'none', stroke: 'url(#' + id + ')', 'stroke-width': '2.15' }));
    el.appendChild(svg);
    return { el, g };
  });

  let x = 0, y = 0, queued = false;
  function paint() {
    queued = false;
    for (const { el, g } of rings) {
      const b = el.getBoundingClientRect();
      if (!b.width) continue;
      const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
      const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy);
      const edge = Math.max(0, d - Math.max(b.width, b.height) / 2);
      const reach = Math.max(0, 1 - edge / 92);
      el.style.setProperty('--proximity', (reach * reach).toFixed(3));
      const scale = 50 / Math.max(1, d);
      g.setAttribute('cx', 50 + dx * scale);
      g.setAttribute('cy', 50 + dy * scale);
    }
  }
  function track(e) {
    if (e.pointerType === 'touch') return;
    x = e.clientX; y = e.clientY;
    if (!queued) { queued = true; requestAnimationFrame(paint); }
  }
  function clear() { for (const { el } of rings) el.style.setProperty('--proximity', '0'); }
  window.addEventListener('pointermove', track, { passive: true });
  document.documentElement.addEventListener('pointerleave', clear);
  window.addEventListener('blur', clear);
})();

// Character-by-character Telemetry & Nav Scramble
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function createScramble(el, { symbols = '!#%&*+?/@$<>[]{}=~', stagger = 85, duration = 220, tickMs = 60, dynamicTail = 0 } = {}) {
    if (!el) return { run: () => { }, setWord: () => { } };
    let word = el.textContent.trim().toUpperCase();
    let cells = [];
    let raf = 0;
    let fullScanUntil = 0;

    function build(nextWord) {
      word = nextWord;
      el.classList.add('scramble-item');
      el.setAttribute('aria-label', word);
      el.textContent = '';
      cells = Array.from(word, (char, idx) => {
        const slot = document.createElement('span'), size = document.createElement('span'), glyph = document.createElement('span');
        const displayChar = char === ' ' ? '\u00a0' : char;
        slot.className = 'scramble-cell'; size.className = 'scramble-size'; glyph.className = 'scramble-glyph';
        if (dynamicTail > 0 && idx >= word.length - dynamicTail) {
          glyph.classList.add('is-dynamic');
        }
        size.textContent = displayChar; glyph.textContent = displayChar;
        slot.setAttribute('aria-hidden', 'true');
        slot.append(size, glyph);
        el.append(slot);
        return glyph;
      });
    }

    function restore(indices) {
      const list = indices || cells.map((_, i) => i);
      for (const i of list) {
        const g = cells[i];
        if (!g) continue;
        g.textContent = word[i] === ' ' ? '\u00a0' : word[i];
        g.classList.remove('scrambling');
      }
    }

    function runIndices(indices, dur = duration) {
      cancelAnimationFrame(raf);
      if (reduced.matches) { restore(); return; }
      const start = performance.now();
      const span = indices ? dur : (word.length - 1) * stagger + dur;
      if (!indices) fullScanUntil = start + span;
      let lastTick = -1;
      const targets = indices || cells.map((_, i) => i);
      function tick(now) {
        const elapsed = Math.max(0, now - start), step = Math.floor(elapsed / tickMs);
        const finished = elapsed >= span;
        if (step !== lastTick || finished) {
          lastTick = step;
          for (const i of targets) {
            if (word[i] === ' ' || word[i] === '·') continue;
            const age = indices ? elapsed : elapsed - i * stagger;
            const changing = age >= 0 && age < dur;
            cells[i].textContent = changing ? symbols[Math.floor(Math.random() * symbols.length)] : word[i];
            cells[i].classList.toggle('scrambling', changing);
          }
        }
        if (!finished) raf = requestAnimationFrame(tick);
        else { fullScanUntil = 0; restore(); }
      }
      tick(start);
    }

    function setWord(nextWord) {
      const formatted = nextWord.trim().toUpperCase();
      if (formatted === word) return;
      if (formatted.length !== word.length) {
        build(formatted);
        runIndices(null, duration);
        return;
      }
      const changed = [];
      for (let i = 0; i < formatted.length; i++) {
        if (formatted[i] !== word[i]) changed.push(i);
      }
      word = formatted;
      el.setAttribute('aria-label', word);
      if (performance.now() < fullScanUntil) return;
      if (changed.length && !document.documentElement.classList.contains('prelaunch-active')) {
        runIndices(changed, 140);
      } else {
        restore();
      }
    }

    build(word);
    return { run: () => runIndices(null, duration), setWord };
  }

  for (const el of document.querySelectorAll('nav > span')) {
    const ctrl = createScramble(el);
    el.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') ctrl.run(); });
  }

  // Telemetry cipher decode on top-left brand lockup + left outer-gutter vertical telemetry readouts
  const home = document.getElementById('home');
  const brandTitle = home?.querySelector('.brand-text strong');
  const brandSub = home?.querySelector('.brand-text small');
  const cipher = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#';
  const brandCtrls = (brandTitle && brandSub) ? [
    createScramble(brandTitle, { symbols: cipher, stagger: 42, duration: 240, tickMs: 45 }),
    createScramble(brandSub, { symbols: cipher, stagger: 24, duration: 210, tickMs: 45 }),
  ] : [];

  const sideSpans = Array.from(document.querySelectorAll('.side-readouts .side-readout > span'));
  const sideCipher = '0123456789ABCDEF°NWSE';
  const sideCtrls = sideSpans.map(span => {
    const isCountdown = span.id === 'countdownReadout';
    const ctrl = createScramble(span, {
      symbols: sideCipher,
      stagger: 28,
      duration: 200,
      tickMs: 45,
      dynamicTail: isCountdown ? 3 : 0,
    });
    if (isCountdown) {
      span.__scrambleSetWord = ctrl.setWord;
    }
    return ctrl;
  });

  let timers = [];
  function triggerTelemetryEntrance() {
    timers.forEach(clearTimeout);
    timers = [];
    if (brandCtrls.length === 2) {
      brandCtrls[0].run();
      timers.push(setTimeout(() => brandCtrls[1].run(), 110));
    }
    sideCtrls.forEach((ctrl, idx) => {
      timers.push(setTimeout(() => ctrl.run(), 90 + idx * 140));
    });
  }

  if (home) {
    home.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'touch' && brandCtrls.length === 2) {
        brandCtrls[0].run();
        setTimeout(() => brandCtrls[1].run(), 110);
      }
    });
    home.addEventListener('click', triggerTelemetryEntrance);
  }

  // Trigger telemetry re-sync pulse when scrolling to a new planet or every 11s
  window.__triggerSideTelemetryPulse = () => {
    if (document.hidden || document.documentElement.classList.contains('prelaunch-active')) return;
    sideCtrls.forEach((ctrl, idx) => {
      setTimeout(() => ctrl.run(), idx * 95);
    });
  };

  setInterval(() => {
    if (document.hidden || document.documentElement.classList.contains('prelaunch-active')) return;
    if (sideCtrls.length >= 4) {
      sideCtrls[2].run();
      setTimeout(() => sideCtrls[3].run(), 130);
    }
  }, 11000);

  if (document.documentElement.classList.contains('prelaunch-active')) {
    const obs = new MutationObserver(() => {
      if (!document.documentElement.classList.contains('prelaunch-active')) {
        obs.disconnect();
        setTimeout(triggerTelemetryEntrance, 120);
      }
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  } else {
    setTimeout(triggerTelemetryEntrance, 160);
  }
})();

// Magnetic Spring Pull
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const items = Array.from(
    document.querySelectorAll('.header-end .menu, #headerRegisterBtn, .social, #sound, nav > .scramble-item'),
    el => ({ el, x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0 })
  );
  let raf = 0, last = 0;
  function wake() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } }
  function step(now) {
    raf = 0;
    const dt = Math.min(1 / 30, Math.max(1 / 240, (now - last) / 1000));
    last = now;
    let moving = false;
    for (const q of items) {
      for (let j = 0; j < 3; j++) {
        const h = dt / 3;
        q.vx += (220 * (q.tx - q.x) - 26 * q.vx) * h;
        q.vy += (220 * (q.ty - q.y) - 26 * q.vy) * h;
        q.x += q.vx * h;
        q.y += q.vy * h;
      }
      if (Math.abs(q.x - q.tx) + Math.abs(q.y - q.ty) + Math.abs(q.vx) + Math.abs(q.vy) < 0.06) {
        q.x = q.tx; q.y = q.ty; q.vx = q.vy = 0;
      } else moving = true;
      q.el.style.translate = (q.x || q.y) ? `${q.x.toFixed(2)}px ${q.y.toFixed(2)}px` : '';
    }
    if (moving) raf = requestAnimationFrame(step);
  }
  function reset() { for (const q of items) { q.tx = q.ty = 0; } wake(); }
  function move(e) {
    if (e.pointerType === 'touch' || reduced.matches || document.querySelector('.hud-backdrop:not([hidden])')) {
      reset(); return;
    }
    let best = null, weight = 0, dx = 0, dy = 0;
    for (const q of items) {
      const b = q.el.getBoundingClientRect();
      if (!b.width || !b.height) continue;
      const x = e.clientX - (b.left + b.width / 2 - q.x);
      const y = e.clientY - (b.top + b.height / 2 - q.y);
      const d = Math.hypot(x, y), reach = Math.max(b.width, b.height) / 2 + 40;
      const w = Math.max(0, 1 - d / reach);
      if (w > weight) { best = q; weight = w; dx = x; dy = y; }
    }
    for (const q of items) q.tx = q.ty = 0;
    if (best) {
      const d = Math.hypot(dx, dy), pull = Math.min(11, d * 0.38) * Math.min(1, weight * 1.8), f = pull / Math.max(1, d);
      best.tx = dx * f; best.ty = dy * f;
    }
    wake();
  }
  window.addEventListener('pointermove', move, { passive: true });
  document.documentElement.addEventListener('pointerleave', reset);
  window.addEventListener('pointercancel', reset);
  window.addEventListener('blur', reset);
})();

// Bounded Comet Cursor Trail
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const SIZE = 288, C = SIZE / 2, LIFE = 310, LENGTH = 126, MAX = 42, SPARK_MAX = 36;
  const layer = document.createElement('canvas');
  layer.id = 'cometCursor'; layer.setAttribute('aria-hidden', 'true');
  const ctx = layer.getContext('2d');
  if (!ctx) return;
  document.body.appendChild(layer);

  let dpr = 1, points = [], sparks = [], head = null, raf = 0, active = false;
  function resize() {
    dpr = Math.min(2, Math.max(1, devicePixelRatio || 1));
    layer.width = layer.height = Math.round(SIZE * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (active) wake();
  }
  function wake() { if (!raf) raf = requestAnimationFrame(paint); }
  function clear() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0; active = false; head = null; points = []; sparks = [];
    document.documentElement.classList.remove('comet-active');
    ctx.clearRect(0, 0, SIZE, SIZE);
  }
  function move(e) {
    if (e.pointerType === 'touch' || reduced.matches) { clear(); return; }
    const now = performance.now(), x = e.clientX, y = e.clientY;
    if (!head || now - head.t > LIFE) { points = []; head = { x, y, t: now }; }
    else if (Math.hypot(x - head.x, y - head.y) > 0.25) {
      const prev = head, dist = Math.hypot(x - prev.x, y - prev.y);
      if (dist > 240) points = [];
      else {
        const steps = Math.min(24, Math.max(1, Math.ceil(dist / 6)));
        for (let j = 0; j < steps; j++) {
          const f = j / steps;
          points.push({ x: prev.x + (x - prev.x) * f, y: prev.y + (y - prev.y) * f, t: prev.t + (now - prev.t) * f });
        }
      }
      const count = Math.min(3, Math.max(1, Math.ceil(dist / 18)));
      for (let i = 0; i < count; i++) {
        const f = Math.random();
        sparks.push({
          x: prev.x + (x - prev.x) * f,
          y: prev.y + (y - prev.y) * f,
          vx: (Math.random() - 0.5) * 34,
          vy: (Math.random() - 0.5) * 34,
          t: now,
          life: 170 + Math.random() * 170,
          size: 0.6 + Math.random() * 1.1
        });
      }
      if (sparks.length > SPARK_MAX) sparks.splice(0, sparks.length - SPARK_MAX);
      head = { x, y, t: now };
      if (points.length > MAX) points.splice(0, points.length - MAX);
    }
    if (!active) { active = true; document.documentElement.classList.add('comet-active'); }
    layer.style.transform = `translate3d(${head.x - C}px,${head.y - C}px,0)`;
    wake();
  }
  function paint(now) {
    raf = 0;
    if (!active || !head) return;
    ctx.clearRect(0, 0, SIZE, SIZE);
    points = points.filter(p => now - p.t < LIFE);
    const path = [{ x: C, y: C, t: head.t, d: 0 }];
    let prev = head, total = 0;
    for (let i = points.length - 1; i >= 0; i--) {
      const p = points[i], dx = p.x - prev.x, dy = p.y - prev.y, dist = Math.hypot(dx, dy);
      if (dist < 0.05) continue;
      const left = LENGTH - total;
      if (left <= 0) break;
      const f = Math.min(1, left / dist);
      total += dist * f;
      path.push({ x: prev.x + dx * f - head.x + C, y: prev.y + dy * f - head.y + C, t: prev.t + (p.t - prev.t) * f, d: total });
      prev = p;
      if (f < 1) break;
    }
    const fade = Math.max(0, 1 - (now - head.t) / LIFE);
    if (path.length > 1 && fade > 0) {
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (let i = path.length - 1; i > 0; i--) {
        const a = path[i], b = path[i - 1], k = Math.max(0, 1 - (a.d + b.d) / 2 / LENGTH);
        const age = Math.max(0, 1 - (now - (a.t + b.t) / 2) / LIFE), strength = Math.pow(k, 1.15) * age * fade;
        if (strength < 0.005) continue;
        const ex = i === 1 ? b.x : (b.x + path[i - 2].x) / 2, ey = i === 1 ? b.y : (b.y + path[i - 2].y) / 2;
        const sx = i === path.length - 1 ? a.x : (a.x + b.x) / 2, sy = i === path.length - 1 ? a.y : (a.y + b.y) / 2;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(b.x, b.y, ex, ey);
        ctx.strokeStyle = `rgba(86,118,184,${strength * 0.16})`; ctx.lineWidth = 0.5 + 9 * k; ctx.stroke();
        ctx.strokeStyle = `rgba(146,205,255,${strength * 0.42})`; ctx.lineWidth = 0.4 + 4.3 * k; ctx.stroke();
        ctx.strokeStyle = `rgba(241,249,255,${strength * 0.92})`; ctx.lineWidth = 0.3 + 1.8 * k; ctx.stroke();
      }
    }
    sparks = sparks.filter(s => now - s.t < s.life);
    for (const s of sparks) {
      const age = (now - s.t) / s.life;
      const x = s.x + s.vx * age * 0.17 - head.x + C;
      const y = s.y + s.vy * age * 0.17 - head.y + C;
      ctx.globalAlpha = (1 - age) * 0.8;
      ctx.fillStyle = age < 0.5 ? '#eaf5ff' : '#9db9e8';
      ctx.beginPath();
      ctx.arc(x, y, s.size * (1 - age * 0.4), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    const halo = ctx.createRadialGradient(C, C, 0, C, C, 11);
    halo.addColorStop(0, 'rgba(255,255,255,.96)');
    halo.addColorStop(0.24, 'rgba(220,237,255,.70)');
    halo.addColorStop(0.52, 'rgba(120,156,225,.22)');
    halo.addColorStop(1, 'rgba(120,156,225,0)');
    ctx.fillStyle = halo; ctx.fillRect(C - 11, C - 11, 22, 22);
    ctx.fillStyle = '#f7fbff'; ctx.beginPath(); ctx.arc(C, C, 2.35, 0, Math.PI * 2); ctx.fill();
    if ((points.length && fade > 0) || sparks.length) wake();
    else points = [];
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', move, { passive: true });
  window.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') clear(); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', clear);
  window.addEventListener('blur', clear);
  document.addEventListener('visibilitychange', () => { if (document.hidden) clear(); });
})();

/* =========================================================
   MISSION AIRA A27 — INTERACTIVE HUD DRAWERS & REGISTRATION
   ========================================================= */
(() => {
  // 1. Compact Offline QR Code Matrix Generator (Byte Mode, Version 3, ECC-L)
  function generateQrSvg(text) {
    const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x; LOG[x] = i;
      x <<= 1; if (x & 256) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
    const gfMul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);

    function rsPoly(deg) {
      let p = [1];
      for (let i = 0; i < deg; i++) {
        const next = new Array(p.length + 1).fill(0);
        for (let j = 0; j < p.length; j++) {
          next[j] ^= p[j];
          next[j + 1] ^= gfMul(p[j], EXP[i]);
        }
        p = next;
      }
      return p;
    }

    function rsEncode(data, ecLen) {
      const gen = rsPoly(ecLen);
      const res = new Uint8Array(data.length + ecLen);
      res.set(data);
      for (let i = 0; i < data.length; i++) {
        const coef = res[i];
        if (coef !== 0) {
          for (let j = 0; j < gen.length; j++) res[i + j] ^= gfMul(gen[j], coef);
        }
      }
      return res.slice(data.length);
    }

    const rawBytes = new TextEncoder().encode(text);
    const VERSIONS = [
      { v: 1, size: 21, totalData: 19, blocks: [[19, 7]], aln: [] },
      { v: 2, size: 25, totalData: 34, blocks: [[34, 10]], aln: [6, 18] },
      { v: 3, size: 29, totalData: 55, blocks: [[55, 15]], aln: [6, 22] },
      { v: 4, size: 33, totalData: 80, blocks: [[80, 20]], aln: [6, 26] },
      { v: 5, size: 37, totalData: 108, blocks: [[108, 26]], aln: [6, 30] },
      { v: 6, size: 41, totalData: 136, blocks: [[68, 18], [68, 18]], aln: [6, 34] },
      { v: 7, size: 45, totalData: 156, blocks: [[78, 20], [78, 20]], aln: [6, 22, 38], verBits: 0x07c94 },
    ];
    const spec = VERSIONS.find(s => rawBytes.length <= s.totalData - 2) || VERSIONS[VERSIONS.length - 1];
    const bytes = rawBytes.slice(0, spec.totalData - 2);
    const { totalData, size } = spec;

    const bits = [];
    const pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
    pushBits(0b0100, 4);
    pushBits(bytes.length, 8);
    for (const b of bytes) pushBits(b, 8);
    pushBits(0, Math.min(4, totalData * 8 - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);
    const codewords = new Uint8Array(totalData);
    for (let i = 0; i < bits.length / 8; i++) {
      let v = 0; for (let b = 0; b < 8; b++) v = (v << 1) | bits[i * 8 + b];
      codewords[i] = v;
    }
    for (let i = bits.length / 8, k = 0; i < totalData; i++, k++) codewords[i] = k % 2 === 0 ? 0xec : 0x11;

    let offset = 0;
    const blockData = [], blockEc = [];
    for (const [dLen, eLen] of spec.blocks) {
      const slice = codewords.slice(offset, offset + dLen);
      offset += dLen;
      blockData.push(slice);
      blockEc.push(rsEncode(slice, eLen));
    }
    const allBits = [];
    const pushAll = (val, len) => { for (let i = len - 1; i >= 0; i--) allBits.push((val >> i) & 1); };
    const maxD = Math.max(...blockData.map(b => b.length));
    for (let i = 0; i < maxD; i++) {
      for (const bd of blockData) if (i < bd.length) pushAll(bd[i], 8);
    }
    const maxE = Math.max(...blockEc.map(b => b.length));
    for (let i = 0; i < maxE; i++) {
      for (const be of blockEc) if (i < be.length) pushAll(be[i], 8);
    }

    const baseMod = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
    const func = Array.from({ length: size }, () => new Uint8Array(size));
    function setFunc(r, c, v) { if (r >= 0 && r < size && c >= 0 && c < size) { baseMod[r][c] = v; func[r][c] = 1; } }
    function finder(r0, c0) {
      for (let r = -1; r <= 7; r++) for (let c = -1; c <= 7; c++) {
        const on = r >= 0 && r <= 6 && c >= 0 && c <= 6 && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
        setFunc(r0 + r, c0 + c, on ? 1 : 0);
      }
    }
    finder(0, 0); finder(0, size - 7); finder(size - 7, 0);
    for (let i = 8; i < size - 8; i++) { setFunc(6, i, i % 2 === 0 ? 1 : 0); setFunc(i, 6, i % 2 === 0 ? 1 : 0); }
    for (const ar of spec.aln) {
      for (const ac of spec.aln) {
        if ((ar === 6 && ac === 6) || (ar === 6 && ac === size - 7) || (ar === size - 7 && ac === 6)) continue;
        for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) {
          setFunc(ar + r, ac + c, (Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0)) ? 1 : 0);
        }
      }
    }
    setFunc(size - 8, 8, 1);
    for (let i = 0; i < 9; i++) { if (i !== 6) { setFunc(8, i, 0); setFunc(i, 8, 0); } }
    for (let i = 0; i < 8; i++) { setFunc(8, size - 1 - i, 0); setFunc(size - 1 - i, 8, 0); }
    if (spec.verBits) {
      for (let i = 0; i < 18; i++) {
        const b = (spec.verBits >> i) & 1;
        setFunc(size - 11 + (i % 3), Math.floor(i / 3), b);
        setFunc(Math.floor(i / 3), size - 11 + (i % 3), b);
      }
    }

    const MASKS = [
      (r, c) => (r + c) % 2 === 0,
      (r, c) => r % 2 === 0,
      (r, c) => c % 3 === 0,
      (r, c) => (r + c) % 3 === 0,
      (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
      (r, c) => ((r * c) % 2 + (r * c) % 3) === 0,
      (r, c) => (((r * c) % 2 + (r * c) % 3) % 2) === 0,
      (r, c) => (((r + c) % 2 + (r * c) % 3) % 2) === 0,
    ];
    const FMT_L = [0x77c4, 0x72f3, 0x7daa, 0x789d, 0x662f, 0x6318, 0x6c41, 0x6976];
    const scoreMatrix = (m) => {
      let pen = 0, dark = 0;
      for (let r = 0; r < size; r++) {
        let rr = 0, rc = 0, lr = -1, lc = -1;
        for (let c = 0; c < size; c++) {
          if (m[r][c]) dark++;
          if (m[r][c] === lr) rr++; else { if (rr >= 5) pen += 3 + (rr - 5); rr = 1; lr = m[r][c]; }
          if (m[c][r] === lc) rc++; else { if (rc >= 5) pen += 3 + (rc - 5); rc = 1; lc = m[c][r]; }
          if (r < size - 1 && c < size - 1 && m[r][c] === m[r][c + 1] && m[r][c] === m[r + 1][c] && m[r][c] === m[r + 1][c + 1]) pen += 3;
        }
        if (rr >= 5) pen += 3 + (rr - 5);
        if (rc >= 5) pen += 3 + (rc - 5);
      }
      pen += Math.floor(Math.abs(dark * 100 / (size * size) - 50) / 5) * 10;
      return pen;
    };

    let bestMod = null, bestPen = Infinity;
    for (let mi = 0; mi < 8; mi++) {
      const m = baseMod.map(row => new Int8Array(row));
      const maskFn = MASKS[mi];
      let bi = 0, up = true;
      for (let col = size - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        for (let i = 0; i < size; i++) {
          const r = up ? size - 1 - i : i;
          for (let dc = 0; dc < 2; dc++) {
            const c = col - dc;
            if (!func[r][c]) {
              const bit = bi < allBits.length ? allBits[bi++] : 0;
              m[r][c] = bit ^ (maskFn(r, c) ? 1 : 0);
            }
          }
        }
        up = !up;
      }
      const fmt = FMT_L[mi];
      for (let i = 0; i < 15; i++) {
        const bit = (fmt >> i) & 1;
        if (i < 6) m[i][8] = bit; else if (i < 8) m[i + 1][8] = bit; else m[size - 15 + i][8] = bit;
        if (i < 8) m[8][size - 1 - i] = bit; else if (i < 9) m[8][7] = bit; else m[8][14 - i] = bit;
      }
      const p = scoreMatrix(m);
      if (p < bestPen) { bestPen = p; bestMod = m; }
    }

    let rects = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (bestMod[r][c] === 1) rects += `<rect x="${c + 2}" y="${r + 2}" width="1" height="1"/>`;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size + 4} ${size + 4}" width="128" height="128" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#ffffff"/><g fill="#05070d">${rects}</g></svg>`;
  }

  // 3. Modal & Drawer Management
  const backdrops = {
    command: document.getElementById('commandBackdrop'),
    arenas: document.getElementById('arenasBackdrop'),
    briefing: document.getElementById('briefingBackdrop'),
    updates: document.getElementById('updatesBackdrop'),
    intel: document.getElementById('intelBackdrop'),
    desk: document.getElementById('deskBackdrop'),
    register: document.getElementById('registerBackdrop'),
    standby: document.getElementById('standbyBackdrop'),
    refVideo: document.getElementById('refVideoBackdrop'),
    verify: document.getElementById('verifyBackdrop'),
    social: document.getElementById('socialMediaBackdrop'),
  };

  const refVideoPlayer = document.getElementById('refVideoPlayer');
  const refVideoEmpty = document.getElementById('refVideoEmpty');
  const refVideoLoader = document.getElementById('refVideoLoader');
  const refVideoKicker = document.getElementById('refVideoKicker');
  const refVideoTitle = document.getElementById('refVideoTitle');
  const refVideoSpecText = document.getElementById('refVideoSpecText');
  const refVideoRulebookBtn = document.getElementById('refVideoRulebookBtn');
  const REF_VIDEO_CONFIG = {
    autonomous: {
      kicker: 'COMPETITION 01 · AUTONOMOUS ROBOTICS',
      title: 'COMET CHASE · REFERENCE VIDEO',
      specs: '7 × 14 ft autonomous line-following track · 11 debris triggering stations · 3 orbits · 5 min run.',
      rulebook: './assets/comet-chase-rulebook.pdf?v=2',
      rulebookLabel: 'Open Comet Chase Rulebook PDF ↗',
      src: './assets/comet-chase-reference.mp4',
    },
    robo_football: {
      kicker: 'COMPETITION 02 · ROBO FOOTBALL',
      title: 'GALACTIC GOAL · REFERENCE VIDEO',
      specs: '9 × 5 ft soccer arena · 1 vs 1 wireless robot match · 4 min game · 5-goal penalty shootout.',
      rulebook: './assets/galactic-goal-rulebook.pdf?v=2',
      rulebookLabel: 'Open Galactic Goal Rulebook PDF ↗',
      src: './assets/galactic-goal-reference.mp4',
    },
  };

  let stopQrScanner = () => { };
  let stopStandbyClock = () => { };

  const idPreviewOverlay = document.getElementById('idPreviewOverlay');
  const idPreviewHeading = document.getElementById('idPreviewHeading');
  const idPreviewStage = document.getElementById('idPreviewStage');
  const idPreviewCloseBtn = document.getElementById('idPreviewCloseBtn');
  const idPreviewBackBtn = document.getElementById('idPreviewBackBtn');
  const idPreviewFlipBtn = document.getElementById('idPreviewFlipBtn');
  let stopIdCard3D = () => { };

  const feeBreakdownOverlay = document.getElementById('feeBreakdownOverlay');
  const feeBreakdownStage = document.getElementById('feeBreakdownStage');
  const feeBreakdownCloseBtn = document.getElementById('feeBreakdownCloseBtn');

  const paymentQrOverlay = document.getElementById('paymentQrOverlay');
  const paymentQrStage = document.getElementById('paymentQrStage');
  const paymentQrCloseBtn = document.getElementById('paymentQrCloseBtn');

  const launchConfirmOverlay = document.getElementById('launchConfirmOverlay');
  const launchConfirmStage = document.getElementById('launchConfirmStage');

  function closeIdPreview() {
    stopIdCard3D();
    if (idPreviewOverlay) idPreviewOverlay.hidden = true;
  }
  function closeFeeBreakdown() {
    if (feeBreakdownOverlay) feeBreakdownOverlay.hidden = true;
  }
  function closePaymentQr() {
    if (paymentQrOverlay) paymentQrOverlay.hidden = true;
  }
  function closeLaunchConfirm() {
    if (launchConfirmOverlay) launchConfirmOverlay.hidden = true;
  }
  function redirectHomeFromLaunch() {
    closeAllModals();
    const introOverlay = document.getElementById('launchOverlay');
    if (introOverlay) introOverlay.hidden = true;
    if (window.__astral?.setTechTeamMode) window.__astral.setTechTeamMode(false);
    if (window.__astral?.warpToChapter) window.__astral.warpToChapter(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  idPreviewCloseBtn?.addEventListener('click', closeIdPreview);
  idPreviewBackBtn?.addEventListener('click', closeIdPreview);
  feeBreakdownCloseBtn?.addEventListener('click', closeFeeBreakdown);
  feeBreakdownOverlay?.addEventListener('mousedown', e => {
    if (e.target === feeBreakdownOverlay) closeFeeBreakdown();
  });
  paymentQrCloseBtn?.addEventListener('click', closePaymentQr);
  paymentQrOverlay?.addEventListener('mousedown', e => {
    if (e.target === paymentQrOverlay) closePaymentQr();
  });
  launchConfirmOverlay?.addEventListener('click', redirectHomeFromLaunch);

  function closeAllModals() {
    closeIdPreview();
    closeFeeBreakdown();
    closePaymentQr();
    closeLaunchConfirm();
    stopQrScanner();
    stopStandbyClock();
    if (refVideoPlayer && !refVideoPlayer.paused) refVideoPlayer.pause();
    Object.values(backdrops).forEach(b => {
      if (b) {
        b.hidden = true;
        b.style.display = '';
      }
    });
    document.body.style.overflow = '';
  }
  Object.values(backdrops).forEach(b => { if (b) b.hidden = true; }); document.body.style.overflow = '';
  function openModal(key) {
    closeAllModals();
    if (backdrops[key]) backdrops[key].hidden = false;
  }

  document.querySelectorAll('[data-close-modal]').forEach(btn => btn.addEventListener('click', closeAllModals));
  Object.values(backdrops).forEach(b => {
    if (!b) return;
    b.addEventListener('mousedown', e => { if (e.target === b) closeAllModals(); });
  });
  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (launchConfirmOverlay && !launchConfirmOverlay.hidden) { redirectHomeFromLaunch(); return; }
    if (paymentQrOverlay && !paymentQrOverlay.hidden) { closePaymentQr(); return; }
    if (feeBreakdownOverlay && !feeBreakdownOverlay.hidden) { closeFeeBreakdown(); return; }
    if (idPreviewOverlay && !idPreviewOverlay.hidden) { closeIdPreview(); return; }
    const anyModalOpen = Object.values(backdrops).some(b => b && !b.hidden);
    if (anyModalOpen) closeAllModals();
    else if (window.__astral?.techTeamMode) window.__astral.setTechTeamMode(false);
  });

  // Command Chapters List
  const cmdChapters = document.getElementById('cmdChapters');
  if (window.__astral && cmdChapters) {
    window.__astral.chapters.forEach((name, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cmd-chap-btn';
      b.textContent = name;
      b.addEventListener('click', () => {
        Object.values(backdrops).forEach(b => { if (b) b.hidden = true; }); document.body.style.overflow = '';
        window.__astral.warpToChapter(idx);
      });
      cmdChapters.appendChild(b);
    });
  }

  // Arenas Render (Comet Chase & Galactic Goal)
  const arenaCards = document.getElementById('arenaCards');
  arenaCards.innerHTML = CATEGORIES.map(c => `
    <article class="arena-card">
      <div class="arena-media">
        <img src="${c.image}" alt="${c.title} — ${c.subtitle}" />
        <span class="arena-tag">${c.tag}</span>
        <span class="arena-no">${c.no}<span>/</span></span>
      </div>
      <div class="arena-body">
        <div class="arena-head">
          <div>
            <h3>${c.title}</h3>
            <p class="arena-subtitle">${c.subtitle}</p>
          </div>
          <div class="arena-fee"><strong>₹${c.fee}</strong><small>per member</small></div>
        </div>
        <div class="arena-prizes">
          ${c.prizes.map(p => `<div><small>${p.place}</small><strong>${p.amount}</strong></div>`).join('')}
        </div>
        <div class="arena-specs">
          ${c.specs.map(([k, v]) => `<div class="arena-spec"><span>${k}</span><strong>${v}</strong></div>`).join('')}
        </div>
        <ol class="arena-rules">
          ${c.rules.map((r, i) => `<li><span>R0${i + 1}</span>${r}</li>`).join('')}
        </ol>
        <div class="arena-card-actions">
          <button type="button" class="hud-btn-primary" data-reg-cat="${c.id}">${c.cta} →</button>
          <a class="hud-btn-ghost" href="${c.rulebook}" target="_blank" rel="noopener noreferrer">Rulebook PDF ↗</a>
        </div>
      </div>
    </article>
  `).join('');

  arenaCards.querySelectorAll('[data-reg-cat]').forEach(btn => {
    btn.addEventListener('click', () => openRegistration(btn.dataset.regCat));
  });

  // FAQ Render with Search & Expand/Collapse All
  const faqList = document.getElementById('faqList');
  const faqSearchInput = document.getElementById('faqSearchInput');
  const faqToggleAllBtn = document.getElementById('faqToggleAllBtn');
  let allExpanded = false;

  function renderFaqs(query = '') {
    const q = query.trim().toLowerCase();
    const filtered = FAQS.map((item, idx) => ({ ...item, idx }))
      .filter(item => !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q));

    if (!filtered.length) {
      faqList.innerHTML = `<div class="hud-card faq-empty">No matching questions for <strong>"${query}"</strong>. Check the <a href="./assets/guidelines.pdf?v=2" target="_blank" rel="noopener noreferrer">Schedule &amp; Guidelines PDF ↗</a> or reach out via Contact.</div>`;
      return;
    }

    faqList.innerHTML = filtered.map((item, visibleIdx) => {
      const isOpen = allExpanded || Boolean(q) || visibleIdx === 0;
      const num = String(item.idx + 1).padStart(2, '0');
      return `
        <div class="faq-item ${isOpen ? 'open' : ''}">
          <button type="button" class="faq-q" aria-expanded="${isOpen}">
            <span class="faq-q-title"><span class="q-no">Q${num}</span><span>${item.q}</span></span>
            <span class="faq-icon" aria-hidden="true">${isOpen ? '−' : '+'}</span>
          </button>
          <div class="faq-a">${item.a}</div>
        </div>
      `;
    }).join('');

    faqList.querySelectorAll('.faq-q').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const open = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
        const icon = btn.querySelector('.faq-icon');
        if (icon) icon.textContent = open ? '−' : '+';
      });
    });
  }

  renderFaqs();
  if (faqSearchInput) {
    faqSearchInput.addEventListener('input', e => renderFaqs(e.target.value));
  }
  if (faqToggleAllBtn) {
    faqToggleAllBtn.addEventListener('click', () => {
      allExpanded = !allExpanded;
      faqToggleAllBtn.textContent = allExpanded ? 'Collapse All' : 'Expand All';
      renderFaqs(faqSearchInput ? faqSearchInput.value : '');
    });
  }

  // Contact Directory & Form
  const deskChannels = document.getElementById('deskChannels');
  deskChannels.innerHTML = CONTACT_DIRECTORY.map(grp => `
    <div class="hud-card desk-channel">
      <div>
        <span class="hud-no">${grp.group}</span>
        <div class="desk-dir-lines">
          ${grp.entries.map(p => `<div><strong>${p.name}</strong> – <a href="tel:${p.phone.replace(/\s+/g, '')}">${p.phone}</a></div>`).join('')}
          ${grp.email ? `<div>Email: <a href="mailto:${grp.email}">${grp.email}</a></div>` : ''}
        </div>
      </div>
      ${grp.email ? `<button type="button" class="hud-btn-ghost" data-copy="${grp.email}">Copy</button>` : ''}
    </div>
  `).join('');
  deskChannels.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(btn.dataset.copy); } catch { }
      window.__flash(`Copied ${btn.dataset.copy}`);
    });
  });

  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    if (!fd.get('name').trim() || !fd.get('email').trim() || !fd.get('message').trim()) {
      window.__flash('Fill in name, email, and message');
      return;
    }
    document.getElementById('contactStatus').textContent = '✓ LOGGED · RESPONSE WITHIN 24H';
    window.__flash('Message transmitted to Mission AIRA A27 desk');
    e.target.reset();
  });

  // 4. Multi-Step Team Registration & Google Sheets/Drive Sync
  // Paste your deployed Google Apps Script Web App URL here to enable Google Sheets + Drive storage:
  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzKKkpXFvflmrWRsCicJCDyDfabnIdufOaiiXr7EUX31JALkptgI_WbxRlesaQY2CPb/exec';

  const ORBIT_RINGS_HTML = `<div class="orbit-ring"></div><div class="orbit-ring"></div><div class="orbit-ring"></div><span class="orbit-core-dot"></span>`;
  const renderOrbitLoader = (label = 'Loading...', sizeClass = '') => `
    <div class="orbit-loader-wrap" role="status" aria-live="polite">
      <div class="orbit-loader ${sizeClass}" aria-hidden="true">${ORBIT_RINGS_HTML}</div>
      ${label ? `<span class="orbit-loader-label">${escHtml(label)}</span>` : ''}
    </div>`;
  const setBtnOrbitLoading = (btn, label) => {
    if (!btn) return;
    btn.classList.add('reg-btn-loading');
    btn.innerHTML = `<span class="orbit-loader orbit-loader-xs" aria-hidden="true">${ORBIT_RINGS_HTML}</span><span>${escHtml(label)}</span>`;
  };
  const clearBtnOrbitLoading = (btn, text) => {
    if (!btn) return;
    btn.classList.remove('reg-btn-loading');
    btn.textContent = text;
  };

  const EMPTY_REG = () => ({
    category: '',
    team_name: '',
    college: '',
    city: '',
    state: '',
    contact_email: '',
    lead_name: '',
    lead_aadhaar: '',
    lead_phone: '',
    lead_food: '',
    lead_accommodation: '',
    lead_gender: '',
    lead_tshirt: '',
    lead_photo: '',
    members: [
      { name: '', contact: '', aadhaar: '', food: '', accommodation: '', gender: '', tshirt: '', photo: '' },
      { name: '', contact: '', aadhaar: '', food: '', accommodation: '', gender: '', tshirt: '', photo: '' }
    ],
    hasMentor: false,
    mentor_name: '',
    mentor_phone: '',
    mentor_email: '',
    mentor_designation: '',
    mentor_accommodation: '',
    mentor_gender: '',
    mentor_college_id_proof: '',
    mentor_college_id_name: '',
    pay_account_holder: '',
    pay_bank_name: '',
    pay_tx_date: '',
    pay_tx_amount: '',
    pay_utr: '',
    pay_proof: '',
    pay_proof_name: '',
    protocolRead: false,
    consent: false,
  });

  let regStep = 0;
  let regForm = EMPTY_REG();
  let regErrors = {};
  let regEditingId = null;

  const regBody = document.getElementById('regBody');
  const regFeeLabel = document.getElementById('regFeeLabel');
  const regFeeTrigger = document.getElementById('regFeeTrigger');
  const regBackBtn = document.getElementById('regBackBtn');
  const regNextBtn = document.getElementById('regNextBtn');
  const regFooter = document.getElementById('regFooter');
  const regModalTitle = document.getElementById('regModalTitle');
  const ACCOM_FEE_PER_PERSON = 250;

  function computeFeeBreakdown(data) {
    const cat = CATEGORIES.find(c => c.id === data.category) || null;
    const perMemberReg = cat ? cat.fee : 0;
    const squad = [
      {
        label: 'MEMBER 1 · TEAM LEAD',
        name: (data.lead_name || '').trim() || 'Team Lead',
        accommodation: data.lead_accommodation || 'no',
      },
      ...(data.members || []).map((m, idx) => ({
        label: `MEMBER ${idx + 2}`,
        name: (m.name || '').trim() || `Member ${idx + 2}`,
        accommodation: m.accommodation || 'no',
      })),
    ];
    const items = squad.map(m => {
      const accomSelected = m.accommodation === 'yes';
      const accomFee = accomSelected ? ACCOM_FEE_PER_PERSON : 0;
      return {
        ...m,
        regFee: perMemberReg,
        accomSelected,
        accomFee,
        subtotal: perMemberReg + accomFee,
      };
    });
    const mentorAccom = Boolean(data.hasMentor && data.mentor_accommodation === 'yes');
    const mentorAccomFee = mentorAccom ? ACCOM_FEE_PER_PERSON : 0;
    const regTotal = items.reduce((sum, it) => sum + it.regFee, 0);
    const accomCount = items.filter(it => it.accomSelected).length + (mentorAccom ? 1 : 0);
    const accomTotal = items.reduce((sum, it) => sum + it.accomFee, 0) + mentorAccomFee;
    const payableTotal = regTotal + accomTotal;
    return { cat, perMemberReg, items, mentorAccom, mentorAccomFee, count: items.length, regTotal, accomCount, accomTotal, payableTotal };
  }

  function openFeeBreakdown(data = regForm) {
    if (!feeBreakdownOverlay || !feeBreakdownStage) return;
    const bd = computeFeeBreakdown(data);
    feeBreakdownStage.innerHTML = `
      <div class="bill-head">
        <strong>Fee Summary</strong>
      </div>
      <div class="bill-body">
        <div class="bill-row">
          <div>
            <span class="bill-row-title">Registration total</span>
            <span class="bill-row-sub">${bd.count} participants (${bd.cat ? `${bd.cat.title} · ₹${bd.perMemberReg.toLocaleString('en-IN')} each` : 'Select arena category'})</span>
          </div>
          <span class="bill-amt">₹${bd.regTotal.toLocaleString('en-IN')}</span>
        </div>
        <div class="bill-row">
          <div>
            <span class="bill-row-title bill-row-dashed">Accommodation fee</span>
            <span class="bill-row-sub">${bd.accomCount ? `${bd.accomCount} selected × ₹${ACCOM_FEE_PER_PERSON} (incl. meals on arrival)` : 'Not opted for any member'}</span>
          </div>
          <span class="bill-amt">₹${bd.accomTotal.toLocaleString('en-IN')}</span>
        </div>
        <div class="bill-members">
          ${bd.items.map(it => `
            <div class="bill-member-item">
              <div>
                <strong>${escHtml(it.name)} (${it.label === 'MEMBER 1 · TEAM LEAD' ? 'Team Lead' : it.label.replace('MEMBER ', 'M')})</strong>
                <small>Reg ₹${it.regFee.toLocaleString('en-IN')}${it.accomSelected ? ` + Accom ₹${it.accomFee}` : ' · No Accom'}</small>
              </div>
              <span>₹${it.subtotal.toLocaleString('en-IN')}</span>
            </div>
          `).join('')}
          ${bd.mentorAccom ? `
            <div class="bill-member-item">
              <div>
                <strong>${escHtml((data.mentor_name || '').trim() || 'Faculty Mentor')} (Mentor)</strong>
                <small>Accom ₹${bd.mentorAccomFee}</small>
              </div>
              <span>₹${bd.mentorAccomFee.toLocaleString('en-IN')}</span>
            </div>
          ` : ''}
        </div>
        <div class="bill-divider"></div>
        <div class="bill-row">
          <span class="bill-row-title">Grand Total</span>
          <span class="bill-amt">₹${bd.payableTotal.toLocaleString('en-IN')}</span>
        </div>
        <div class="bill-total-row">
          <span>To pay</span>
          <span>₹${bd.payableTotal.toLocaleString('en-IN')}</span>
        </div>
      </div>
      <div class="bill-ribbon">
        Includes Team Lead &amp; all members (${bd.count} total)
      </div>
    `;
    feeBreakdownOverlay.hidden = false;
  }

  regFeeTrigger?.addEventListener('click', () => openFeeBreakdown(regForm));

  function openPaymentQrModal(data = regForm) {
    if (!paymentQrOverlay || !paymentQrStage) return;
    const bd = computeFeeBreakdown(data);
    const payeeVpa = 'suguna.chinnam88-1@okicici';
    const payeeName = 'suguna chinnam';
    const exactAmt = bd.payableTotal > 0 ? bd.payableTotal.toFixed(2) : '';
    const upiQuery = [
      `pa=${payeeVpa}`,
      `pn=${encodeURIComponent(payeeName)}`,
      ...(exactAmt ? [`am=${exactAmt}`] : []),
      'cu=INR',
      `tn=${encodeURIComponent('MISSION AIRA A27')}`,
    ].join('&');
    const upiUri = `upi://pay?${upiQuery}`;

    paymentQrStage.innerHTML = `
      <div class="bill-head" style="display:flex;align-items:center;justify-content:space-between;gap:10px">
        <strong>UPI Payment QR</strong>
        <span class="pay-qr-amt">Pay ₹${bd.payableTotal.toLocaleString('en-IN')}</span>
      </div>
      <div class="pay-qr-body">
        <div class="pay-qr-card">
          <div class="pay-qr-payee">
            <span class="pay-qr-avatar" aria-hidden="true">S</span>
            <strong>${payeeName}</strong>
          </div>
          <div class="pay-qr-frame">${generateQrSvg(upiUri)}</div>
          <div class="pay-qr-upi">UPI ID: <code>${payeeVpa}</code></div>
          <div class="pay-qr-scan-note">Scan with any UPI app · Exact ₹${bd.payableTotal.toLocaleString('en-IN')} pre-filled</div>
        </div>
        <button type="button" class="pay-qr-done" id="paymentQrNextBtn">${regStep === 1 ? 'Continue the Mission' : 'Close'}</button>
      </div>
    `;
    document.getElementById('paymentQrNextBtn')?.addEventListener('click', () => {
      closePaymentQr();
      if (regStep === 1) {
        regStep = 2;
        renderRegistration();
        if (regBody) regBody.scrollTop = 0;
      }
    });
    paymentQrOverlay.hidden = false;
  }

  function openLaunchConfirmModal() {
    if (!launchConfirmOverlay || !launchConfirmStage) return;
    launchConfirmStage.innerHTML = `
      <div class="launch-earth-stage" aria-hidden="true">
        <svg class="launch-earth-svg" viewBox="0 0 320 136" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="earthGlowGrad" cx="50%" cy="20%" r="75%">
              <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.95"/>
              <stop offset="38%" stop-color="#0284c7"/>
              <stop offset="100%" stop-color="#07224d"/>
            </radialGradient>
            <linearGradient id="flameGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fef08a"/>
              <stop offset="50%" stop-color="#fb923c"/>
              <stop offset="100%" stop-color="#ef4444" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <g class="launch-star-streak">
            <circle cx="38" cy="24" r="1.2" fill="#e0f2fe"/>
            <circle cx="82" cy="46" r="1.0" fill="#bae6fd"/>
            <circle cx="122" cy="18" r="1.4" fill="#ffffff"/>
            <circle cx="204" cy="22" r="1.3" fill="#e0f2fe"/>
            <circle cx="248" cy="52" r="1.1" fill="#7dd3fc"/>
            <circle cx="286" cy="28" r="1.4" fill="#ffffff"/>
            <circle cx="62" cy="76" r="0.9" fill="#93c5fd"/>
            <circle cx="268" cy="84" r="1.0" fill="#bae6fd"/>
          </g>
          <g class="launch-earth-globe">
            <circle cx="150" cy="186" r="96" fill="rgba(56,189,248,0.22)"/>
            <circle cx="150" cy="186" r="88" fill="url(#earthGlowGrad)" stroke="rgba(125,211,252,0.65)" stroke-width="1.5"/>
            <path d="M98 118c16-6 36-3 46 8 6 7 2 18-10 20-14 2-32-4-40-14-3-4-2-11 4-14Z" fill="#22c55e" fill-opacity="0.45"/>
            <path d="M174 114c18 2 32 14 34 25-12 5-28 2-38-7-7-7-5-19 4-18Z" fill="#22c55e" fill-opacity="0.42"/>
          </g>
          <g class="launch-smoke" opacity="0.65">
            <circle cx="148" cy="100" r="10" fill="#cbd5e1"/>
            <circle cx="136" cy="104" r="8" fill="#94a3b8"/>
            <circle cx="160" cy="105" r="9" fill="#e2e8f0"/>
          </g>
          <g class="launch-ship-group">
            <path class="launch-flame" d="M145 78 L155 78 L150 105 Z" fill="url(#flameGrad)"/>
            <path d="M150 38 C156 46 158 58 156 72 L144 72 C142 58 144 46 150 38 Z" fill="#f8fafc"/>
            <path d="M150 38 C153 42 155 46 155 49 L145 49 C145 46 147 42 150 38 Z" fill="#38bdf8"/>
            <circle cx="150" cy="56" r="3" fill="#0284c7" stroke="#bae6fd" stroke-width="1"/>
            <path d="M144 63 L137 74 L144 72 Z" fill="#38bdf8"/>
            <path d="M156 63 L163 74 L156 72 Z" fill="#38bdf8"/>
            <rect x="146" y="72" width="8" height="4" rx="1" fill="#64748b"/>
          </g>
        </svg>
      </div>
      <h3>You're Cleared for Launch!</h3>
      <p>Your registration has been successfully transmitted and confirmed.</p>
      <p>Further mission details and event updates will be sent to your registered email address within the next 48 hours.</p>
      <span class="launch-cleared-orbit">Stay Tuned. See You in Orbit!</span>
      <button type="button" class="hud-btn-primary" id="launchConfirmPassBtn" style="width:100%">Back to Space</button>
    `;
    document.getElementById('launchConfirmPassBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      redirectHomeFromLaunch();
    });
    launchConfirmOverlay.hidden = false;
  }

  async function compressPaymentProof(file) {
    const img = await loadImageFromFile(file);
    const maxDim = 760;
    const iw = img.naturalWidth || maxDim;
    const ih = img.naturalHeight || maxDim;
    const scale = Math.min(1, maxDim / Math.max(iw, ih));
    const w = Math.max(1, Math.round(iw * scale));
    const h = Math.max(1, Math.round(ih * scale));
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d');
    if (!g) throw new Error('Canvas unavailable');
    g.drawImage(img, 0, 0, w, h);
    return c.toDataURL('image/jpeg', 0.8);
  }

  const cleanPhone = (v = '') => v.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
  const cleanAadhaar = (v = '') => v.replace(/\D/g, '').slice(0, 12);
  const formatAadhaar = (v = '') => cleanAadhaar(v).replace(/(\d{4})(?=\d)/g, '$1 ');
  const countFoodPrefs = (f) => {
    const all = [f.lead_food, ...(f.members || []).map(m => m.food)];
    const veg = all.filter(x => x === 'veg').length;
    const nonVeg = all.filter(x => x === 'non-veg').length;
    return `${veg} Veg · ${nonVeg} Non-Veg`;
  };
  const countAccomPrefs = (f) => {
    const all = [f.lead_accommodation, ...(f.members || []).map(m => m.accommodation)];
    const yesCount = all.filter(x => x === 'yes').length;
    return yesCount ? `${yesCount}/${all.length} Required` : 'No';
  };
  let personSegmenterPromise = null;
  function getPersonSegmenter() {
    if (!personSegmenterPromise) {
      personSegmenterPromise = (async () => {
        try {
          const vision = await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs');
          const fileset = await vision.FilesetResolver.forVisionTasks(
            'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
          );
          return await vision.ImageSegmenter.createFromOptions(fileset, {
            baseOptions: {
              modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/1/selfie_segmenter.tflite',
              delegate: 'CPU',
            },
            runningMode: 'IMAGE',
            outputCategoryMask: false,
            outputConfidenceMasks: true,
          });
        } catch {
          return null;
        }
      })();
    }
    return personSegmenterPromise;
  }

  function loadImageFromFile(file) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('Please select a valid image file'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Failed to read image'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Invalid image format'));
        img.onload = () => resolve(img);
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });
  }

  function extractAlphaViaFallback(srcCanvas) {
    const w = srcCanvas.width, h = srcCanvas.height;
    const ctx = srcCanvas.getContext('2d');
    const data = ctx.getImageData(0, 0, w, h).data;
    const samples = [];
    for (let x = 0; x < w; x += 6) {
      const i = x * 4;
      if (data[i + 3] > 200) samples.push([data[i], data[i + 1], data[i + 2]]);
    }
    for (let y = 0; y < Math.floor(h * 0.72); y += 6) {
      for (const x of [2, w - 3]) {
        const i = (y * w + x) * 4;
        if (data[i + 3] > 200) samples.push([data[i], data[i + 1], data[i + 2]]);
      }
    }
    if (!samples.length) return null;
    const bg = samples.reduce((acc, c) => [acc[0] + c[0], acc[1] + c[1], acc[2] + c[2]], [0, 0, 0])
      .map(v => v / samples.length);
    const dists = samples.map(c => Math.hypot(c[0] - bg[0], c[1] - bg[1], c[2] - bg[2]));
    const avgDist = dists.reduce((a, b) => a + b, 0) / dists.length;
    const bgThresh = Math.max(26, avgDist * 2.1 + 14);

    const alpha = new Float32Array(w * h);
    const visited = new Uint8Array(w * h);
    const queue = new Int32Array(w * h);
    let qh = 0, qt = 0;
    const pushIfBg = (x, y) => {
      if (x < 0 || y < 0 || x >= w || y >= h) return;
      const idx = y * w + x;
      if (visited[idx]) return;
      const nx = (x / w - 0.5) * 2;
      const ny = (y / h - 0.56) * 2;
      if (nx * nx / 0.22 + ny * ny / 0.42 < 1.0) return;
      const p = idx * 4;
      const d = Math.hypot(data[p] - bg[0], data[p + 1] - bg[1], data[p + 2] - bg[2]);
      if (data[p + 3] < 40 || d < bgThresh) {
        visited[idx] = 1;
        queue[qt++] = idx;
      }
    };
    for (let x = 0; x < w; x++) { pushIfBg(x, 0); pushIfBg(x, 1); }
    for (let y = 0; y < h; y++) { pushIfBg(0, y); pushIfBg(w - 1, y); }
    while (qh < qt) {
      const idx = queue[qh++];
      const x = idx % w, y = (idx / w) | 0;
      pushIfBg(x + 1, y); pushIfBg(x - 1, y);
      pushIfBg(x, y + 1); pushIfBg(x, y - 1);
    }
    for (let i = 0; i < w * h; i++) alpha[i] = visited[i] ? 0 : 1;
    return alpha;
  }

  async function extractPersonAlphaMask(srcCanvas) {
    const w = srcCanvas.width, h = srcCanvas.height;
    const segmenter = await getPersonSegmenter();
    if (segmenter) {
      try {
        const result = segmenter.segment(srcCanvas);
        const maskObj = result?.confidenceMasks?.[0];
        if (maskObj) {
          const mw = maskObj.width, mh = maskObj.height;
          const raw = maskObj.getAsFloat32Array();
          const out = new Float32Array(w * h);
          let fgCount = 0;
          for (let y = 0; y < h; y++) {
            const fy = (y / Math.max(1, h - 1)) * (mh - 1);
            const y0 = Math.floor(fy), y1 = Math.min(mh - 1, y0 + 1), wy = fy - y0;
            for (let x = 0; x < w; x++) {
              const fx = (x / Math.max(1, w - 1)) * (mw - 1);
              const x0 = Math.floor(fx), x1 = Math.min(mw - 1, x0 + 1), wx = fx - x0;
              const c00 = raw[y0 * mw + x0], c10 = raw[y0 * mw + x1];
              const c01 = raw[y1 * mw + x0], c11 = raw[y1 * mw + x1];
              const conf = (c00 * (1 - wx) + c10 * wx) * (1 - wy) + (c01 * (1 - wx) + c11 * wx) * wy;
              const t = Math.max(0, Math.min(1, (conf - 0.44) / 0.30));
              const sm = t * t * (3 - 2 * t);
              out[y * w + x] = sm;
              if (sm > 0.5) fgCount++;
            }
          }
          try { result.close(); } catch { }
          const ratio = fgCount / (w * h);
          if (ratio > 0.03 && ratio < 0.96) return out;
        }
      } catch { }
    }
    return extractAlphaViaFallback(srcCanvas);
  }

  function renderCutoutWithWhiteBorder(srcCanvas, alphaMask) {
    const w = srcCanvas.width, h = srcCanvas.height;
    const cutCanvas = document.createElement('canvas');
    cutCanvas.width = w; cutCanvas.height = h;
    const cutCtx = cutCanvas.getContext('2d');
    const srcImg = srcCanvas.getContext('2d').getImageData(0, 0, w, h);
    const px = srcImg.data;

    if (alphaMask) {
      for (let i = 0; i < w * h; i++) {
        px[i * 4 + 3] = Math.round(px[i * 4 + 3] * alphaMask[i]);
      }
    }

    // Isolate main person silhouette to discard floating background specks
    const visited = new Uint8Array(w * h);
    const keepMask = new Uint8Array(w * h);
    const stack = new Int32Array(w * h);
    let bestPixels = null;
    for (let i = 0; i < w * h; i++) {
      if (visited[i] || px[i * 4 + 3] <= 95) continue;
      let sp = 0;
      stack[sp++] = i;
      visited[i] = 1;
      const comp = [];
      while (sp > 0) {
        const cur = stack[--sp];
        comp.push(cur);
        const cx = cur % w, cy = (cur / w) | 0;
        if (cx + 1 < w && !visited[cur + 1] && px[(cur + 1) * 4 + 3] > 95) { visited[cur + 1] = 1; stack[sp++] = cur + 1; }
        if (cx > 0 && !visited[cur - 1] && px[(cur - 1) * 4 + 3] > 95) { visited[cur - 1] = 1; stack[sp++] = cur - 1; }
        if (cy + 1 < h && !visited[cur + w] && px[(cur + w) * 4 + 3] > 95) { visited[cur + w] = 1; stack[sp++] = cur + w; }
        if (cy > 0 && !visited[cur - w] && px[(cur - w) * 4 + 3] > 95) { visited[cur - w] = 1; stack[sp++] = cur - w; }
      }
      if (!bestPixels || comp.length > bestPixels.length) bestPixels = comp;
    }
    if (bestPixels && bestPixels.length > 200) {
      for (let j = 0; j < bestPixels.length; j++) keepMask[bestPixels[j]] = 1;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const idx = y * w + x;
          if (keepMask[idx]) continue;
          let nearMain = false;
          for (let dy = -3; dy <= 3 && !nearMain; dy++) {
            const ny = y + dy;
            if (ny < 0 || ny >= h) continue;
            for (let dx = -3; dx <= 3; dx++) {
              const nx = x + dx;
              if (nx >= 0 && nx < w && keepMask[ny * w + nx]) { nearMain = true; break; }
            }
          }
          if (!nearMain) px[idx * 4 + 3] = 0;
        }
      }
    }

    let minX = w, minY = h, maxX = -1, maxY = -1;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (px[(y * w + x) * 4 + 3] > 110) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    cutCtx.putImageData(srcImg, 0, 0);

    // Anchor head top near y=20px and reserve margin >= border radius so the sticker border never clips
    const padX = 20, padTop = 20, padBottom = 18;
    const framed = document.createElement('canvas');
    framed.width = w; framed.height = h;
    const fCtx = framed.getContext('2d');
    fCtx.save();
    fCtx.beginPath();
    fCtx.rect(18, padTop, w - 36, h - padTop - padBottom);
    fCtx.clip();
    if (maxX > minX && maxY > minY) {
      const bw = maxX - minX + 1, bh = maxY - minY + 1;
      const usedBh = Math.min(bh, Math.round(bw * 1.55));
      const maxW = w - padX * 2, maxH = h - padTop - padBottom;
      const scale = Math.min((maxW / bw) * 1.15, maxH / usedBh);
      const dw = bw * scale, dh = usedBh * scale;
      const dx = (w - dw) * 0.5;
      fCtx.drawImage(cutCanvas, minX, minY, bw, usedBh, dx, padTop, dw, dh);
    } else {
      fCtx.drawImage(cutCanvas, 0, 0);
    }
    fCtx.restore();

    // Create crisp opaque white silhouette (thresholded to avoid grey edge smudges)
    const sil = document.createElement('canvas');
    sil.width = w; sil.height = h;
    const sCtx = sil.getContext('2d');
    const silImg = fCtx.getImageData(0, 0, w, h);
    const spx = silImg.data;
    for (let i = 0; i < w * h; i++) {
      const a = spx[i * 4 + 3] > 105 ? 255 : 0;
      spx[i * 4] = 255; spx[i * 4 + 1] = 255; spx[i * 4 + 2] = 255; spx[i * 4 + 3] = a;
    }
    sCtx.putImageData(silImg, 0, 0);

    const out = document.createElement('canvas');
    out.width = w; out.height = h;
    const oCtx = out.getContext('2d');
    for (const [radius, steps] of [[14, 36], [9, 24], [4, 16]]) {
      for (let k = 0; k < steps; k++) {
        const ang = (k / steps) * Math.PI * 2;
        oCtx.drawImage(sil, Math.cos(ang) * radius, Math.sin(ang) * radius);
      }
    }
    oCtx.drawImage(sil, 0, 0);
    oCtx.drawImage(framed, 0, 0);

    let dataUrl = out.toDataURL('image/png');
    if (dataUrl.length > 260000) {
      const small = document.createElement('canvas');
      small.width = 384; small.height = 480;
      small.getContext('2d').drawImage(out, 0, 0, small.width, small.height);
      dataUrl = small.toDataURL('image/png');
    }
    return dataUrl;
  }

  function renderOriginalUploadThumb(img) {
    const w = 360, h = 460;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d');
    if (!g) return '';
    g.fillStyle = '#070b18';
    g.fillRect(0, 0, w, h);
    const iw = img.naturalWidth || w;
    const ih = img.naturalHeight || h;
    const targetRatio = w / h;
    const srcRatio = iw / Math.max(1, ih);
    let sx = 0, sy = 0, sw = iw, sh = ih;
    if (srcRatio > targetRatio) {
      sw = ih * targetRatio;
      sx = (iw - sw) * 0.5;
    } else {
      sh = iw / targetRatio;
      sy = (ih - sh) * 0.25;
    }
    g.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
    return c.toDataURL('image/jpeg', 0.86);
  }

  const compressMemberPhoto = async (file) => {
    const img = await loadImageFromFile(file);
    const original = renderOriginalUploadThumb(img);
    const w = 480, h = 600;
    const padX = 24, padTop = 24, padBottom = 16;
    const innerW = w - padX * 2, innerH = h - padTop - padBottom;
    const src = document.createElement('canvas');
    src.width = w; src.height = h;
    const g = src.getContext('2d');
    if (!g) throw new Error('Canvas unavailable');

    const iw = img.naturalWidth || w;
    const ih = img.naturalHeight || h;
    const targetRatio = innerW / innerH;
    const srcRatio = iw / Math.max(1, ih);
    let sx = 0, sy = 0, sw = iw, sh = ih;
    if (srcRatio > targetRatio) {
      sw = ih * targetRatio;
      sx = (iw - sw) * 0.5;
    } else {
      sh = iw / targetRatio;
      sy = (ih - sh) * 0.22;
    }
    g.drawImage(img, sx, sy, sw, sh, padX, padTop, innerW, innerH);

    // Check if the uploaded image already has transparent background cutouts
    const edgeData = g.getImageData(padX, padTop, innerW, innerH).data;
    let transparentBorder = 0;
    for (let x = 0; x < innerW; x += 8) {
      if (edgeData[(x) * 4 + 3] < 40) transparentBorder++;
      if (edgeData[((innerH - 1) * innerW + x) * 4 + 3] < 40) transparentBorder++;
    }
    const isPreCutout = transparentBorder > Math.floor((innerW / 8) * 0.55);
    const alphaMask = isPreCutout ? null : await extractPersonAlphaMask(src);
    const cutout = renderCutoutWithWhiteBorder(src, alphaMask);
    return { original, cutout };
  };

  const escHtml = (s) => String(s ?? '').replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[m]));
  const escPdf = (s) => String(s ?? '')
    .replace(/[^\x20-\x7E]/g, (ch) => ch === '\u20B9' ? 'Rs. ' : ch === '\u2013' || ch === '\u2014' ? '-' : ch === '\u00B7' ? '|' : ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
  const trunc = (s, n) => { const str = String(s ?? ''); return str.length > n ? str.slice(0, n - 3) + '...' : str; };

  const createPdfOpsHelpers = () => {
    const ops = [];
    const txt = (font, size, r, g, b, x, y, str) => {
      ops.push(`BT ${font} ${size} Tf ${r} ${g} ${b} rg ${x} ${y} Td (${escPdf(str)}) Tj ET`);
    };
    const rect = (r, g, b, x, y, w, h) => {
      ops.push(`${r} ${g} ${b} rg ${x} ${y} ${w} ${h} re f`);
    };
    const strokeRect = (r, g, b, lw, x, y, w, h) => {
      ops.push(`${r} ${g} ${b} RG ${lw} w ${x} ${y} ${w} ${h} re S`);
    };
    const drawQr = (payload, qrBoxX, qrBoxY, qrBoxSize) => {
      rect('0.980', '0.985', '0.995', qrBoxX, qrBoxY, qrBoxSize, qrBoxSize);
      strokeRect('0.220', '0.741', '0.973', 1.0, qrBoxX, qrBoxY, qrBoxSize, qrBoxSize);
      try {
        const tmp = document.createElement('div');
        tmp.innerHTML = generateQrSvg(payload);
        const svg = tmp.querySelector('svg');
        const vb = (svg?.getAttribute('viewBox') || '0 0 29 29').split(/\s+/).map(Number);
        const vbW = vb[2] || 29, vbH = vb[3] || 29;
        const pad = Math.max(4, qrBoxSize * 0.068), inner = qrBoxSize - pad * 2;
        const sx = inner / vbW, sy = inner / vbH;
        ops.push('0.030 0.050 0.110 rg');
        svg?.querySelectorAll('rect').forEach(rEl => {
          const fill = (rEl.getAttribute('fill') || '').toLowerCase();
          if (fill === '#fff' || fill === '#ffffff' || fill === 'white' || fill === 'none') return;
          const rx = parseFloat(rEl.getAttribute('x') || '0');
          const ry = parseFloat(rEl.getAttribute('y') || '0');
          const rw = parseFloat(rEl.getAttribute('width') || '0');
          const rh = parseFloat(rEl.getAttribute('height') || '0');
          if (rw > 0 && rh > 0 && rw < vbW * 0.9) {
            const px = (qrBoxX + pad + rx * sx).toFixed(2);
            const py = (qrBoxY + qrBoxSize - pad - (ry + rh) * sy).toFixed(2);
            ops.push(`${px} ${py} ${(rw * sx).toFixed(2)} ${(rh * sy).toFixed(2)} re f`);
          }
        });
      } catch { }
    };
    return { ops, txt, rect, strokeRect, drawQr };
  };

  const downloadPdfPages = (W, H, pages, filename) => {
    const enc = new TextEncoder();
    const decodeJpegBytes = (dataUrl) => {
      if (!dataUrl || !dataUrl.startsWith('data:image/jpeg;base64,')) return null;
      try {
        const bin = atob(dataUrl.slice('data:image/jpeg;base64,'.length));
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return bytes;
      } catch { return null; }
    };

    const chunks = [];
    let byteLen = 0;
    const pushStr = (s) => { const b = enc.encode(s); chunks.push(b); byteLen += b.length; };
    const pushBytes = (b) => { chunks.push(b); byteLen += b.length; };
    const offsets = [0];
    const startObj = (id, headerStr, streamBytes = null) => {
      offsets[id] = byteLen;
      pushStr(`${id} 0 obj ${headerStr}`);
      if (streamBytes) {
        pushStr(' stream\n');
        pushBytes(streamBytes);
        pushStr('\nendstream');
      }
      pushStr(' endobj\n');
    };

    // Allocate object IDs: 1=Catalog, 2=Pages, 3=Font Helvetica, 4=Font Helvetica-Bold, then per-page [PageObj, ContentObj, ...Images]
    let nextId = 5;
    const pageDefs = pages.map(pg => {
      const pageObjId = nextId++;
      const contentObjId = nextId++;
      const imageEntries = (pg.images || [])
        .map((im, idx) => ({ key: `/Im${idx}`, objId: nextId++, w: im.w || 200, h: im.h || 200, bytes: decodeJpegBytes(im.dataUrl) }))
        .filter(x => x.bytes && x.bytes.length > 0);
      return { pageObjId, contentObjId, contentBytes: enc.encode((pg.ops || []).join('\n')), imageEntries };
    });

    pushStr('%PDF-1.4\n');
    startObj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    startObj(2, `<< /Type /Pages /Kids [${pageDefs.map(p => `${p.pageObjId} 0 R`).join(' ')}] /Count ${pageDefs.length} >>`);
    startObj(3, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
    startObj(4, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');

    pageDefs.forEach(pg => {
      const xObjDict = pg.imageEntries.length
        ? ` /XObject << ${pg.imageEntries.map(im => `${im.key} ${im.objId} 0 R`).join(' ')} >>`
        : '';
      startObj(pg.pageObjId, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Contents ${pg.contentObjId} 0 R /Resources << /Font << /F1 3 0 R /F2 4 0 R >>${xObjDict} >> >>`);
      startObj(pg.contentObjId, `<< /Length ${pg.contentBytes.length} >>`, pg.contentBytes);
      pg.imageEntries.forEach(im => {
        startObj(im.objId, `<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.bytes.length} >>`, im.bytes);
      });
    });

    const totalObjs = nextId;
    const xrefStart = byteLen;
    pushStr(`xref\n0 ${totalObjs}\n`);
    pushStr('0000000000 65535 f \n');
    for (let i = 1; i < totalObjs; i++) {
      pushStr(`${String(offsets[i]).padStart(10, '0')} 0000 n \n`);
    }
    pushStr(`trailer << /Size ${totalObjs} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`);

    const blob = new Blob(chunks, { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    window.__flash(`Downloading ${filename}`);
  };

  const downloadPdfFile = (W, H, ops, filename, images = []) => {
    downloadPdfPages(W, H, [{ ops, images }], filename);
  };

  function buildSquadList(data) {
    return [
      {
        index: 0,
        role: 'MEMBER 1 · TEAM LEAD',
        pdfRole: 'MEMBER 1  |  TEAM LEAD',
        name: data.lead_name,
        phone: data.lead_phone,
        aadhaar: data.lead_aadhaar,
        food: data.lead_food || 'veg',
        accommodation: data.lead_accommodation || 'no',
        photo: data.lead_photo_cutout || data.lead_photo,
      },
      ...(data.members || []).map((m, idx) => ({
        index: idx + 1,
        role: `MEMBER ${idx + 2} · SQUAD`,
        pdfRole: `MEMBER ${idx + 2}  |  SQUAD`,
        name: m.name,
        phone: m.contact,
        aadhaar: m.aadhaar,
        food: m.food || 'veg',
        accommodation: m.accommodation || 'no',
        photo: m.photo_cutout || m.photo,
      })),
    ].slice(0, 4);
  }

  function resolveRegMeta(data) {
    const cat = CATEGORIES.find(c => c.id === data.category);
    const passId = data.registration_id || regEditingId || 'A27-PREVIEW';
    const catName = data.category_name || (cat ? `${cat.title} (${cat.subtitle})` : 'Arena Unselected');
    const arenaShort = cat ? cat.title : (data.category_name ? data.category_name.split('(')[0].trim() : 'Arena Pending');
    const teamName = (data.team_name || '').trim() || 'Squad Name';
    const collegeParts = [(data.college || '').trim(), (data.city || '').trim()].filter(Boolean);
    const collegeLine = collegeParts.length ? collegeParts.join(', ') : 'Aditya Degree College, Kakinada';
    return { passId, catName, arenaShort, teamName, collegeLine };
  }

  let idTemplateCachePromise = null;
  function loadIdTemplateSvgs() {
    if (!idTemplateCachePromise) {
      const fetchSvg = (path) => fetch(path).then(r => {
        if (!r.ok) throw new Error(`Missing ID template: ${path}`);
        return r.text();
      });
      idTemplateCachePromise = Promise.all([
        fetchSvg('./assets/id-templates/id-front.svg'),
        fetchSvg('./assets/id-templates/id-back-veg.svg'),
        fetchSvg('./assets/id-templates/id-back-non-veg.svg'),
      ]).then(([front, backVeg, backNonVeg]) => ({
        front: front
          .replace(/<pattern id="pattern1_1_95"[\s\S]*?<\/pattern>/, '')
          .replace(/<image id="image1_1_95"[^>]*\/>/, ''),
        backVeg,
        backNonVeg,
      }));
    }
    return idTemplateCachePromise;
  }

  function scopeSvgIds(svgText, prefix) {
    let out = svgText;
    const ids = [...new Set([...svgText.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]))];
    for (const id of ids) {
      const scoped = `${prefix}${id}`;
      out = out
        .replaceAll(`id="${id}"`, `id="${scoped}"`)
        .replaceAll(`url(#${id})`, `url(#${scoped})`)
        .replaceAll(`href="#${id}"`, `href="#${scoped}"`);
    }
    return out;
  }

  function replaceSvgPathByPrefix(svgText, dPrefix, replacement) {
    const escaped = dPrefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return svgText.replace(new RegExp(`<path[^>]*d="${escaped}[^"]*"[^>]*/>`), replacement);
  }

  function populateMemberTemplateSvgs(templates, data, idx) {
    const squad = buildSquadList(data);
    const mem = squad[Math.max(0, Math.min(idx, squad.length - 1))];
    const meta = resolveRegMeta(data);
    const displayName = (mem.name || '').trim() || (idx === 0 ? 'Team Lead' : `Member ${idx + 1}`);
    const initial = (displayName[0] || 'A').toUpperCase();
    const digitsPhone = cleanPhone(mem.phone || '');
    const phoneDisplay = digitsPhone.length === 10
      ? `+91 ${digitsPhone.slice(0, 5)} ${digitsPhone.slice(5)}`
      : ((mem.phone || '').trim() || '—');
    const aadhaarDisplay = formatAadhaar(mem.aadhaar || '') || '—';
    const roleBack = idx === 0 ? 'Member 1 \u2022 Team lead' : `Member ${idx + 1} \u2022 Squad`;
    const accomDisplay = mem.accommodation === 'yes' ? 'Required' : 'Not required';
    const svgFont = "'Plus Jakarta Sans', 'Manrope', system-ui, -apple-system, sans-serif";

    // Front card (keeping exact icons, fonts, colors, gradients, lanyard clip, Aditya logo)
    let frontSvg = templates.front;
    if (idx > 0) {
      frontSvg = replaceSvgPathByPrefix(
        frontSvg,
        'M99.7231 321',
        `<text x="330" y="316" text-anchor="middle" fill="white" stroke="white" stroke-width="2" font-family="${svgFont}" font-weight="800" font-size="54" letter-spacing="4">TEAM MEMBER</text>`
      );
    }
    frontSvg = replaceSvgPathByPrefix(
      frontSvg,
      'M313.752 746',
      `<text x="330" y="746" text-anchor="middle" fill="#E4E8F2" font-family="${svgFont}" font-weight="700" font-size="168">${escHtml(initial)}</text>`
    );
    frontSvg = replaceSvgPathByPrefix(
      frontSvg,
      'M213.938 926',
      `<text x="330" y="926" text-anchor="middle" fill="white" font-family="${svgFont}" font-weight="700" font-size="36">${escHtml(trunc(displayName, 26))}</text>`
    );
    const clipId = `inner_clip_m${idx}`;
    const photoRepl = mem.photo
      ? `<image x="44" y="272" width="572" height="694" preserveAspectRatio="xMidYMin meet" href="${mem.photo}" xlink:href="${mem.photo}" clip-path="url(#${clipId})" />`
      : '';
    frontSvg = frontSvg.replace(/<rect x="44" y="294\.092" width="536\.8" height="671"[^>]*\/>/, photoRepl);
    frontSvg = frontSvg.replace(
      '</defs>',
      `<clipPath id="${clipId}"><path d="M612 40H48C32.536 40 20 52.536 20 68V952C20 967.464 32.536 980 48 980H612C627.464 980 640 967.464 640 952V68C640 52.536 627.464 40 612 40Z"/></clipPath></defs>`
    );
    frontSvg = scopeSvgIds(frontSvg, `m${idx}_f_`);

    // Back card (exact veg or non-veg template preserving food icon, colors, and typography)
    let backSvg = mem.food === 'non-veg' ? templates.backNonVeg : templates.backVeg;
    backSvg = replaceSvgPathByPrefix(
      backSvg,
      'M108.31 294',
      `<text x="110" y="294" text-anchor="middle" fill="#E6EBF5" font-family="${svgFont}" font-weight="700" font-size="36">${escHtml(initial)}</text>`
    );
    backSvg = replaceSvgPathByPrefix(
      backSvg,
      'M219.888 274',
      `<text x="212" y="274" fill="white" font-family="${svgFont}" font-weight="700" font-size="33">${escHtml(trunc(displayName, 22))}</text>`
    );
    backSvg = replaceSvgPathByPrefix(
      backSvg,
      'M212.42 308',
      `<text x="212" y="308" fill="#CFE2FF" font-family="${svgFont}" font-weight="500" font-size="20">${escHtml(trunc(meta.collegeLine, 34))}</text>`
    );
    if (idx > 0) {
      backSvg = replaceSvgPathByPrefix(
        backSvg,
        'M57.12 429',
        `<text x="57" y="429" fill="#B5CCEC" font-family="${svgFont}" font-weight="600" font-size="16" letter-spacing="0.8">MEMBER ${idx + 1} ROLE</text>`
      );
    }
    backSvg = replaceSvgPathByPrefix(
      backSvg,
      'M58.1 472',
      `<text x="57" y="472" fill="white" font-family="${svgFont}" font-weight="700" font-size="28">${escHtml(roleBack)}</text>`
    );
    backSvg = replaceSvgPathByPrefix(
      backSvg,
      'M67.235 584.45',
      `<text x="57" y="584" fill="white" font-family="${svgFont}" font-weight="700" font-size="28">${escHtml(trunc(meta.teamName, 18))}</text>`
    );
    backSvg = replaceSvgPathByPrefix(
      backSvg,
      'M343.01 584.45',
      `<text x="333" y="584" fill="white" font-family="${svgFont}" font-weight="700" font-size="28">${escHtml(trunc(meta.arenaShort, 18))}</text>`
    );
    backSvg = replaceSvgPathByPrefix(
      backSvg,
      'M334.1 696',
      `<text x="334" y="696" fill="white" font-family="${svgFont}" font-weight="700" font-size="28">${escHtml(accomDisplay)}</text>`
    );
    backSvg = replaceSvgPathByPrefix(
      backSvg,
      'M63.17 803.98',
      `<text x="57" y="808" fill="white" font-family="${svgFont}" font-weight="700" font-size="26">${escHtml(phoneDisplay)}</text>`
    );
    backSvg = replaceSvgPathByPrefix(
      backSvg,
      'M337.85 808',
      `<text x="333" y="808" fill="white" font-family="${svgFont}" font-weight="700" font-size="26">${escHtml(aadhaarDisplay)}</text>`
    );
    backSvg = scopeSvgIds(backSvg, `m${idx}_b_`);

    return { frontSvg, backSvg, mem, meta };
  }

  function rasterizeSvgToJpeg(svgStr, w = 660, h = 1000) {
    return new Promise((resolve, reject) => {
      const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Failed to render ID card SVG'));
      };
      img.onload = () => {
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        const g = c.getContext('2d');
        g.fillStyle = '#071a3d';
        g.fillRect(0, 0, w, h);
        g.drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        resolve(c.toDataURL('image/jpeg', 0.92));
      };
      img.src = url;
    });
  }

  async function exportSquadIdCardsPdf(data) {
    try {
      window.__flash('Generating Squad ID Cards PDF...');
      const templates = await loadIdTemplateSvgs();
      const meta = resolveRegMeta(data);
      const squad = buildSquadList(data);
      const W = 842, H = 595; // A4 Landscape: Front & Back side by side per member
      const pages = [];
      for (let idx = 0; idx < squad.length; idx++) {
        const { frontSvg, backSvg } = populateMemberTemplateSvgs(templates, data, idx);
        const [frontJpg, backJpg] = await Promise.all([
          rasterizeSvgToJpeg(frontSvg, 660, 1000),
          rasterizeSvgToJpeg(backSvg, 660, 1000),
        ]);
        const { ops, txt, rect } = createPdfOpsHelpers();
        rect('0.020', '0.032', '0.072', 0, 0, W, H);
        txt('/F2', 10.5, '0.220', '0.741', '0.973', 42, H - 28, `MISSION AIRA A27  //  ${meta.passId}  //  MEMBER ${idx + 1} ID CARD`);
        const cw = 330, ch = 500, y = 38;
        ops.push(`q ${cw} 0 0 ${ch} 74 ${y} cm /Im0 Do Q`);
        ops.push(`q ${cw} 0 0 ${ch} 438 ${y} cm /Im1 Do Q`);
        pages.push({
          ops,
          images: [
            { dataUrl: frontJpg, w: 660, h: 1000 },
            { dataUrl: backJpg, w: 660, h: 1000 },
          ],
        });
      }
      downloadPdfPages(W, H, pages, `${meta.passId}-Squad-ID-Cards.pdf`);
    } catch (err) {
      window.__flash(err?.message || 'Unable to generate PDF');
    }
  }

  function buildEmptyBackCardSvg() {
    return `<svg width="660" height="1000" viewBox="0 0 660 1000" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="emptyBackMetal" x1="4" y1="24" x2="903.342" y2="627.263" gradientUnits="userSpaceOnUse">
          <stop stop-color="#9AA1AD"/>
          <stop offset="0.5" stop-color="#6F7681"/>
          <stop offset="1" stop-color="#8B919C"/>
        </linearGradient>
        <linearGradient id="emptyBackBlue" x1="20" y1="40" x2="20" y2="980" gradientUnits="userSpaceOnUse">
          <stop stop-color="#0F6FBA"/>
          <stop offset="0.45" stop-color="#0C4A8F"/>
          <stop offset="1" stop-color="#071A3D"/>
        </linearGradient>
      </defs>
      <path d="M608 24H52C25.4903 24 4 45.4903 4 72V948C4 974.51 25.4903 996 52 996H608C634.51 996 656 974.51 656 948V72C656 45.4903 634.51 24 608 24Z" fill="url(#emptyBackMetal)" stroke-width="3" stroke="#C4CAD4" stroke-opacity="0.6"/>
      <path d="M612 40H48C32.536 40 20 52.536 20 68V952C20 967.464 32.536 980 48 980H612C627.464 980 640 967.464 640 952V68C640 52.536 627.464 40 612 40Z" fill="url(#emptyBackBlue)"/>
      <path d="M372 0H288C278.059 0 270 8.05887 270 18V30C270 39.9411 278.059 48 288 48H372C381.941 48 390 39.9411 390 30V18C390 8.05887 381.941 0 372 0Z" fill="#E4E9FF" stroke-width="6" stroke="#3A56C4"/>
      <path d="M401 60H259C254.029 60 250 64.0294 250 69C250 73.9706 254.029 78 259 78H401C405.971 78 410 73.9706 410 69C410 64.0294 405.971 60 401 60Z" fill="#0A2347"/>
    </svg>`;
  }

  function setupInteractiveIdCard3D(sceneEl, cardEl, lanyardEl) {
    stopIdCard3D();
    if (!sceneEl || !cardEl) return;

    let rafId = 0;
    let rotY = -34;
    let rotX = 8;
    let targetFaceY = 0;
    let velY = 0;
    let velX = 0;
    let hoverY = 0;
    let hoverX = 0;
    let dragging = false;
    let pointerId = null;
    let lastX = 0;
    let lastY = 0;
    let glareX = 50;
    let glareY = 35;
    let glareOp = 0.3;

    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

    const onPointerDown = (e) => {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
      dragging = true;
      pointerId = e.pointerId;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = 0;
      velX = 0;
      hoverX = 0;
      hoverY = 0;
      sceneEl.classList.add('is-dragging');
      try { sceneEl.setPointerCapture(pointerId); } catch { }
    };

    const onPointerMove = (e) => {
      const rect = sceneEl.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        glareX = clamp(((e.clientX - rect.left) / rect.width) * 100, 5, 95);
        glareY = clamp(((e.clientY - rect.top) / rect.height) * 100, 5, 95);
      }
      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        const dRotY = dx * 0.65;
        const dRotX = -dy * 0.45;
        rotY += dRotY;
        rotX = clamp(rotX + dRotX, -34, 34);
        velY = dRotY * 0.72;
        velX = dRotX * 0.45;
        glareOp = 0.55;
      } else if (e.pointerType === 'mouse' && rect.width > 0 && rect.height > 0) {
        const nx = ((e.clientX - rect.left) / rect.width) - 0.5;
        const ny = ((e.clientY - rect.top) / rect.height) - 0.5;
        hoverY = clamp(nx * 24, -14, 14);
        hoverX = clamp(-ny * 18, -12, 12);
        glareOp = 0.45;
      }
    };

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      sceneEl.classList.remove('is-dragging');
      if (pointerId !== null) {
        try { sceneEl.releasePointerCapture(pointerId); } catch { }
        pointerId = null;
      }
      const projectedY = rotY + velY * 8;
      targetFaceY = Math.round(projectedY / 180) * 180;
    };

    const onPointerLeave = () => {
      if (!dragging) {
        hoverX = 0;
        hoverY = 0;
        glareX = 50;
        glareY = 35;
        glareOp = 0.28;
      }
    };

    const onFlipClick = () => {
      velY = 0;
      velX = 0;
      targetFaceY = Math.round(targetFaceY / 180) * 180 + 180;
    };

    sceneEl.addEventListener('pointerdown', onPointerDown);
    sceneEl.addEventListener('pointermove', onPointerMove);
    sceneEl.addEventListener('pointerup', endDrag);
    sceneEl.addEventListener('pointercancel', endDrag);
    sceneEl.addEventListener('pointerleave', onPointerLeave);
    idPreviewFlipBtn?.addEventListener('click', onFlipClick);

    const startTime = performance.now();
    const tick = (now) => {
      const t = (now - startTime) * 0.001;
      if (!dragging) {
        if (Math.abs(velY) > 0.12) {
          rotY += velY;
          velY *= 0.91;
          targetFaceY = Math.round(rotY / 180) * 180;
        } else {
          rotY += (targetFaceY - rotY) * 0.11;
        }
        rotX += (0 - rotX) * 0.11 + velX * 0.35;
        velX *= 0.85;
      }

      const idleY = dragging ? 0 : Math.sin(t * 1.45) * 3.8 + hoverY;
      const idleX = dragging ? 0 : Math.cos(t * 1.15) * 1.9 + hoverX;
      const swayZ = clamp((velY + idleY * 0.12) * 0.3, -6, 6);
      const dispY = rotY + idleY;
      const dispX = clamp(rotX + idleX, -38, 38);

      cardEl.style.transform = `rotateX(${dispX.toFixed(2)}deg) rotateY(${dispY.toFixed(2)}deg) rotateZ(${(swayZ * 0.4).toFixed(2)}deg)`;
      cardEl.style.setProperty('--glare-x', `${glareX.toFixed(1)}%`);
      cardEl.style.setProperty('--glare-y', `${glareY.toFixed(1)}%`);
      cardEl.style.setProperty('--glare-op', `${glareOp.toFixed(2)}`);
      if (lanyardEl) {
        lanyardEl.style.transform = `rotateZ(${(-swayZ * 0.65).toFixed(2)}deg) rotateX(${(dispX * 0.25).toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    stopIdCard3D = () => {
      cancelAnimationFrame(rafId);
      sceneEl.removeEventListener('pointerdown', onPointerDown);
      sceneEl.removeEventListener('pointermove', onPointerMove);
      sceneEl.removeEventListener('pointerup', endDrag);
      sceneEl.removeEventListener('pointercancel', endDrag);
      sceneEl.removeEventListener('pointerleave', onPointerLeave);
      idPreviewFlipBtn?.removeEventListener('click', onFlipClick);
      stopIdCard3D = () => { };
    };
  }

  async function openIdCardPreview(data, initialIdx = 0) {
    if (!idPreviewOverlay || !idPreviewStage) return;
    stopIdCard3D();
    if (idPreviewHeading) idPreviewHeading.textContent = 'ID CARD PREVIEW';
    idPreviewStage.innerHTML = renderOrbitLoader('Loading official ID template...');
    idPreviewOverlay.hidden = false;
    idPreviewOverlay.scrollTop = 0;

    try {
      const templates = await loadIdTemplateSvgs();
      const { frontSvg } = populateMemberTemplateSvgs(templates, data, initialIdx);
      const roleTag = initialIdx === 0 ? 'TEAM LEAD TAG' : `MEMBER ${initialIdx + 1} TAG`;
      const emptyBackSvg = buildEmptyBackCardSvg();
      idPreviewStage.innerHTML = `
        <div class="id-3d-rig">
          <div class="id-lanyard-tag" id="idLanyardTag" aria-hidden="true">
            <div class="id-lanyard-strap"><span>MISSION AIRA A27</span></div>
            <div class="id-lanyard-clasp"></div>
            <span class="id-tag-chip">${escHtml(roleTag)}</span>
          </div>
          <div class="id-3d-scene" id="id3dScene">
            <div class="id-3d-card" id="id3dCard">
              <div class="id-3d-face id-3d-front">
                ${frontSvg}
                <div class="id-3d-glare"></div>
              </div>
              <div class="id-3d-face id-3d-back">
                ${emptyBackSvg}
                <div class="id-3d-glare"></div>
              </div>
            </div>
          </div>
        </div>
      `;
      setupInteractiveIdCard3D(
        document.getElementById('id3dScene'),
        document.getElementById('id3dCard'),
        document.getElementById('idLanyardTag')
      );
    } catch (err) {
      idPreviewStage.innerHTML = `<p class="hud-muted">${escHtml(err?.message || 'Unable to load ID card template')}</p>`;
    }
  }
  function collectAadhaarConflicts(f) {
    const conflicts = {};
    const usedByOtherTeams = new Set();
    try {
      const existing = JSON.parse(localStorage.getItem('aira27_registrations') || '[]');
      existing.forEach(r => {
        if (regEditingId && r.registration_id === regEditingId) return;
        const leadA = cleanAadhaar(r.lead_aadhaar || '');
        if (/^\d{12}$/.test(leadA)) usedByOtherTeams.add(leadA);
        (r.members || []).forEach(m => {
          const ma = cleanAadhaar(m.aadhaar || '');
          if (/^\d{12}$/.test(ma)) usedByOtherTeams.add(ma);
        });
      });
    } catch { }

    const entries = [
      { errKey: 'lead_aadhaar', val: cleanAadhaar(f.lead_aadhaar || '') },
      ...(f.members || []).map((m, i) => ({ errKey: `m_${i}_aadhaar`, val: cleanAadhaar(m.aadhaar || '') })),
    ];
    const seenInTeam = new Set();
    entries.forEach(({ errKey, val }) => {
      if (!/^\d{12}$/.test(val)) return;
      if (usedByOtherTeams.has(val)) {
        conflicts[errKey] = 'Aadhaar already registered with another team';
      } else if (seenInTeam.has(val)) {
        conflicts[errKey] = 'Duplicate Aadhaar within the same team';
      } else {
        seenInTeam.add(val);
      }
    });
    return conflicts;
  }

  function validateReg(step) {
    const e = {};
    const f = regForm;
    const req = (k, label) => { if ((f[k] || '').trim().length < 2) e[k] = `${label} is required`; };
    if (step === 0) {
      if (!f.category) e.category = 'Choose an arena category';
      req('team_name', 'Team name');
      req('college', 'College name');
      req('city', 'City');
      req('state', 'State');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((f.contact_email || '').trim())) e.contact_email = 'Valid contact email ID required';
    }
    if (step === 1) {
      req('lead_name', 'Full name');
      if (!/^\d{12}$/.test(cleanAadhaar(f.lead_aadhaar))) e.lead_aadhaar = 'Valid 12-digit Aadhaar required';
      if (!/^\d{10}$/.test((f.lead_phone || '').replace(/\D/g, ''))) e.lead_phone = 'Phone number must be 10 digits';
      if (!['veg', 'non-veg'].includes(f.lead_food)) e.lead_food = 'Select Veg or Non-Veg';
      if (!['yes', 'no'].includes(f.lead_accommodation)) e.lead_accommodation = 'Select Yes or No';
      if (f.lead_accommodation === 'yes' && !['male', 'female', 'other'].includes(f.lead_gender)) e.lead_gender = 'Select gender';
      if (!['S', 'M', 'L', 'XL', 'XXL'].includes(f.lead_tshirt)) e.lead_tshirt = 'Select T-shirt size';
      if (!f.lead_photo) e.lead_photo = 'Member photo required';
      f.members.forEach((m, i) => {
        if (m.name.trim().length < 2) e[`m_${i}_name`] = 'Member name required';
        if (!/^\d{10}$/.test((m.contact || '').replace(/\D/g, ''))) e[`m_${i}_contact`] = 'Phone number must be 10 digits';
        if (!/^\d{12}$/.test(cleanAadhaar(m.aadhaar))) e[`m_${i}_aadhaar`] = 'Valid 12-digit Aadhaar required';
        if (!['veg', 'non-veg'].includes(m.food)) e[`m_${i}_food`] = 'Select Veg or Non-Veg';
        if (!['yes', 'no'].includes(m.accommodation)) e[`m_${i}_accommodation`] = 'Select Yes or No';
        if (m.accommodation === 'yes' && !['male', 'female', 'other'].includes(m.gender)) e[`m_${i}_gender`] = 'Select gender';
        if (!['S', 'M', 'L', 'XL', 'XXL'].includes(m.tshirt)) e[`m_${i}_tshirt`] = 'Select T-shirt size';
        if (!m.photo) e[`m_${i}_photo`] = 'Member photo required';
      });
      if (f.hasMentor) {
        req('mentor_name', 'Mentor name');
        if (!/^\d{10}$/.test((f.mentor_phone || '').replace(/\D/g, ''))) e.mentor_phone = 'Phone number must be 10 digits';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((f.mentor_email || '').trim())) e.mentor_email = 'Valid mentor email ID required';
        if (!f.mentor_college_id_proof) {
          e.mentor_college_id_proof = 'Upload valid College ID image';
        }
        req('mentor_designation', 'Designation');
        if (!['yes', 'no'].includes(f.mentor_accommodation)) e.mentor_accommodation = 'Select Yes or No';
        if (f.mentor_accommodation === 'yes' && !['male', 'female', 'other'].includes(f.mentor_gender)) e.mentor_gender = 'Select gender';
      }
      const aadhaarConflicts = collectAadhaarConflicts(f);
      Object.assign(e, aadhaarConflicts);
    }
    if (step === 2) {
      req('pay_account_holder', 'Account Holder Name');
      req('pay_bank_name', 'Bank Name');
      if (!(f.pay_tx_date || '').trim()) e.pay_tx_date = 'Transaction date is required';
      const amt = Number(f.pay_tx_amount);
      if (!Number.isFinite(amt) || amt <= 0) e.pay_tx_amount = 'Valid transaction amount required';
      if ((f.pay_utr || '').trim().length < 6) e.pay_utr = 'Valid UTR / Reference number required';
      if (!f.pay_proof) e.pay_proof = 'Payment proof screenshot required';
      if (!f.protocolRead && !f.consent) e.consent = 'Please open and read the Mission Protocol Form first';
      else if (!f.consent) e.consent = 'Please accept the Mission Protocol Form Declaration';
    }
    regErrors = e;
    return Object.keys(e).length === 0;
  }

  function renderRegistration() {
    document.querySelectorAll('.reg-step-tab').forEach((t, i) => {
      t.classList.toggle('active', i === regStep);
      t.classList.toggle('done', i < regStep);
    });

    const bd = computeFeeBreakdown(regForm);
    const cat = bd.cat;
    const count = bd.count;
    const total = bd.payableTotal;
    regFeeLabel.textContent = cat || bd.accomTotal > 0 ? `₹${total.toLocaleString('en-IN')}` : '—';

    regModalTitle.textContent = 'REGISTER YOUR SQUAD';
    regFooter.hidden = false;
    regBackBtn.hidden = regStep === 0;
    regNextBtn.textContent = regStep === 0 ? 'Proceed to Orbit' : regStep === 1 ? 'Pay' : 'Confirm Launch';
    regNextBtn.disabled = false;

    if (regStep === 0) {
      regBody.innerHTML = `
        <div class="reg-form-stack">
          <div>
            <span class="hud-sublabel">SELECT ARENA CATEGORY</span>
            <div class="reg-cat-grid">
              ${CATEGORIES.map(c => `
                <button type="button" class="reg-cat-btn ${regForm.category === c.id ? 'active' : ''}" data-pick-cat="${c.id}">
                  <span>${c.no} /</span><strong>${c.title}</strong><small class="reg-cat-sub">${c.subtitle}</small><b>₹${c.fee} / member</b>
                </button>`).join('')}
            </div>
            <div class="reg-err">${regErrors.category || ''}</div>
          </div>
          <div class="form-row-2">
            <label class="reg-field">Team Name *<input data-reg="team_name" value="${regForm.team_name}" placeholder="e.g. Circuit Breakers" /><span class="reg-err">${regErrors.team_name || ''}</span></label>
            <label class="reg-field">College Name *<input data-reg="college" value="${regForm.college}" placeholder="Full college name" /><span class="reg-err">${regErrors.college || ''}</span></label>
          </div>
          <div class="form-row-2">
            <label class="reg-field">City *<input data-reg="city" value="${regForm.city}" placeholder="Kakinada" /><span class="reg-err">${regErrors.city || ''}</span></label>
            <label class="reg-field">State *<input data-reg="state" value="${regForm.state}" placeholder="Andhra Pradesh" /><span class="reg-err">${regErrors.state || ''}</span></label>
          </div>
          <label class="reg-field">Contact Email ID *<input data-reg="contact_email" type="email" value="${regForm.contact_email}" placeholder="squad@college.edu" /><span class="reg-err">${regErrors.contact_email || ''}</span></label>
        </div>`;
      regBody.querySelectorAll('[data-pick-cat]').forEach(b => b.addEventListener('click', () => { regForm.category = b.dataset.pickCat; regErrors.category = ''; renderRegistration(); }));
      regBody.querySelectorAll('[data-reg]').forEach(inp => inp.addEventListener('input', e => {
        const key = e.target.dataset.reg;
        if (key === 'lead_aadhaar') {
          const formatted = formatAadhaar(e.target.value);
          e.target.value = formatted;
          regForm.lead_aadhaar = formatted;
        } else {
          regForm[key] = e.target.value;
        }
      }));
    } else if (regStep === 1) {
      const foodMarkSvg = (kind) => kind === 'non-veg'
        ? `<svg class="food-mark" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="1.5" fill="#ffffff" stroke="#d42318" stroke-width="2.2"/><polygon points="12,6.2 18,17.2 6,17.2" fill="#d42318"/></svg>`
        : `<svg class="food-mark" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="1.5" fill="#ffffff" stroke="#0e8a1e" stroke-width="2.2"/><circle cx="12" cy="12" r="5.3" fill="#0e8a1e"/></svg>`;
      const renderPhotoSquare = (photoSrc, targetKey, errText, previewIdx) => `
        <div class="reg-field reg-photo-slot">
          <span>Photo *</span>
          <label class="reg-photo-square ${photoSrc ? 'has-photo' : ''}" title="${photoSrc ? 'Click to change photo' : 'Click to upload photo'}">
            ${photoSrc
          ? `<img src="${photoSrc}" alt="Member photo" />`
          : `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="8.5" r="3.2" /><path d="M5.5 19c1.3-2.7 3.7-4 6.5-4s5.2 1.3 6.5 4" /></svg><span>Upload</span>`}
            <div class="reg-photo-loader" aria-hidden="true">
              <div class="orbit-loader orbit-loader-sm">${ORBIT_RINGS_HTML}</div>
              <span>DETECTING PERSON...</span>
            </div>
            <input type="file" accept="image/*" data-photo-target="${targetKey}" />
            ${photoSrc ? `<button type="button" class="reg-photo-clear" data-clear-photo="${targetKey}" aria-label="Remove photo">×</button>` : ''}
          </label>
          ${errText ? `<span class="reg-err">${errText}</span>` : ''}
          <button type="button" class="hud-btn-ghost reg-preview-btn" data-preview-id="${previewIdx}" ${photoSrc ? '' : 'disabled'} title="${photoSrc ? 'Preview member ID card' : 'Upload photo to enable ID card preview'}">Preview ID Card</button>
        </div>`;

      regBody.innerHTML = `
        <div class="reg-form-stack">
          <div class="desk-form-foot" style="margin-bottom:2px">
            <span class="hud-sublabel" style="margin:0">SQUAD ROSTER (${1 + regForm.members.length}/4 TOTAL)</span>
          </div>
          <div class="reg-member-row">
            <div class="reg-member-head">
              <span class="reg-member-tag">MEMBER 1 · TEAM LEAD</span>
            </div>
            <div class="reg-member-top">
              <div class="reg-member-seq">
                <label class="reg-field">Full Name *<input data-reg="lead_name" value="${regForm.lead_name}" placeholder="Lead full name" /><span class="reg-err">${regErrors.lead_name || ''}</span></label>
                <label class="reg-field">Phone *<input data-reg="lead_phone" type="tel" inputmode="numeric" minlength="10" maxlength="10" pattern="\d{10}" value="${regForm.lead_phone}" placeholder="10-digit mobile" /><span class="reg-err">${regErrors.lead_phone || ''}</span></label>
                <label class="reg-field">Aadhaar Number *<input data-reg="lead_aadhaar" type="text" inputmode="numeric" maxlength="14" value="${regForm.lead_aadhaar}" placeholder="XXXX XXXX XXXX" /><span class="reg-err">${regErrors.lead_aadhaar || ''}</span></label>
              </div>
              ${renderPhotoSquare(regForm.lead_photo, 'lead', regErrors.lead_photo, 0)}
            </div>
            <div class="reg-member-fields">
              <div class="reg-field">
                <span>Food Preference *</span>
                <div class="reg-food-grid">
                  <button type="button" class="reg-food-btn ${regForm.lead_food === 'veg' ? 'active' : ''}" data-lead-food="veg" data-food-val="veg">${foodMarkSvg('veg')}Veg</button>
                  <button type="button" class="reg-food-btn ${regForm.lead_food === 'non-veg' ? 'active' : ''}" data-lead-food="non-veg" data-food-val="non-veg">${foodMarkSvg('non-veg')}Non-Veg</button>
                </div>
                <span class="reg-err">${regErrors.lead_food || ''}</span>
              </div>
              <div class="reg-field">
                <span>Accommodation *</span>
                <div class="reg-food-grid">
                  <button type="button" class="reg-food-btn ${regForm.lead_accommodation === 'yes' ? 'active' : ''}" data-lead-acc="yes" data-acc-val="yes">Yes</button>
                  <button type="button" class="reg-food-btn ${regForm.lead_accommodation === 'no' ? 'active' : ''}" data-lead-acc="no" data-acc-val="no">No</button>
                </div>
                <span class="reg-err">${regErrors.lead_accommodation || ''}</span>
              </div>
            </div>
            ${regForm.lead_accommodation === 'yes' ? `
              <div class="reg-field">
                <span>Gender *</span>
                <div class="reg-gender-grid">
                  <button type="button" class="reg-food-btn is-gender ${regForm.lead_gender === 'male' ? 'active' : ''}" data-lead-gender="male">Male</button>
                  <button type="button" class="reg-food-btn is-gender ${regForm.lead_gender === 'female' ? 'active' : ''}" data-lead-gender="female">Female</button>
                  <button type="button" class="reg-food-btn is-gender ${regForm.lead_gender === 'other' ? 'active' : ''}" data-lead-gender="other">Other</button>
                </div>
                <span class="reg-err">${regErrors.lead_gender || ''}</span>
              </div>
            ` : ''}
            <div class="reg-field">
              <span>T-Shirt Size *</span>
              <div class="reg-tshirt-grid">
                ${['S', 'M', 'L', 'XL', 'XXL'].map(sz => `<button type="button" class="reg-food-btn is-tshirt ${regForm.lead_tshirt === sz ? 'active' : ''}" data-lead-tshirt="${sz}">${sz}</button>`).join('')}
              </div>
              <span class="reg-err">${regErrors.lead_tshirt || ''}</span>
            </div>
          </div>
          <div class="reg-form-stack">
            ${regForm.members.map((m, i) => `
                <div class="reg-member-row">
                  <div class="reg-member-head">
                    <span class="reg-member-tag">MEMBER ${i + 2}</span>
                    ${i >= 2 ? `<button type="button" class="hud-close" data-rm-m="${i}" aria-label="Remove member">×</button>` : ''}
                  </div>
                  <div class="reg-member-top">
                    <div class="reg-member-seq">
                      <label class="reg-field">Full Name *<input data-m="${i}" data-mk="name" value="${m.name}" placeholder="Full name" /><span class="reg-err">${regErrors[`m_${i}_name`] || ''}</span></label>
                      <label class="reg-field">Phone *<input data-m="${i}" data-mk="contact" type="tel" inputmode="numeric" minlength="10" maxlength="10" pattern="\d{10}" value="${m.contact}" placeholder="10-digit mobile" /><span class="reg-err">${regErrors[`m_${i}_contact`] || ''}</span></label>
                      <label class="reg-field">Aadhaar Number *<input data-m="${i}" data-mk="aadhaar" type="text" inputmode="numeric" maxlength="14" value="${m.aadhaar}" placeholder="XXXX XXXX XXXX" /><span class="reg-err">${regErrors[`m_${i}_aadhaar`] || ''}</span></label>
                    </div>
                    ${renderPhotoSquare(m.photo, String(i), regErrors[`m_${i}_photo`], i + 1)}
                  </div>
                  <div class="reg-member-fields">
                    <div class="reg-field">
                      <span>Food Preference *</span>
                      <div class="reg-food-grid">
                        <button type="button" class="reg-food-btn ${m.food === 'veg' ? 'active' : ''}" data-m-food="${i}" data-food-val="veg">${foodMarkSvg('veg')}Veg</button>
                        <button type="button" class="reg-food-btn ${m.food === 'non-veg' ? 'active' : ''}" data-m-food="${i}" data-food-val="non-veg">${foodMarkSvg('non-veg')}Non-Veg</button>
                      </div>
                      <span class="reg-err">${regErrors[`m_${i}_food`] || ''}</span>
                    </div>
                    <div class="reg-field">
                      <span>Accommodation *</span>
                      <div class="reg-food-grid">
                        <button type="button" class="reg-food-btn ${m.accommodation === 'yes' ? 'active' : ''}" data-m-acc="${i}" data-acc-val="yes">Yes</button>
                        <button type="button" class="reg-food-btn ${m.accommodation === 'no' ? 'active' : ''}" data-m-acc="${i}" data-acc-val="no">No</button>
                      </div>
                      <span class="reg-err">${regErrors[`m_${i}_accommodation`] || ''}</span>
                    </div>
                  </div>
                  ${m.accommodation === 'yes' ? `
                    <div class="reg-field">
                      <span>Gender *</span>
                      <div class="reg-gender-grid">
                        <button type="button" class="reg-food-btn is-gender ${m.gender === 'male' ? 'active' : ''}" data-m-gender="${i}" data-gender-val="male">Male</button>
                        <button type="button" class="reg-food-btn is-gender ${m.gender === 'female' ? 'active' : ''}" data-m-gender="${i}" data-gender-val="female">Female</button>
                        <button type="button" class="reg-food-btn is-gender ${m.gender === 'other' ? 'active' : ''}" data-m-gender="${i}" data-gender-val="other">Other</button>
                      </div>
                      <span class="reg-err">${regErrors[`m_${i}_gender`] || ''}</span>
                    </div>
                  ` : ''}
                  <div class="reg-field">
                    <span>T-Shirt Size *</span>
                    <div class="reg-tshirt-grid">
                      ${['S', 'M', 'L', 'XL', 'XXL'].map(sz => `<button type="button" class="reg-food-btn is-tshirt ${m.tshirt === sz ? 'active' : ''}" data-m-tshirt="${i}" data-tshirt-val="${sz}">${sz}</button>`).join('')}
                    </div>
                    <span class="reg-err">${regErrors[`m_${i}_tshirt`] || ''}</span>
                  </div>
                </div>`).join('')}
            ${regForm.members.length < 3 ? `<button type="button" class="hud-btn-ghost" id="addMemberBtn" style="align-self:flex-start">+ Add 4th Member</button>` : ''}
            ${!regForm.hasMentor ? `<button type="button" class="hud-btn-ghost" id="addMentorBtn" style="align-self:flex-start">+ Add Mentor Details</button>` : `
              <div class="reg-member-row">
                <div class="reg-member-head">
                  <span class="reg-member-tag">MENTOR DETAILS</span>
                  <button type="button" class="hud-close" id="removeMentorBtn" aria-label="Remove mentor details">×</button>
                </div>
                <ul class="mentor-note-list mentor-note-blink">
                  <li>Mentor should be a faculty member from your institution.</li>
                  <li>By filling in the mentor details, you are confirming that the mentor will attend the event.</li>
                </ul>
                <div class="reg-member-seq">
                  <label class="reg-field">Mentor Name *<input data-reg="mentor_name" value="${escHtml(regForm.mentor_name)}" placeholder="Faculty full name" /><span class="reg-err">${regErrors.mentor_name || ''}</span></label>
                  <div class="form-row-2">
                    <label class="reg-field">Phone Number *<input data-reg="mentor_phone" type="tel" inputmode="numeric" minlength="10" maxlength="10" pattern="\d{10}" value="${escHtml(regForm.mentor_phone)}" placeholder="10-digit mobile" /><span class="reg-err">${regErrors.mentor_phone || ''}</span></label>
                    <label class="reg-field">Email ID *<input data-reg="mentor_email" type="email" value="${escHtml(regForm.mentor_email)}" placeholder="faculty@college.edu" /><span class="reg-err">${regErrors.mentor_email || ''}</span></label>
                  </div>
                  <div class="form-row-2" style="align-items:start">
                    <div class="reg-field">
                      <span>Valid College ID (Image) *</span>
                      <div class="pay-proof-box">
                        <label class="pay-proof-drop" for="mentorCollegeIdInput" style="width:100%;justify-content:center;text-align:center">
                          <span>${regForm.mentor_college_id_proof ? `✓ ${escHtml(regForm.mentor_college_id_name || 'College ID uploaded')}` : 'Upload Valid ID Image (PNG / JPG)'}</span>
                          <input type="file" accept="image/*" id="mentorCollegeIdInput" />
                        </label>
                        ${regForm.mentor_college_id_proof ? `
                          <div class="pay-proof-thumb-wrap">
                            <img src="${regForm.mentor_college_id_proof}" alt="Mentor College ID" />
                            <button type="button" class="pay-proof-clear" id="clearMentorIdBtn" aria-label="Remove mentor ID image">×</button>
                          </div>
                        ` : ''}
                      </div>
                      <span class="reg-err">${regErrors.mentor_college_id_proof || ''}</span>
                    </div>
                    <label class="reg-field">Designation *<input data-reg="mentor_designation" value="${escHtml(regForm.mentor_designation)}" placeholder="e.g. Assistant Professor / HOD" /><span class="reg-err">${regErrors.mentor_designation || ''}</span></label>
                  </div>
                  <div class="reg-field">
                    <span>Accommodation *</span>
                    <div class="reg-food-grid">
                      <button type="button" class="reg-food-btn ${regForm.mentor_accommodation === 'yes' ? 'active' : ''}" data-mentor-acc="yes" data-acc-val="yes">Yes</button>
                      <button type="button" class="reg-food-btn ${regForm.mentor_accommodation === 'no' ? 'active' : ''}" data-mentor-acc="no" data-acc-val="no">No</button>
                    </div>
                    <span class="reg-err">${regErrors.mentor_accommodation || ''}</span>
                  </div>
                  ${regForm.mentor_accommodation === 'yes' ? `
                    <div class="reg-field">
                      <span>Gender *</span>
                      <div class="reg-gender-grid">
                        <button type="button" class="reg-food-btn is-gender ${regForm.mentor_gender === 'male' ? 'active' : ''}" data-mentor-gender="male">Male</button>
                        <button type="button" class="reg-food-btn is-gender ${regForm.mentor_gender === 'female' ? 'active' : ''}" data-mentor-gender="female">Female</button>
                        <button type="button" class="reg-food-btn is-gender ${regForm.mentor_gender === 'other' ? 'active' : ''}" data-mentor-gender="other">Other</button>
                      </div>
                      <span class="reg-err">${regErrors.mentor_gender || ''}</span>
                    </div>
                  ` : ''}
                </div>
              </div>
            `}
          </div>
        </div>`;
      const syncAadhaarErrors = () => {
        const conflicts = collectAadhaarConflicts(regForm);
        const leadInp = regBody.querySelector('[data-reg="lead_aadhaar"]');
        const leadErr = leadInp?.closest('.reg-field')?.querySelector('.reg-err');
        const leadDigits = cleanAadhaar(regForm.lead_aadhaar);
        if (leadErr) {
          const msg = conflicts.lead_aadhaar || (leadDigits.length === 12 ? '' : regErrors.lead_aadhaar || '');
          regErrors.lead_aadhaar = msg;
          leadErr.textContent = msg;
        }
        regForm.members.forEach((m, idx) => {
          const mInp = regBody.querySelector(`[data-m="${idx}"][data-mk="aadhaar"]`);
          const mErr = mInp?.closest('.reg-field')?.querySelector('.reg-err');
          const key = `m_${idx}_aadhaar`;
          const mDigits = cleanAadhaar(m.aadhaar);
          if (mErr) {
            const msg = conflicts[key] || (mDigits.length === 12 ? '' : regErrors[key] || '');
            regErrors[key] = msg;
            mErr.textContent = msg;
          }
        });
      };
      regBody.querySelectorAll('[data-reg]').forEach(inp => inp.addEventListener('input', e => {
        const key = e.target.dataset.reg;
        if (key === 'lead_aadhaar') {
          const formatted = formatAadhaar(e.target.value);
          e.target.value = formatted;
          regForm.lead_aadhaar = formatted;
          syncAadhaarErrors();
        } else if (key === 'lead_phone' || key === 'mentor_phone') {
          const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
          e.target.value = digits;
          regForm[key] = digits;
          const msg = digits.length > 0 && digits.length < 10 ? 'Phone number must be 10 digits' : '';
          regErrors[key] = msg;
          const errEl = e.target.closest('.reg-field')?.querySelector('.reg-err');
          if (errEl) errEl.textContent = msg;
        } else {
          regForm[key] = e.target.value;
          if (regErrors[key]) {
            regErrors[key] = '';
            const errEl = e.target.closest('.reg-field')?.querySelector('.reg-err');
            if (errEl) errEl.textContent = '';
          }
        }
      }));
      regBody.querySelectorAll('[data-lead-food]').forEach(b => b.addEventListener('click', () => {
        regForm.lead_food = b.dataset.leadFood;
        regErrors.lead_food = '';
        renderRegistration();
      }));
      regBody.querySelectorAll('[data-lead-acc]').forEach(b => b.addEventListener('click', () => {
        regForm.lead_accommodation = b.dataset.leadAcc;
        if (regForm.lead_accommodation !== 'yes') {
          regForm.lead_gender = '';
          regErrors.lead_gender = '';
        }
        regErrors.lead_accommodation = '';
        renderRegistration();
      }));
      regBody.querySelectorAll('[data-lead-gender]').forEach(b => b.addEventListener('click', () => {
        regForm.lead_gender = b.dataset.leadGender;
        regErrors.lead_gender = '';
        renderRegistration();
      }));
      regBody.querySelectorAll('[data-lead-tshirt]').forEach(b => b.addEventListener('click', () => {
        regForm.lead_tshirt = b.dataset.leadTshirt;
        regErrors.lead_tshirt = '';
        renderRegistration();
      }));
      regBody.querySelectorAll('[data-m]').forEach(inp => inp.addEventListener('input', e => {
        const idx = +e.target.dataset.m;
        const mk = e.target.dataset.mk;
        if (mk === 'aadhaar') {
          const formatted = formatAadhaar(e.target.value);
          e.target.value = formatted;
          regForm.members[idx].aadhaar = formatted;
          syncAadhaarErrors();
        } else if (mk === 'contact') {
          const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
          e.target.value = digits;
          regForm.members[idx].contact = digits;
          const msg = digits.length > 0 && digits.length < 10 ? 'Phone number must be 10 digits' : '';
          regErrors[`m_${idx}_contact`] = msg;
          const errEl = e.target.closest('.reg-field')?.querySelector('.reg-err');
          if (errEl) errEl.textContent = msg;
        } else {
          regForm.members[idx][mk] = e.target.value;
        }
      }));
      regBody.querySelectorAll('[data-m-food]').forEach(b => b.addEventListener('click', () => {
        const idx = +b.dataset.mFood;
        regForm.members[idx].food = b.dataset.foodVal;
        regErrors[`m_${idx}_food`] = '';
        renderRegistration();
      }));
      regBody.querySelectorAll('[data-m-acc]').forEach(b => b.addEventListener('click', () => {
        const idx = +b.dataset.mAcc;
        regForm.members[idx].accommodation = b.dataset.accVal;
        if (regForm.members[idx].accommodation !== 'yes') {
          regForm.members[idx].gender = '';
          regErrors[`m_${idx}_gender`] = '';
        }
        regErrors[`m_${idx}_accommodation`] = '';
        renderRegistration();
      }));
      regBody.querySelectorAll('[data-m-gender]').forEach(b => b.addEventListener('click', () => {
        const idx = +b.dataset.mGender;
        regForm.members[idx].gender = b.dataset.genderVal;
        regErrors[`m_${idx}_gender`] = '';
        renderRegistration();
      }));
      regBody.querySelectorAll('[data-m-tshirt]').forEach(b => b.addEventListener('click', () => {
        const idx = +b.dataset.mTshirt;
        regForm.members[idx].tshirt = b.dataset.tshirtVal;
        regErrors[`m_${idx}_tshirt`] = '';
        renderRegistration();
      }));
      regBody.querySelectorAll('[data-photo-target]').forEach(inp => inp.addEventListener('change', async e => {
        const file = e.target.files?.[0];
        if (!file) return;
        const target = e.target.dataset.photoTarget;
        const labelEl = e.target.closest('.reg-photo-square');
        labelEl?.classList.add('is-processing');
        try {
          const { original, cutout } = await compressMemberPhoto(file);
          if (target === 'lead') {
            regForm.lead_photo = original;
            regForm.lead_photo_cutout = cutout;
            regErrors.lead_photo = '';
          } else {
            const idx = +target;
            regForm.members[idx].photo = original;
            regForm.members[idx].photo_cutout = cutout;
            regErrors[`m_${idx}_photo`] = '';
          }
          renderRegistration();
        } catch (err) {
          labelEl?.classList.remove('is-processing');
          window.__flash(err?.message || 'Unable to load image');
        }
      }));
      document.getElementById('mentorCollegeIdInput')?.addEventListener('change', async e => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          regForm.mentor_college_id_proof = await compressPaymentProof(file);
          regForm.mentor_college_id_name = file.name || 'mentor-college-id.jpg';
          regErrors.mentor_college_id_proof = '';
          renderRegistration();
        } catch (err) {
          window.__flash(err?.message || 'Unable to load College ID image');
        }
      });
      document.getElementById('clearMentorIdBtn')?.addEventListener('click', () => {
        regForm.mentor_college_id_proof = '';
        regForm.mentor_college_id_name = '';
        renderRegistration();
      });
      document.getElementById('addMentorBtn')?.addEventListener('click', () => {
        regForm.hasMentor = true;
        renderRegistration();
      });
      regBody.querySelectorAll('[data-mentor-acc]').forEach(b => b.addEventListener('click', () => {
        regForm.mentor_accommodation = b.dataset.mentorAcc;
        if (regForm.mentor_accommodation !== 'yes') {
          regForm.mentor_gender = '';
          regErrors.mentor_gender = '';
        }
        regErrors.mentor_accommodation = '';
        renderRegistration();
      }));
      regBody.querySelectorAll('[data-mentor-gender]').forEach(b => b.addEventListener('click', () => {
        regForm.mentor_gender = b.dataset.mentorGender;
        regErrors.mentor_gender = '';
        renderRegistration();
      }));
      document.getElementById('removeMentorBtn')?.addEventListener('click', () => {
        regForm.hasMentor = false;
        regForm.mentor_name = '';
        regForm.mentor_phone = '';
        regForm.mentor_email = '';
        regForm.mentor_designation = '';
        regForm.mentor_accommodation = '';
        regForm.mentor_gender = '';
        regForm.mentor_college_id_proof = '';
        regForm.mentor_college_id_name = '';
        delete regErrors.mentor_name;
        delete regErrors.mentor_phone;
        delete regErrors.mentor_email;
        delete regErrors.mentor_designation;
        delete regErrors.mentor_accommodation;
        delete regErrors.mentor_gender;
        delete regErrors.mentor_college_id_proof;
        renderRegistration();
      });
      regBody.querySelectorAll('[data-clear-photo]').forEach(btn => btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const target = btn.dataset.clearPhoto;
        if (target === 'lead') {
          regForm.lead_photo = '';
          regForm.lead_photo_cutout = '';
        } else {
          regForm.members[+target].photo = '';
          regForm.members[+target].photo_cutout = '';
        }
        renderRegistration();
      }));
      const addBtn = document.getElementById('addMemberBtn');
      if (addBtn) addBtn.addEventListener('click', () => { regForm.members.push({ name: '', contact: '', aadhaar: '', food: '', accommodation: '', gender: '', tshirt: '', photo: '' }); renderRegistration(); });
      regBody.querySelectorAll('[data-rm-m]').forEach(b => b.addEventListener('click', () => { regForm.members.splice(+b.dataset.rmM, 1); renderRegistration(); }));
      regBody.querySelectorAll('[data-preview-id]').forEach(b => b.addEventListener('click', () => {
        if (b.disabled) return;
        openIdCardPreview(regForm, +b.dataset.previewId);
      }));
    } else {
      regBody.innerHTML = `
        <div class="reg-form-stack">
          <div class="hud-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
              <span class="hud-no">ENTRY SUMMARY</span>
              <button type="button" class="hud-btn-ghost reg-preview-btn" id="reopenPayQrBtn" style="width:auto;max-width:none;margin:0;padding:5px 10px">View Payment QR</button>
            </div>
            <h3 style="margin:6px 0 4px;font-family:Unbounded,sans-serif">${cat ? `${cat.title} (${cat.subtitle})` : ''} · ${escHtml(regForm.team_name)}</h3>
            <p class="hud-muted">Registration: ${count} × ₹${cat?.fee || 0} (₹${bd.regTotal.toLocaleString('en-IN')}) + Accommodation: ${bd.accomCount} × ₹${ACCOM_FEE_PER_PERSON} (₹${bd.accomTotal.toLocaleString('en-IN')}) = <strong style="color:#38bdf8">₹${total.toLocaleString('en-IN')}</strong> · ${escHtml(regForm.college)} · ${escHtml(regForm.contact_email)} · Meals: ${countFoodPrefs(regForm)}</p>
          </div>

          <div class="hud-card">
            <span class="hud-no">PAYMENT VERIFICATION DETAILS</span>
            <div class="form-row-2" style="margin-top:10px">
              <label class="reg-field">Account Holder Name *<input data-reg="pay_account_holder" value="${escHtml(regForm.pay_account_holder)}" placeholder="Name as per bank/UPI account" /><span class="reg-err">${regErrors.pay_account_holder || ''}</span></label>
              <label class="reg-field">Bank Name *<input data-reg="pay_bank_name" value="${escHtml(regForm.pay_bank_name)}" placeholder="e.g. SBI, HDFC, ICICI" /><span class="reg-err">${regErrors.pay_bank_name || ''}</span></label>
            </div>
            <div class="form-row-2" style="margin-top:10px">
              <label class="reg-field">Transaction Date *<input data-reg="pay_tx_date" type="date" value="${escHtml(regForm.pay_tx_date)}" /><span class="reg-err">${regErrors.pay_tx_date || ''}</span></label>
              <label class="reg-field">Transaction Amount *<input data-reg="pay_tx_amount" type="number" min="1" value="${escHtml(regForm.pay_tx_amount)}" placeholder="${total}" /><span class="reg-err">${regErrors.pay_tx_amount || ''}</span></label>
            </div>
            <div class="reg-form-stack" style="margin-top:10px">
              <label class="reg-field">UTR / Transaction Reference Number *<input data-reg="pay_utr" value="${escHtml(regForm.pay_utr)}" placeholder="12-digit UTR or UPI Transaction ID" /><span class="reg-err">${regErrors.pay_utr || ''}</span></label>
              <div class="reg-field">
                <span>Payment Proof *</span>
                <div class="pay-proof-box">
                  <label class="pay-proof-drop">
                    <span>${regForm.pay_proof ? 'Change Screenshot' : 'Upload Payment Screenshot'}</span>
                    <input type="file" accept="image/*" id="payProofInput" />
                  </label>
                  ${regForm.pay_proof ? `
                    <div class="pay-proof-thumb-wrap">
                      <img src="${regForm.pay_proof}" alt="Payment proof" />
                      <button type="button" class="pay-proof-clear" id="clearPayProofBtn" aria-label="Remove payment proof">×</button>
                    </div>
                  ` : ''}
                </div>
                <span class="reg-err">${regErrors.pay_proof || ''}</span>
              </div>
            </div>
          </div>

          <div class="hud-card">
            <span class="hud-no">DECLARATION &amp; TERMS</span>
            <p class="hud-muted" style="margin:8px 0">All squad members must carry valid physical college ID cards at Aditya Degree College, Kakinada on Feb 26, 2027 (07:30 AM check-in). Robots must pass safety inspection.</p>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:6px 0 14px">
              <a href="./assets/mission-agreement.pdf?v=2" id="missionProtocolPdfBtn" target="_blank" rel="noopener noreferrer" class="hud-btn-ghost" style="display:inline-flex">MISSION PROTOCOL FORM ↗</a>
              <span id="protocolReadHint" class="protocol-read-hint ${regForm.protocolRead || regForm.consent ? 'is-read' : ''}">${regForm.protocolRead || regForm.consent ? '✓ Protocol opened — confirm below' : 'Open & read PDF to enable checkbox'}</span>
            </div>
            <label id="regConsentLabel" class="reg-consent-label ${regForm.protocolRead || regForm.consent ? '' : 'is-locked'}">
              <input type="checkbox" id="regConsentCheck" ${regForm.consent ? 'checked' : ''} ${regForm.protocolRead || regForm.consent ? '' : 'disabled'} />
              <span>By accepting this agreement, I confirm that I have read, understood and agree to follow the terms and conditions of Mission AIRA A27. I understand that providing false information or violating event rules may affect my participation.</span>
            </label>
            <div class="reg-err">${regErrors.consent || ''}</div>
          </div>
        </div>`;

      document.getElementById('reopenPayQrBtn')?.addEventListener('click', () => openPaymentQrModal(regForm));
      regBody.querySelectorAll('[data-reg]').forEach(inp => inp.addEventListener('input', e => {
        regForm[e.target.dataset.reg] = e.target.value;
        if (regErrors[e.target.dataset.reg]) {
          regErrors[e.target.dataset.reg] = '';
          const errEl = e.target.closest('.reg-field')?.querySelector('.reg-err');
          if (errEl) errEl.textContent = '';
        }
      }));
      document.getElementById('payProofInput')?.addEventListener('change', async e => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          regForm.pay_proof = await compressPaymentProof(file);
          regForm.pay_proof_name = file.name || 'payment-proof.jpg';
          regErrors.pay_proof = '';
          renderRegistration();
        } catch (err) {
          window.__flash(err?.message || 'Unable to load payment proof');
        }
      });
      document.getElementById('clearPayProofBtn')?.addEventListener('click', () => {
        regForm.pay_proof = '';
        regForm.pay_proof_name = '';
        renderRegistration();
      });
      const protocolBtn = document.getElementById('missionProtocolPdfBtn');
      const protocolHint = document.getElementById('protocolReadHint');
      const consentLabel = document.getElementById('regConsentLabel');
      const consentEl = document.getElementById('regConsentCheck');

      const unlockConsent = () => {
        if (regForm.protocolRead) return;
        regForm.protocolRead = true;
        if (consentEl) consentEl.disabled = false;
        consentLabel?.classList.remove('is-locked');
        if (protocolHint) {
          protocolHint.textContent = '✓ Protocol opened — confirm below';
          protocolHint.classList.add('is-read');
        }
        regErrors.consent = '';
        const errEl = consentEl?.closest('.hud-card')?.querySelector('.reg-err');
        if (errEl) errEl.textContent = '';
      };

      protocolBtn?.addEventListener('click', unlockConsent);
      protocolBtn?.addEventListener('auxclick', e => {
        if (e.button === 1) unlockConsent();
      });

      consentLabel?.addEventListener('click', e => {
        if (!regForm.protocolRead && !regForm.consent) {
          e.preventDefault();
          const errEl = consentLabel.closest('.hud-card')?.querySelector('.reg-err');
          if (errEl) errEl.textContent = 'Please open and read the Mission Protocol Form first.';
          protocolBtn?.classList.remove('protocol-nudge');
          void protocolBtn?.offsetWidth;
          protocolBtn?.classList.add('protocol-nudge');
        }
      });

      consentEl?.addEventListener('change', e => {
        if (!regForm.protocolRead) {
          e.target.checked = false;
          regForm.consent = false;
          return;
        }
        regForm.consent = e.target.checked;
        if (regForm.consent) {
          regErrors.consent = '';
          const errEl = consentEl.closest('.hud-card')?.querySelector('.reg-err');
          if (errEl) errEl.textContent = '';
        }
      });
    }
  }

  document.querySelectorAll('.reg-step-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const targetStep = +tab.dataset.step;
      if (targetStep < regStep) {
        regStep = targetStep;
        regErrors = {};
        renderRegistration();
        if (regBody) regBody.scrollTop = 0;
      }
    });
  });

  regBackBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (regStep > 0) {
      regStep--;
      regErrors = {};
      renderRegistration();
      if (regBody) regBody.scrollTop = 0;
    }
  });
  regNextBtn.addEventListener('click', async () => {
    if (!validateReg(regStep)) {
      renderRegistration();
      const firstErr = Object.values(regErrors).find(Boolean);
      window.__flash(firstErr || 'Please complete highlighted fields');
      return;
    }
    if (regStep === 0) { regStep = 1; renderRegistration(); return; }
    if (regStep === 1) {
      if (GOOGLE_SCRIPT_URL) {
        const list = [cleanAadhaar(regForm.lead_aadhaar), ...regForm.members.map(m => cleanAadhaar(m.aadhaar))].filter(Boolean);
        regNextBtn.disabled = true;
        setBtnOrbitLoading(regNextBtn, 'Checking...');
        try {
          const res = await fetch(`${GOOGLE_SCRIPT_URL}?action=checkAadhaar&list=${encodeURIComponent(list.join(','))}`);
          const data = await res.json();
          if (data?.duplicates?.length) {
            const dupSet = new Set(data.duplicates);
            if (dupSet.has(cleanAadhaar(regForm.lead_aadhaar))) regErrors.lead_aadhaar = 'Aadhaar already registered with another team';
            regForm.members.forEach((m, i) => {
              if (dupSet.has(cleanAadhaar(m.aadhaar))) regErrors[`m_${i}_aadhaar`] = 'Aadhaar already registered with another team';
            });
            renderRegistration();
            window.__flash('Aadhaar number already registered with another team');
            return;
          }
        } catch { } finally {
          regNextBtn.disabled = false;
          clearBtnOrbitLoading(regNextBtn, 'Pay');
        }
      }
      openPaymentQrModal(regForm);
      return;
    }
    if (!validateReg(1)) {
      regStep = 1;
      renderRegistration();
      const firstErr = Object.values(regErrors).find(Boolean);
      window.__flash(firstErr || 'Duplicate or invalid member Aadhaar');
      return;
    }
    const cat = CATEGORIES.find(c => c.id === regForm.category);
    const bd = computeFeeBreakdown(regForm);
    const idNum = 1000 + Math.floor(Math.random() * 8999);
    const record = {
      ...regForm,
      registration_id: regEditingId || `A27-${idNum}`,
      category_name: `${cat.title} (${cat.subtitle})`,
      reg_fee_total: bd.regTotal,
      accom_fee_total: bd.accomTotal,
      accom_count: bd.accomCount,
      fee: bd.payableTotal,
      created_at: new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(new Date()) + ' IST',
    };

    if (GOOGLE_SCRIPT_URL) {
      regNextBtn.disabled = true;
      setBtnOrbitLoading(regNextBtn, 'Transmitting...');
      try {
        const res = await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(record),
        });
        const data = await res.json();
        if (!data?.ok) {
          if (data?.duplicateAadhaars?.length) {
            const dupSet = new Set(data.duplicateAadhaars);
            regStep = 1;
            if (dupSet.has(cleanAadhaar(regForm.lead_aadhaar))) regErrors.lead_aadhaar = 'Aadhaar already registered with another team';
            regForm.members.forEach((m, i) => {
              if (dupSet.has(cleanAadhaar(m.aadhaar))) regErrors[`m_${i}_aadhaar`] = 'Aadhaar already registered with another team';
            });
            renderRegistration();
          }
          window.__flash(data?.error || 'Submission rejected by Google Sheets');
          return;
        }
      } catch (err) {
        window.__flash('Network error saving registration — please try again');
        return;
      } finally {
        regNextBtn.disabled = false;
        clearBtnOrbitLoading(regNextBtn, regStep === 1 ? 'Pay' : 'Confirm Launch');
      }
    }

    try {
      const localCopy = {
        ...record,
        lead_photo: '',
        lead_photo_cutout: '',
        pay_proof: '',
        mentor_college_id_proof: '',
        members: (record.members || []).map(m => ({ ...m, photo: '', photo_cutout: '' })),
      };
      const existing = JSON.parse(localStorage.getItem('aira27_registrations') || '[]');
      const nextList = regEditingId
        ? existing.map(r => (r.registration_id === regEditingId ? localCopy : r))
        : [...existing, localCopy];
      localStorage.setItem('aira27_registrations', JSON.stringify(nextList));
    } catch { }
    regEditingId = null;
    regForm = EMPTY_REG();
    regStep = 0;
    regErrors = {};
    closeAllModals();
    openLaunchConfirmModal();
  });

  function openRegistration(catId = '') {
    regEditingId = null;
    regStep = 0;
    regErrors = {};
    if (catId) regForm.category = catId;
    openModal('register');
    renderRegistration();
  }

  // 5. Pass Verification Lookup
  const verifyResult = document.getElementById('verifyResult');
  async function lookupPass(rawId) {
    const id = rawId.trim().toUpperCase();
    let found = null;
    if (GOOGLE_SCRIPT_URL) {
      verifyResult.innerHTML = `<div class="hud-card hud-loading-card">${renderOrbitLoader(`Verifying ${id} with Mission Control...`, 'orbit-loader-sm')}</div>`;
      try {
        const res = await fetch(`${GOOGLE_SCRIPT_URL}?verify=${encodeURIComponent(id)}`);
        const data = await res.json();
        if (data?.found && data.record) found = data.record;
      } catch { }
    }
    if (!found) {
      let list = [];
      try { list = JSON.parse(localStorage.getItem('aira27_registrations') || '[]'); } catch { }
      found = list.find(r => (r.registration_id || '').toUpperCase() === id) || null;
    }
    if (!found) {
      verifyResult.innerHTML = `<div class="hud-card"><span class="hud-no" style="color:#ff7b7b">NOT FOUND</span><p class="hud-muted">No registration found for <strong>${escHtml(id)}</strong>.</p></div>`;
      return;
    }
    const squadText = Array.isArray(found.squad_names)
      ? found.squad_names.join(', ')
      : [found.lead_name, ...(found.members || []).map(m => m.name)].filter(Boolean).join(', ');
    const foodText = found.food_summary || countFoodPrefs(found);
    verifyResult.innerHTML = `
      <div class="pass-card">
        <span class="hud-kicker">VERIFIED OFFICIAL ENTRY</span>
        <div class="pass-id">${escHtml(found.registration_id)}</div>
        <div class="pass-grid">
          <div><span>Team Name</span><strong>${escHtml(found.team_name)}</strong></div>
          <div><span>Arena</span><strong>${escHtml(found.category_name)}</strong></div>
          <div><span>College</span><strong>${escHtml(found.college)}, ${escHtml(found.city)}</strong></div>
          <div><span>Squad</span><strong>${escHtml(squadText)}</strong></div>
          <div><span>Food Preference</span><strong>${escHtml(foodText)}</strong></div>
        </div>
      </div>`;
  }
  document.getElementById('verifyForm').addEventListener('submit', e => {
    e.preventDefault();
    lookupPass(document.getElementById('verifyInput').value);
  });

  // QR Camera Scanner (when BarcodeDetector & camera are available)
  const scanQrBtn = document.getElementById('scanQrBtn');
  const stopQrBtn = document.getElementById('stopQrBtn');
  const qrScanBox = document.getElementById('qrScanBox');
  const qrVideo = document.getElementById('qrVideo');
  const qrScanStatus = document.getElementById('qrScanStatus');
  let qrStream = null, qrTimer = 0;

  stopQrScanner = () => {
    if (qrTimer) { cancelAnimationFrame(qrTimer); qrTimer = 0; }
    if (qrStream) { qrStream.getTracks().forEach(t => t.stop()); qrStream = null; }
    if (qrVideo) qrVideo.srcObject = null;
    if (qrScanBox) qrScanBox.hidden = true;
  };

  if (stopQrBtn) stopQrBtn.addEventListener('click', stopQrScanner);
  if (scanQrBtn) {
    scanQrBtn.addEventListener('click', async () => {
      if (!('BarcodeDetector' in window) || !navigator.mediaDevices?.getUserMedia) {
        window.__flash('Live QR camera unavailable here — enter Team ID or scan with phone camera');
        return;
      }
      try {
        qrStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        qrVideo.srcObject = qrStream;
        await qrVideo.play();
        qrScanBox.hidden = false;
        qrScanStatus.textContent = 'Scanning for MISSION AIRA A27 QR Pass…';
        const detector = new window.BarcodeDetector({ formats: ['qr_code'] });
        const scanTick = async () => {
          if (!qrStream) return;
          try {
            const codes = await detector.detect(qrVideo);
            if (codes.length && codes[0].rawValue) {
              const raw = codes[0].rawValue;
              const match = raw.match(/(?:verify=)?((?:A27|ARV27)-\d+)/i);
              const extracted = match ? match[1].toUpperCase() : raw.trim().toUpperCase();
              document.getElementById('verifyInput').value = extracted;
              stopQrScanner();
              lookupPass(extracted);
              return;
            }
          } catch { }
          qrTimer = requestAnimationFrame(scanTick);
        };
        qrTimer = requestAnimationFrame(scanTick);
      } catch {
        stopQrScanner();
        window.__flash('Camera permission denied — enter Team ID manually');
      }
    });
  }

  // Global Action Dispatcher (Nav, Orbs, Story Pills, Menu)
  window.__missionAction = (action, arg) => {
    if (action === 'arenas') { Object.values(backdrops).forEach(b => { if (b) b.hidden = true; }); document.body.style.overflow = ''; window.__astral?.warpToChapter(1); }
    else if (action === 'about') { Object.values(backdrops).forEach(b => { if (b) b.hidden = true; }); document.body.style.overflow = ''; window.__astral?.warpToChapter(3); }
    else if (action === 'briefing') openModal('briefing');
    else if (action === 'intel') openModal('intel');
    else if (action === 'desk') { Object.values(backdrops).forEach(b => { if (b) b.hidden = true; }); document.body.style.overflow = ''; window.__astral?.warpToChapter(5); }
    else if (action === 'verify') { openModal('verify'); }
    else if (action === 'exitTeam') { window.__astral?.setTechTeamMode?.(false); }
    else if (action === 'refVideo') {
      const cfg = REF_VIDEO_CONFIG[arg] || REF_VIDEO_CONFIG.autonomous;
      if (refVideoKicker) refVideoKicker.textContent = cfg.kicker;
      if (refVideoTitle) refVideoTitle.textContent = cfg.title;
      if (refVideoSpecText) refVideoSpecText.textContent = cfg.specs;
      if (refVideoRulebookBtn) {
        refVideoRulebookBtn.href = cfg.rulebook;
        refVideoRulebookBtn.textContent = cfg.rulebookLabel;
      }
      openModal('refVideo');
      if (refVideoPlayer && refVideoEmpty) {
        refVideoPlayer.pause();
        const isSameSrc = refVideoPlayer.getAttribute('src') === cfg.src;
        if (!isSameSrc) {
          if (refVideoLoader) refVideoLoader.hidden = false;
          refVideoPlayer.setAttribute('src', cfg.src);
          refVideoPlayer.load();
        } else if (refVideoLoader) {
          refVideoLoader.hidden = refVideoPlayer.readyState >= 2;
        }
        refVideoPlayer.currentTime = 0;
        refVideoPlayer.hidden = false;
        refVideoEmpty.hidden = true;
        const hideVideoLoader = () => { if (refVideoLoader) refVideoLoader.hidden = true; };
        refVideoPlayer.oncanplay = hideVideoLoader;
        refVideoPlayer.onplaying = hideVideoLoader;
        refVideoPlayer.onwaiting = () => { if (refVideoLoader) refVideoLoader.hidden = false; };
        refVideoPlayer.onerror = () => {
          hideVideoLoader();
          refVideoPlayer.hidden = true;
          refVideoEmpty.hidden = false;
        };
        refVideoPlayer.play().catch(() => { });
      }
    }
    else if (action === 'register') { openRegisterGateway(arg); }
  };

  // Registration Gateway Standby Modal (opens Dec 30, 2026 at 10:00 AM IST)
  const REG_OPEN_DATE = new Date('2026-12-21T11:59:00+05:30').getTime();
  let standbyTimer = 0;
  stopStandbyClock = () => {
    clearInterval(standbyTimer);
    standbyTimer = 0;
  };
  function updateStandbyClock() {
    const diff = Math.max(0, REG_OPEN_DATE - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff / 3600000) % 24);
    const m = Math.floor((diff / 60000) % 60);
    const s = Math.floor((diff / 1000) % 60);
    const dec = Math.floor((diff % 1000) / 10);
    const pad2 = n => String(n).padStart(2, '0');
    const elD = document.getElementById('sbDays');
    const elH = document.getElementById('sbHrs');
    const elM = document.getElementById('sbMins');
    const elS = document.getElementById('sbSecs');
    const elDec = document.getElementById('sbDecs');
    if (elD) elD.textContent = pad2(d);
    if (elH) elH.textContent = pad2(h);
    if (elM) elM.textContent = pad2(m);
    if (elS) elS.textContent = pad2(s);
    if (elDec) elDec.textContent = pad2(dec);
    if (diff <= 0) stopStandbyClock();
  }
  function openRegisterGateway(catId = '') {
    if (Date.now() >= REG_OPEN_DATE) {
      openRegistration(catId);
      return;
    }
    openModal('standby');
    updateStandbyClock();
    stopStandbyClock();
    standbyTimer = setInterval(updateStandbyClock, 45);
  }
  document.getElementById('standbyGotItBtn')?.addEventListener('click', closeAllModals);
  document.getElementById('standbyArenasBtn')?.addEventListener('click', () => {
    closeAllModals();
    window.__missionAction('arenas');
  });

  document.querySelectorAll('[data-action]').forEach(el => {
    el.addEventListener('click', () => window.__missionAction(el.dataset.action));
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); window.__missionAction(el.dataset.action); }
    });
  });
  document.getElementById('headerUpdateBtn')?.addEventListener('click', () => openModal('updates'));
  document.getElementById('headerRegisterBtn')?.addEventListener('click', () => openRegisterGateway());
  document.getElementById('socialMediaBtn')?.addEventListener('click', () => {
    const inp = document.getElementById('socialTeamIdInput');
    const st = document.getElementById('socialVerifyStatus');
    const panel = document.getElementById('socialPlatformsPanel');
    const shareBtn = document.getElementById('socialShareBtn');
    if (inp) inp.value = '';
    if (shareBtn) shareBtn.disabled = true;
    if (panel) { panel.hidden = true; panel.innerHTML = ''; }
    if (st) {
      st.innerHTML = `<p class="hud-muted">Enter your Unique Team ID (<code>A27-XXXX</code>) and click <strong>Verify</strong>. Once your transaction is confirmed, the <strong>Share</strong> button will be enabled.</p>`;
    }
    openModal('social');
    setTimeout(() => inp?.focus(), 60);
  });

  // Social Media Verification & Multi-Platform Share
  (() => {
    const form = document.getElementById('socialVerifyForm');
    const input = document.getElementById('socialTeamIdInput');
    const verifyBtn = document.getElementById('socialVerifyBtn');
    const shareBtn = document.getElementById('socialShareBtn');
    const statusBox = document.getElementById('socialVerifyStatus');
    const panel = document.getElementById('socialPlatformsPanel');
    if (!form || !input || !shareBtn || !statusBox || !panel) return;

    let verifiedTeam = null;

    const resetShareLock = () => {
      verifiedTeam = null;
      shareBtn.disabled = true;
      panel.hidden = true;
      panel.innerHTML = '';
    };

    input.addEventListener('input', () => {
      if (verifiedTeam) resetShareLock();
    });

    const buildShareText = (rec) => {
      const id = rec.registration_id || 'A27';
      const team = rec.team_name || 'Our Squad';
      const arena = rec.category_name || 'MISSION AIRA A27';
      return `🚀 Our squad "${team}" (Team ID: ${id}) is officially confirmed for ${arena} at MISSION AIRA A27 · Aditya RoboVerse 2K27 (Feb 26, 2027 · Aditya Degree College, Kakinada)! #MissionAIRAA27 #AdityaRoboVerse #Robotics`;
    };

    const renderPlatforms = (rec) => {
      const text = buildShareText(rec);
      const url = location.origin && location.origin !== 'null' ? location.origin + location.pathname : 'https://missionaira27.com';
      const encText = encodeURIComponent(text);
      const encUrl = encodeURIComponent(url);
      const encAll = encodeURIComponent(`${text} ${url}`);

      const platforms = [
        {
          id: 'linkedin', name: 'LinkedIn', color: '#38bdf8',
          href: `https://www.linkedin.com/feed/?shareActive=true&text=${encAll}`,
          svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.07 12.11 17.07 13.6V19.5H20.44V13.02Z"/></svg>`,
        },
        {
          id: 'instagram', name: 'Instagram', color: '#f472b6',
          action: 'instagram',
          svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>`,
        },
        {
          id: 'facebook', name: 'Facebook', color: '#60a5fa',
          href: `https://www.facebook.com/sharer/sharer.php?u=${encUrl}&quote=${encText}`,
          svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.17 2.1 15.94 2 14.64 2C11.93 2 10 3.66 10 6.7V9.5H7V13.5H10V22H14V13.5Z"/></svg>`,
        },
        {
          id: 'twitter', name: 'Twitter / X', color: '#e2e8f0',
          href: `https://twitter.com/intent/tweet?text=${encText}&url=${encUrl}`,
          svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
        },
        {
          id: 'whatsapp', name: 'WhatsApp', color: '#4ade80',
          href: `https://wa.me/?text=${encAll}`,
          svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.1-4.2A8.5 8.5 0 1 1 20 11.5Z"/><path d="M9.5 8.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.4.5c-.1.2-.2.3-.1.5.4.8 1.2 1.6 2 2 .2.1.4 0 .5-.1l.6-.5c.2-.1.4-.2.6-.1l1.5.7c.3.1.4.3.4.5v.5c0 .4-.4.9-.9 1.1-.8.3-2.4.3-4.3-.8-1.9-1.1-3.3-3-3.7-4-.5-1.1-.3-2.1.1-2.5Z"/></svg>`,
        },
        {
          id: 'threads', name: 'Threads', color: '#cbd5e1',
          href: `https://www.threads.net/intent/post?text=${encAll}`,
          svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M16.8 12.1c-.1-2.8-1.8-4.5-4.5-4.5-1.8 0-3.2.8-3.8 2"/><path d="M12 16.5c3.2 0 5-2 5-4.5 0-4.4-3-7.5-7.4-7.5C5.7 4.5 3.5 7.4 3.5 12c0 4.8 2.8 7.5 7.6 7.5 2.4 0 4.3-.6 5.6-1.8"/><path d="M15.6 13.5c-1 .8-2.3 1.2-3.6 1.2-1.8 0-3-.9-3-2.2 0-1.4 1.3-2.3 3.2-2.3 1.7 0 3.2.6 4.4 1.7"/></svg>`,
        },
        {
          id: 'telegram', name: 'Telegram', color: '#38bdf8',
          href: `https://t.me/share/url?url=${encUrl}&text=${encText}`,
          svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M21 4L3 11.2l6.2 2.2L17.5 7.5l-5.9 7 4.9 3.7L21 4Z"/></svg>`,
        },
        {
          id: 'reddit', name: 'Reddit', color: '#fb923c',
          href: `https://www.reddit.com/submit?url=${encUrl}&title=${encText}`,
          svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="14" rx="7" ry="5.5"/><circle cx="9.6" cy="13.2" r="1" fill="currentColor" stroke="none"/><circle cx="14.4" cy="13.2" r="1" fill="currentColor" stroke="none"/><path d="M9.5 16.2c.8.6 1.6.8 2.5.8s1.7-.2 2.5-.8"/><path d="M12 8.5l1.2-3.5L17 5.3"/><circle cx="18" cy="5.5" r="1.2"/></svg>`,
        },
        {
          id: 'copy', name: 'Copy Post', color: '#a78bfa',
          action: 'copy',
          svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
        },
        ...(typeof navigator.share === 'function' ? [{
          id: 'native', name: 'More Apps', color: '#34d399',
          action: 'native',
          svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 13.3l7.5 4.4M15.7 6.3L8.2 10.7"/></svg>`,
        }] : []),
      ];

      panel.innerHTML = `
        <div class="social-platforms-head">
          <span class="hud-sublabel" style="margin:0">CHOOSE A PLATFORM TO SHARE</span>
        </div>
        <div class="social-platforms-grid">
          ${platforms.map(p => p.href
        ? `<a class="social-plat-btn" href="${p.href}" target="_blank" rel="noopener noreferrer" style="--plat-color:${p.color}"><span class="social-plat-icon">${p.svg}</span><span>${p.name}</span></a>`
        : `<button type="button" class="social-plat-btn" data-social-act="${p.action}" style="--plat-color:${p.color}"><span class="social-plat-icon">${p.svg}</span><span>${p.name}</span></button>`).join('')}
        </div>
      `;

      panel.querySelectorAll('[data-social-act]').forEach(btn => btn.addEventListener('click', async () => {
        const act = btn.dataset.socialAct;
        if (act === 'copy') {
          try {
            await navigator.clipboard.writeText(`${text} ${url}`);
            window.__flash('Celebration post copied to clipboard!');
          } catch {
            window.__flash('Copy failed — select and copy manually');
          }
        } else if (act === 'instagram') {
          try { await navigator.clipboard.writeText(`${text} ${url}`); } catch { }
          window.__flash('Post caption copied — paste into Instagram!');
          window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
        } else if (act === 'native') {
          try {
            await navigator.share({ title: 'MISSION AIRA A27', text, url });
          } catch { }
        }
      }));
    };

    shareBtn.addEventListener('click', () => {
      if (!verifiedTeam || shareBtn.disabled) return;
      renderPlatforms(verifiedTeam);
      panel.hidden = false;
    });

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const id = input.value.trim().toUpperCase();
      if (!id) return;
      resetShareLock();
      if (verifyBtn) {
        verifyBtn.disabled = true;
        setBtnOrbitLoading(verifyBtn, 'Verifying...');
      }
      statusBox.innerHTML = `<div class="hud-card hud-loading-card">${renderOrbitLoader(`Verifying transaction for ${id}...`, 'orbit-loader-sm')}</div>`;

      let found = null;
      if (GOOGLE_SCRIPT_URL) {
        try {
          const res = await fetch(`${GOOGLE_SCRIPT_URL}?verify=${encodeURIComponent(id)}`);
          const data = await res.json();
          if (data?.found && data.record) found = data.record;
        } catch { }
      }
      if (!found) {
        let list = [];
        try { list = JSON.parse(localStorage.getItem('aira27_registrations') || '[]'); } catch { }
        found = list.find(r => (r.registration_id || '').toUpperCase() === id) || null;
      }
      if (verifyBtn) {
        verifyBtn.disabled = false;
        clearBtnOrbitLoading(verifyBtn, 'Verify');
      }

      const hasPaidTx = Boolean(found && (
        String(found.pay_utr || '').trim().length >= 4 ||
        Number(found.fee || 0) > 0 ||
        found.status === 'CONFIRMED'
      ));

      if (!found) {
        statusBox.innerHTML = `<div class="hud-card"><span class="hud-no" style="color:#ff7b7b">NOT FOUND</span><p class="hud-muted">No registration record found for Team ID <strong>${escHtml(id)}</strong>. Share remains locked.</p></div>`;
        return;
      }
      if (!hasPaidTx) {
        statusBox.innerHTML = `<div class="hud-card"><span class="hud-no" style="color:#fbbf24">TRANSACTION PENDING</span><p class="hud-muted">Transaction is not yet confirmed for Team ID <strong>${escHtml(id)}</strong>. Complete payment verification to unlock Share.</p></div>`;
        return;
      }

      verifiedTeam = found;
      shareBtn.disabled = false;
      statusBox.innerHTML = `
        <div class="pass-card">
          <span class="hud-kicker">TRANSACTION SUCCESSFUL · SHARE UNLOCKED</span>
          <div class="pass-id">${escHtml(found.registration_id)}</div>
          <div class="pass-grid">
            <div><span>Team Name</span><strong>${escHtml(found.team_name || 'Squad')}</strong></div>
            <div><span>Arena</span><strong>${escHtml(found.category_name || 'MISSION AIRA A27')}</strong></div>
            <div><span>UTR / Reference</span><strong>${escHtml(found.pay_utr || 'Confirmed')}</strong></div>
            <div><span>Amount Paid</span><strong>₹${Number(found.fee || 0).toLocaleString('en-IN')}</strong></div>
          </div>
          <p class="hud-muted" style="margin:10px 0 0;font-size:12px">Click the enabled <strong>Share</strong> button above to share on LinkedIn, Instagram, Facebook, Twitter &amp; more.</p>
        </div>`;
    });
  })();
  document.getElementById('menuBtn')?.addEventListener('click', () => openModal('command'));
  document.getElementById('mobileIndexBtn')?.addEventListener('click', () => openModal('command'));

  // Support ?verify=A27-XXXX deep link from scanned QR code
  const qVerify = new URLSearchParams(location.search).get('verify');
  if (qVerify) {
    document.getElementById('verifyInput').value = qVerify;
    openModal('verify');
    lookupPass(qVerify);
  }
})();

(() => {
  const sync = () => document.documentElement.toggleAttribute('data-page-hidden', document.hidden);
  document.addEventListener('visibilitychange', sync);
  sync();
})();