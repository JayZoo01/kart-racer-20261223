// Peach Neon GP — world data: four hand-laid circuits, eight racers, twelve items.
// Everything is plain data plus a closed-spline sampler; no assets, no network.

export const ROAD_HALF = 118;

export const TRACKS = [
  {
    id: 'peach-bay',
    name: 'Peach Bay Circuit',
    tag: 'Sunset hairpins by the water',
    sky: ['#ffd9a0', '#ff9e9e'],
    ground: '#57c98a',
    groundAlt: '#4ab87d',
    road: '#3d4a6b',
    curbA: '#ff5d73',
    curbB: '#fff6ec',
    accent: '#ffb347',
    water: '#4fc3e8',
    points: [
      [0, -620], [520, -560], [760, -240], [560, 60], [820, 340],
      [560, 640], [60, 560], [-260, 760], [-700, 560], [-620, 120],
      [-880, -180], [-560, -520],
    ],
  },
  {
    id: 'lantern-night',
    name: 'Lantern Night Loop',
    tag: 'Neon streets, glowing gates',
    sky: ['#2b2a6e', '#7b4bb7'],
    ground: '#2e3a67',
    groundAlt: '#28335c',
    road: '#232946',
    curbA: '#ffcf5c',
    curbB: '#4fe3c1',
    accent: '#ff7ad9',
    water: '#3a6fd8',
    points: [
      [0, -700], [620, -620], [840, -160], [420, 40], [700, 420],
      [300, 700], [-180, 520], [-520, 760], [-860, 380], [-560, -40],
      [-900, -420], [-480, -680],
    ],
  },
  {
    id: 'coral-canyon',
    name: 'Coral Canyon Run',
    tag: 'Dusty switchbacks and cactus',
    sky: ['#ffe3b3', '#ff8f6b'],
    ground: '#e8a56b',
    groundAlt: '#dd975a',
    road: '#5b4a68',
    curbA: '#fff3e0',
    curbB: '#e4572e',
    accent: '#ffd23f',
    water: '#7fd1c0',
    points: [
      [0, -560], [480, -700], [900, -420], [640, -40], [920, 300],
      [520, 560], [120, 380], [-140, 720], [-640, 640], [-820, 180],
      [-520, -160], [-760, -560], [-320, -700],
    ],
  },
  {
    id: 'mint-meadow',
    name: 'Mint Meadow GP',
    tag: 'Picnic hills and balloon arches',
    sky: ['#b8f1ff', '#e8ffd9'],
    ground: '#7ede8f',
    groundAlt: '#6fd17f',
    road: '#46586e',
    curbA: '#ffffff',
    curbB: '#ff8fab',
    accent: '#38b2ac',
    water: '#6fd3e7',
    points: [
      [0, -640], [560, -520], [720, -80], [380, 180], [760, 520],
      [260, 720], [-240, 500], [-640, 720], [-880, 300], [-600, -120],
      [-860, -500], [-380, -660],
    ],
  },
];

export const RACERS = [
  { name: 'Momo', kart: 'Peach Rocket', body: '#ff5d8f', trim: '#ffd166', helmet: '#fff1f2', skill: 0.0 },
  { name: 'Bolt', kart: 'Volt Viper', body: '#ffd23f', trim: '#3d405b', helmet: '#22223b', skill: 0.012 },
  { name: 'Sora', kart: 'Sky Comet', body: '#4fc3e8', trim: '#ffffff', helmet: '#e0f7ff', skill: -0.006 },
  { name: 'Pesto', kart: 'Basil Buggy', body: '#38b26a', trim: '#fefae0', helmet: '#1b4332', skill: 0.008 },
  { name: 'Vio', kart: 'Grape Phantom', body: '#9b5de5', trim: '#f15bb5', helmet: '#f3e8ff', skill: 0.016 },
  { name: 'Rusty', kart: 'Canyon Mule', body: '#e4572e', trim: '#ffe8d6', helmet: '#7f4f24', skill: -0.012 },
  { name: 'Minty', kart: 'Mint Scooter', body: '#2ec4b6', trim: '#fdfffc', helmet: '#073b4c', skill: 0.004 },
  { name: 'Noir', kart: 'Midnight Ace', body: '#2b2d42', trim: '#ef476f', helmet: '#edf2f4', skill: 0.02 },
];

export const ITEMS = [
  { id: 'sunburst', name: 'Sunburst Boost', icon: '☀', color: '#ffb703', blurb: 'A burst of warm speed' },
  { id: 'bubble', name: 'Bubble Shield', icon: '◎', color: '#4fc3e8', blurb: 'Bounces trouble away' },
  { id: 'rocket', name: 'Pocket Rocket', icon: '➤', color: '#ef476f', blurb: 'Homes in, slows a rival' },
  { id: 'peel', name: 'Peach Peel', icon: '◐', color: '#ff9e6b', blurb: 'Slippery surprise behind' },
  { id: 'magnet', name: 'Line Magnet', icon: '∩', color: '#9b5de5', blurb: 'Pulls you to the racing line' },
  { id: 'star', name: 'Sparkle Star', icon: '★', color: '#ffd23f', blurb: 'Briefly untouchable' },
  { id: 'horn', name: 'Party Horn', icon: '♪', color: '#f15bb5', blurb: 'Startles nearby karts' },
  { id: 'glue', name: 'Jam Slick', icon: '⬢', color: '#c9184a', blurb: 'Sticky patch on the road' },
  { id: 'wind', name: 'Tailwind Fan', icon: '≋', color: '#90e0a8', blurb: 'Steady push for a while' },
  { id: 'anchor', name: 'Tiny Anchor', icon: '⚓', color: '#577590', blurb: 'Drops the leader a notch' },
  { id: 'swap', name: 'Swap Ribbon', icon: '⇄', color: '#f3722c', blurb: 'Trade places with a rival' },
  { id: 'triple', name: 'Triple Sunburst', icon: '☀☀', color: '#ff8500', blurb: 'Three boosts in a row' },
];

export const MODES = [
  { id: 'gp', name: 'Grand Prix', laps: 3, pace: 1.0, blurb: '3 laps · full grid · items on' },
  { id: 'sprint', name: 'Sprint', laps: 1, pace: 1.04, blurb: '1 lap · flat out from green' },
  { id: 'turbo', name: 'Turbo Cup', laps: 3, pace: 1.14, blurb: '3 laps · faster karts · item rain' },
];

// Deterministic little random generator so every render of a track matches.
export function seeded(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Sample a closed Catmull-Rom spline through the control points.
export function buildSpline(track, samplesPerSpan = 60) {
  // Control points are authored compactly, then stretched so a lap runs
  // about twenty seconds at racing speed instead of feeling like a toy loop.
  const pts = track.points.map(([x, y]) => [x * 1.45, y * 1.45]);
  const n = pts.length;
  const out = [];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    for (let j = 0; j < samplesPerSpan; j++) {
      const t = j / samplesPerSpan;
      const t2 = t * t;
      const t3 = t2 * t;
      const x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t
        + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2
        + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
      const y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t
        + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2
        + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
      out.push({ x, y });
    }
  }
  let length = 0;
  for (let i = 0; i < out.length; i++) {
    const a = out[i];
    const b = out[(i + 1) % out.length];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    a.seg = Math.hypot(dx, dy);
    a.angle = Math.atan2(dy, dx);
    a.s = length;
    length += a.seg;
  }
  return { points: out, length };
}

// Position + heading at arc distance s (wraps), shifted sideways by lateral.
export function pointAt(spline, s, lateral = 0) {
  const total = spline.length;
  const wrapped = ((s % total) + total) % total;
  const pts = spline.points;
  let lo = 0;
  let hi = pts.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (pts[mid].s <= wrapped) lo = mid; else hi = mid - 1;
  }
  const a = pts[lo];
  const b = pts[(lo + 1) % pts.length];
  const f = a.seg > 0 ? (wrapped - a.s) / a.seg : 0;
  const x = a.x + (b.x - a.x) * f;
  const y = a.y + (b.y - a.y) * f;
  const nx = -Math.sin(a.angle);
  const ny = Math.cos(a.angle);
  return { x: x + nx * lateral, y: y + ny * lateral, angle: a.angle, index: lo };
}

// Nearest spline sample near a hint index — cheap progress tracking for the player.
export function nearestIndex(spline, x, y, hint, window = 90) {
  const pts = spline.points;
  const n = pts.length;
  let best = hint;
  let bestD = Infinity;
  for (let k = -window; k <= window; k++) {
    const i = ((hint + k) % n + n) % n;
    const dx = pts[i].x - x;
    const dy = pts[i].y - y;
    const d = dx * dx + dy * dy;
    if (d < bestD) { bestD = d; best = i; }
  }
  return { index: best, dist: Math.sqrt(bestD), s: pts[best].s };
}

// Scenery anchors: trees, balloons, houses and flags kept clear of the road.
export function buildScenery(track, spline) {
  const rand = seeded(track.id.length * 7919 + track.points.length * 104729);
  const items = [];
  const kinds = ['tree', 'tree', 'balloon', 'house', 'flag', 'flower', 'rock'];
  for (let i = 0; i < 260; i++) {
    const s = rand() * spline.length;
    const side = rand() < 0.5 ? -1 : 1;
    const lateral = side * (ROAD_HALF + 70 + rand() * 520);
    const p = pointAt(spline, s, lateral);
    items.push({
      kind: kinds[Math.floor(rand() * kinds.length)],
      x: p.x, y: p.y,
      scale: 0.7 + rand() * 0.9,
      hue: rand(),
      phase: rand() * Math.PI * 2,
    });
  }
  return items;
}

// Item-box rows: two staggered lines of glowing cubes per stretch of track.
export function buildPickups(spline) {
  const boxes = [];
  const rows = 10;
  for (let r = 0; r < rows; r++) {
    const s = (r + 0.55) / rows * spline.length;
    for (const lateral of [-58, 0, 58]) {
      const p = pointAt(spline, s + lateral * 0.6, lateral);
      boxes.push({ x: p.x, y: p.y, s, lateral, active: true, timer: 0, phase: r * 1.7 + lateral });
    }
  }
  return boxes;
}
