// Peach Neon GP — race logic: grid start, spline-progress laps, item boxes,
// seven rival karts with rubber-banding, drift, drops and a podium finish.

import {
  TRACKS, RACERS, ITEMS, MODES, ROAD_HALF,
  buildSpline, pointAt, nearestIndex, buildScenery, buildPickups, seeded,
} from './world.js';
import {
  VIEW_W, VIEW_H, drawWorld, drawKart, drawPickups, drawDrops,
  drawParticles, drawHud, drawCover, drawGarage, drawFinish, drawCountdown,
} from './render.js';
import {
  ensureAudio, setEngine, beep, pickupSound, boostSound, bonkSound,
  lapSound, fanfare, toggleMute,
} from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const SHOT = params.get('shot');

const MAX_SPEED = 560;
const game = {
  screen: 'cover',
  time: 0,
  trackIndex: 0,
  modeIndex: 0,
  track: TRACKS[0],
  mode: MODES[0],
  spline: null,
  scenery: [],
  pickups: [],
  drops: [],
  particles: [],
  karts: [],
  player: null,
  countdown: 0,
  lastBeep: 9,
  raceTime: 0,
  message: '',
  messageT: 0,
  paused: false,
  rand: seeded(20261223),
};

const keys = new Set();
addEventListener('keydown', (e) => {
  ensureAudio();
  const k = e.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
  if (e.repeat) return;
  keys.add(k);
  handlePress(k);
});
addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
canvas.addEventListener('pointerdown', () => {
  ensureAudio();
  if (game.screen === 'cover') startRace();
  else if (game.screen === 'finish') toCover();
});

function down(...names) {
  return names.some((n) => keys.has(n));
}

function handlePress(k) {
  if (k === 'm') { game.message = toggleMute() ? 'SOUND OFF' : 'SOUND ON'; game.messageT = 1.2; }
  if (game.screen === 'cover') {
    if (k === 'enter') startRace();
    else if (k === 'g') game.screen = 'garage';
    else if (['1', '2', '3', '4'].includes(k)) selectTrack(Number(k) - 1);
  } else if (game.screen === 'garage') {
    if (k === 'enter') startRace();
    else if (k === 'escape' || k === 'g') game.screen = 'cover';
    else if (['1', '2', '3', '4'].includes(k)) selectTrack(Number(k) - 1);
    else if (k === 'q') selectMode((game.modeIndex + MODES.length - 1) % MODES.length);
    else if (k === 'e') selectMode((game.modeIndex + 1) % MODES.length);
  } else if (game.screen === 'race') {
    if (k === ' ') useItem();
    else if (k === 'p') game.paused = !game.paused;
    else if (k === 'r') startRace();
    else if (k === 'escape') toCover();
  } else if (game.screen === 'finish') {
    if (k === 'enter') startRace();
    else if (k === 'escape' || k === 'g') toCover();
  }
}

function selectTrack(i) {
  game.trackIndex = i;
  setupWorld();
  placeGrid();
}

function selectMode(i) {
  game.modeIndex = i;
  game.mode = MODES[i];
}

function setupWorld() {
  game.track = TRACKS[game.trackIndex];
  game.mode = MODES[game.modeIndex];
  game.spline = buildSpline(game.track);
  game.scenery = buildScenery(game.track, game.spline);
  game.pickups = buildPickups(game.spline);
  game.drops = [];
  game.particles = [];
}

function makeKart(i) {
  return {
    racer: RACERS[i],
    number: i + 1,
    isPlayer: i === 0,
    x: 0, y: 0, angle: 0,
    speed: 0, slideX: 0, slideY: 0,
    total: 0, lap: 1, rank: i + 1,
    lateral: 0, lateralTarget: 0,
    boost: 0, shield: 0, sparkle: 0, magnet: 0, wind: 0, slow: 0,
    item: null, itemTimer: 4 + game.rand() * 7,
    hint: 0, seed: i * 2.39, finished: false,
  };
}

// Two-column grid behind the start line, player on pole for the cover shot.
function placeGrid() {
  game.karts = RACERS.map((_, i) => makeKart(i));
  game.player = game.karts[0];
  const order = [0, 4, 1, 7, 2, 5, 3, 6];
  order.forEach((kartIdx, slot) => {
    const kart = game.karts[kartIdx];
    const row = Math.floor(slot / 2);
    const col = slot % 2 === 0 ? -58 : 58;
    const s = -118 - row * 124;
    const p = pointAt(game.spline, s, col);
    kart.x = p.x; kart.y = p.y; kart.angle = p.angle;
    kart.total = s;
    kart.lateral = col;
    kart.lateralTarget = col;
    kart.hint = p.index;
  });
  updateRanks();
}

function toCover() {
  setupWorld();
  placeGrid();
  game.screen = 'cover';
  game.paused = false;
  setEngine(0, false);
}

function startRace() {
  setupWorld();
  placeGrid();
  game.screen = 'race';
  game.countdown = 3.4;
  game.lastBeep = 9;
  game.raceTime = 0;
  game.message = '';
  game.paused = false;
}

function updateRanks() {
  const sorted = [...game.karts].sort((a, b) => b.total - a.total);
  sorted.forEach((k, i) => { k.rank = i + 1; });
}

function say(msg, seconds = 2.0) {
  game.message = msg;
  game.messageT = seconds;
}

function burst(x, y, colors, count = 22, speed = 240, life = 0.9) {
  for (let i = 0; i < count; i++) {
    const a = game.rand() * Math.PI * 2;
    const v = speed * (0.35 + game.rand() * 0.85);
    game.particles.push({
      x, y,
      vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60,
      life: life * (0.6 + game.rand() * 0.7),
      size: 5 + game.rand() * 8,
      color: colors[Math.floor(game.rand() * colors.length)],
      shape: game.rand() < 0.55 ? 'rect' : 'dot',
      rot: game.rand() * Math.PI,
      spin: (game.rand() - 0.5) * 9,
      gravity: 320,
    });
  }
}

function giveItem(kart) {
  // Leaders get defensive toys, the back of the pack gets rockets — classic.
  const pool = kart.rank <= 2
    ? ITEMS.filter((it) => ['peel', 'bubble', 'glue', 'horn', 'wind', 'sunburst'].includes(it.id))
    : ITEMS;
  kart.item = pool[Math.floor(game.rand() * pool.length)];
  if (kart.isPlayer) {
    pickupSound();
    say(`${kart.item.icon} ${kart.item.name.toUpperCase()}!`, 1.6);
    burst(kart.x, kart.y - 20, ['#ffd23f', '#ff8fab', '#ffffff'], 18, 200, 0.7);
  }
}

function useItem() {
  const p = game.player;
  if (!p.item || game.countdown > 0) return;
  const item = p.item;
  p.item = null;
  applyItem(p, item);
}

function applyItem(kart, item) {
  const rivals = game.karts.filter((k) => k !== kart);
  const ahead = rivals.filter((k) => k.total > kart.total)
    .sort((a, b) => a.total - b.total)[0];
  const leader = [...game.karts].sort((a, b) => b.total - a.total)[0];
  switch (item.id) {
    case 'sunburst':
      kart.boost = Math.max(kart.boost, 1.5);
      if (kart.isPlayer) boostSound();
      break;
    case 'triple':
      kart.boost = Math.max(kart.boost, 4.2);
      if (kart.isPlayer) boostSound();
      break;
    case 'bubble': kart.shield = 9; break;
    case 'star': kart.sparkle = 5; kart.boost = Math.max(kart.boost, 2.4); break;
    case 'magnet': kart.magnet = 6; break;
    case 'wind': kart.wind = 7; break;
    case 'peel':
    case 'glue': {
      const back = 58;
      game.drops.push({
        kind: item.id === 'peel' ? 'peel' : 'jam',
        x: kart.x - Math.cos(kart.angle) * back,
        y: kart.y - Math.sin(kart.angle) * back,
        owner: kart, age: 0, seed: game.rand() * 3,
      });
      break;
    }
    case 'rocket':
      if (ahead && ahead.shield <= 0 && ahead.sparkle <= 0) {
        ahead.slow = 2.6;
        burst(ahead.x, ahead.y, ['#ef476f', '#ffd23f', '#ffffff'], 26, 300, 0.9);
        if (kart.isPlayer) say(`ROCKET HIT ${ahead.racer.name.toUpperCase()}!`, 1.8);
      }
      kart.boost = Math.max(kart.boost, 0.9);
      break;
    case 'horn':
      for (const r of rivals) {
        const d = Math.hypot(r.x - kart.x, r.y - kart.y);
        if (d < 340 && r.shield <= 0 && r.sparkle <= 0) r.slow = Math.max(r.slow, 1.4);
      }
      burst(kart.x, kart.y, ['#f15bb5', '#ffffff'], 20, 380, 0.6);
      break;
    case 'anchor':
      if (leader !== kart && leader.shield <= 0) {
        leader.slow = 3.0;
        if (kart.isPlayer) say(`ANCHOR ON ${leader.racer.name.toUpperCase()}!`, 1.8);
      }
      break;
    case 'swap':
      if (ahead) {
        const tx = kart.x; const ty = kart.y; const tt = kart.total;
        kart.x = ahead.x; kart.y = ahead.y; kart.total = ahead.total;
        kart.angle = ahead.angle; kart.hint = ahead.hint;
        ahead.x = tx; ahead.y = ty; ahead.total = tt;
        burst(kart.x, kart.y, ['#f3722c', '#ffffff'], 24, 260, 0.8);
        if (kart.isPlayer) say('SWAPPED!', 1.5);
      }
      break;
    default:
      kart.boost = Math.max(kart.boost, 1.2);
  }
}

function tickTimers(kart, dt) {
  kart.boost = Math.max(0, kart.boost - dt);
  kart.shield = Math.max(0, kart.shield - dt);
  kart.sparkle = Math.max(0, kart.sparkle - dt);
  kart.magnet = Math.max(0, kart.magnet - dt);
  kart.wind = Math.max(0, kart.wind - dt);
  kart.slow = Math.max(0, kart.slow - dt);
}

function updatePlayer(dt) {
  const p = game.player;
  tickTimers(p, dt);
  const topSpeed = MAX_SPEED * game.mode.pace
    * (p.boost > 0 ? 1.42 : 1) * (p.wind > 0 ? 1.16 : 1) * (p.slow > 0 ? 0.45 : 1);
  const near = nearestIndex(game.spline, p.x, p.y, p.hint);
  p.hint = near.index;
  const offRoad = near.dist > ROAD_HALF + 6;
  if (down('w', 'arrowup')) p.speed += 430 * dt;
  else if (down('s', 'arrowdown')) p.speed -= (p.speed > 0 ? 620 : 240) * dt;
  else p.speed -= p.speed * 0.55 * dt;
  if (p.boost > 0) p.speed += 520 * dt;
  const cap = offRoad && p.sparkle <= 0 ? topSpeed * 0.52 : topSpeed;
  p.speed = Math.max(-170, Math.min(cap, p.speed));
  const steer = (down('a', 'arrowleft') ? -1 : 0) + (down('d', 'arrowright') ? 1 : 0);
  const drifting = down('shift') && Math.abs(p.speed) > 240 && steer !== 0;
  if (steer !== 0 && Math.abs(p.speed) > 12) {
    const grip = drifting ? 3.1 : 2.35;
    p.angle += steer * grip * dt * Math.min(1, Math.abs(p.speed) / 300)
      * Math.sign(p.speed);
  }
  if (drifting) {
    p.slideX += Math.cos(p.angle + Math.PI / 2) * steer * 900 * dt;
    p.slideY += Math.sin(p.angle + Math.PI / 2) * steer * 900 * dt;
    if (game.rand() < 0.75) {
      game.particles.push({
        x: p.x - Math.cos(p.angle) * 30, y: p.y - Math.sin(p.angle) * 30,
        vx: -p.slideX * 0.3, vy: -p.slideY * 0.3 - 30,
        life: 0.55, size: 7 + game.rand() * 8, color: 'rgba(255,255,255,0.85)',
        shape: 'dot', rot: 0, spin: 0, gravity: -60,
      });
    }
  }
  p.slideX *= Math.pow(0.12, dt);
  p.slideY *= Math.pow(0.12, dt);
  if (p.magnet > 0) {
    const line = pointAt(game.spline, near.s + 130, 0);
    const want = Math.atan2(line.y - p.y, line.x - p.x);
    let diff = want - p.angle;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    p.angle += diff * Math.min(1, dt * 2.4);
    p.speed += 160 * dt;
  }
  p.x += (Math.cos(p.angle) * p.speed + p.slideX) * dt;
  p.y += (Math.sin(p.angle) * p.speed + p.slideY) * dt;
  // progress + laps from the nearest spline sample, unwrapped
  const after = nearestIndex(game.spline, p.x, p.y, p.hint);
  p.hint = after.index;
  let delta = after.s - near.s;
  const len = game.spline.length;
  if (delta > len / 2) delta -= len;
  if (delta < -len / 2) delta += len;
  const beforeLap = Math.floor(Math.max(0, p.total) / len) + 1;
  p.total += delta;
  p.lap = Math.floor(Math.max(0, p.total) / len) + 1;
  if (p.lap > beforeLap && p.lap <= game.mode.laps) {
    lapSound();
    say(p.lap === game.mode.laps ? 'FINAL LAP!' : `LAP ${p.lap}/${game.mode.laps}`, 2.2);
    burst(p.x, p.y - 30, ['#ffd23f', '#4fe3c1', '#ff8fab'], 30, 300, 1);
  }
  if (offRoad && Math.abs(p.speed) > 200 && game.rand() < 0.5) {
    game.particles.push({
      x: p.x, y: p.y + 14, vx: (game.rand() - 0.5) * 120, vy: -40,
      life: 0.5, size: 6 + game.rand() * 7, color: '#c9a876',
      shape: 'dot', rot: 0, spin: 0, gravity: 200,
    });
  }
  setEngine(p.speed / MAX_SPEED, game.screen === 'race' && game.countdown <= 0);
}

function updateAI(kart, dt) {
  tickTimers(kart, dt);
  const len = game.spline.length;
  // corner caution: look ahead and ease off when the road bends hard
  const here = pointAt(game.spline, kart.total, 0);
  const aheadP = pointAt(game.spline, kart.total + 260, 0);
  let bend = Math.abs(aheadP.angle - here.angle);
  if (bend > Math.PI) bend = Math.PI * 2 - bend;
  const cornerFactor = 1 - Math.min(0.34, bend * 0.30);
  // gentle rubber-banding keeps the pack honest but beatable
  const gap = game.player.total - kart.total;
  const rubber = Math.max(-0.045, Math.min(0.055, gap / 26000));
  let target = 488 * game.mode.pace * (1 + kart.racer.skill + rubber) * cornerFactor;
  if (kart.boost > 0) target *= 1.38;
  if (kart.wind > 0) target *= 1.14;
  if (kart.slow > 0) target *= 0.42;
  kart.speed += Math.sign(target - kart.speed) * Math.min(Math.abs(target - kart.speed), 300 * dt);
  kart.total += kart.speed * dt;
  kart.lap = Math.floor(Math.max(0, kart.total) / len) + 1;
  if (game.rand() < dt * 0.14) {
    kart.lateralTarget = (game.rand() * 2 - 1) * (ROAD_HALF - 42);
  }
  kart.lateral += (kart.lateralTarget - kart.lateral) * Math.min(1, dt * 1.6);
  const p = pointAt(game.spline, kart.total, kart.lateral);
  kart.x = p.x; kart.y = p.y; kart.angle = p.angle; kart.hint = p.index;
  // rivals use their toys too
  kart.itemTimer -= dt;
  if (!kart.item && kart.itemTimer <= 0) {
    giveItem(kart);
    kart.itemTimer = 3 + game.rand() * 5;
  } else if (kart.item && kart.itemTimer <= 0) {
    applyItem(kart, kart.item);
    kart.item = null;
    kart.itemTimer = 6 + game.rand() * 8;
  }
}

function collideKarts() {
  for (let i = 0; i < game.karts.length; i++) {
    for (let j = i + 1; j < game.karts.length; j++) {
      const a = game.karts[i];
      const b = game.karts[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.hypot(dx, dy);
      if (d > 0 && d < 62) {
        const push = (62 - d) / 2;
        const nx = dx / d;
        const ny = dy / d;
        if (a.isPlayer || b.isPlayer) {
          const player = a.isPlayer ? a : b;
          const other = a.isPlayer ? b : a;
          const sign = a.isPlayer ? -1 : 1;
          if (player.sparkle > 0) {
            other.slow = Math.max(other.slow, 1.6);
          } else if (player.shield <= 0) {
            player.speed *= 0.82;
            bonkSound();
          }
          player.x += nx * push * sign;
          player.y += ny * push * sign;
          burst(player.x, player.y, ['#ffffff', '#ffd23f'], 8, 180, 0.5);
        } else {
          a.lateralTarget -= 26;
          b.lateralTarget += 26;
        }
      }
    }
  }
}

function updatePickupsAndDrops(dt) {
  for (const box of game.pickups) {
    if (!box.active) {
      box.timer -= dt;
      if (box.timer <= 0) box.active = true;
      continue;
    }
    for (const kart of game.karts) {
      if (kart.item) continue;
      if (Math.hypot(kart.x - box.x, kart.y - box.y) < 52) {
        box.active = false;
        box.timer = game.mode.id === 'turbo' ? 3.5 : 6;
        giveItem(kart);
        break;
      }
    }
  }
  for (const drop of game.drops) {
    drop.age += dt;
    if (drop.age < 0.8) continue;
    for (const kart of game.karts) {
      if (kart === drop.owner) continue;
      if (Math.hypot(kart.x - drop.x, kart.y - drop.y) < 44) {
        if (kart.shield > 0 || kart.sparkle > 0) {
          drop.age = 999;
        } else {
          kart.slow = Math.max(kart.slow, drop.kind === 'peel' ? 2.2 : 1.7);
          if (kart.isPlayer) { say('SLIPPED!', 1.4); bonkSound(); }
          burst(kart.x, kart.y, ['#ffb703', '#ff8fab'], 16, 220, 0.7);
          drop.age = 999;
        }
        break;
      }
    }
  }
  game.drops = game.drops.filter((d) => d.age < 26);
}

function updateParticles(dt) {
  for (const p of game.particles) {
    p.life -= dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += (p.gravity || 0) * dt;
    p.rot += (p.spin || 0) * dt;
  }
  game.particles = game.particles.filter((p) => p.life > 0);
}

function update(dt) {
  game.time += dt;
  if (game.messageT > 0) game.messageT -= dt;
  updateParticles(dt);
  if (game.screen !== 'race' || game.paused) return;
  if (game.countdown > 0) {
    game.countdown -= dt;
    const whole = Math.ceil(game.countdown);
    if (whole !== game.lastBeep && whole >= 0 && whole <= 3) {
      game.lastBeep = whole;
      beep(whole === 0);
      if (whole === 0) say('GO!', 0.9);
    }
    return;
  }
  game.raceTime += dt;
  updatePlayer(dt);
  for (const kart of game.karts) if (!kart.isPlayer) updateAI(kart, dt);
  collideKarts();
  updatePickupsAndDrops(dt);
  updateRanks();
  if (game.player.total >= game.mode.laps * game.spline.length) {
    game.screen = 'finish';
    fanfare();
    setEngine(0, false);
    const cam = camera();
    burst(cam.x, cam.y - 160, ['#ff5d8f', '#ffd23f', '#4fc3e8', '#38b26a', '#9b5de5'], 130, 520, 2.2);
  }
}

function camera() {
  const p = game.player;
  if (game.screen === 'cover' || game.screen === 'finish') {
    const grid = pointAt(game.spline, -260, 0);
    return { x: grid.x + 60, y: grid.y - 96, zoom: 0.82 };
  }
  const look = 130;
  return {
    x: p.x + Math.cos(p.angle) * look,
    y: p.y + Math.sin(p.angle) * look,
    zoom: 0.94,
  };
}

function render() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (game.screen === 'garage') {
    drawGarage(ctx, game, TRACKS, RACERS, ITEMS, MODES);
    return;
  }
  const cam = camera();
  const grad = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  grad.addColorStop(0, game.track.sky[0]);
  grad.addColorStop(1, game.track.sky[1]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.save();
  ctx.translate(VIEW_W / 2, VIEW_H / 2);
  ctx.scale(cam.zoom, cam.zoom);
  ctx.translate(-cam.x, -cam.y);
  drawWorld(ctx, game, cam, cam.zoom);
  drawDrops(ctx, game);
  drawPickups(ctx, game);
  const big = game.screen === 'cover';
  const sorted = [...game.karts].sort((a, b) => a.y - b.y);
  for (const kart of sorted) drawKart(ctx, kart, game.time, big);
  drawParticles(ctx, game);
  ctx.restore();
  if (game.screen === 'cover') drawCover(ctx, game);
  else if (game.screen === 'finish') drawFinish(ctx, game);
  else {
    drawHud(ctx, game);
    if (game.countdown > 0) drawCountdown(ctx, game);
    if (game.paused) {
      ctx.fillStyle = 'rgba(24,20,48,0.55)';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      ctx.font = '72px "Arial Black", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffffff';
      ctx.fillText('PAUSED', VIEW_W / 2, VIEW_H / 2);
    }
  }
}

// Deterministic staged states for the dossier screenshots (?shot=...).
function stageShot(name) {
  game.time = 2.4;
  if (name === 'cover') {
    game.screen = 'cover';
    game.player.boost = 1;
    game.karts[4].boost = 1;
  } else if (name === 'garage') {
    game.screen = 'garage';
  } else if (name === 'race') {
    game.screen = 'race';
    game.countdown = 0;
    game.raceTime = 31.4;
    const len = game.spline.length;
    const base = len * 1.34;
    const spots = [
      { total: base, lateral: -18 },
      { total: base - 150, lateral: 52 },
      { total: base + 120, lateral: 40 },
      { total: base - 300, lateral: -48 },
      { total: base - 430, lateral: 30 },
      { total: base - 560, lateral: -30 },
      { total: base - 700, lateral: 55 },
      { total: base - 850, lateral: -55 },
    ];
    game.karts.forEach((kart, i) => {
      const spot = spots[i];
      const p = pointAt(game.spline, spot.total, spot.lateral);
      kart.x = p.x; kart.y = p.y; kart.angle = p.angle;
      kart.total = spot.total; kart.lateral = spot.lateral;
      kart.hint = p.index;
      kart.lap = 2;
      kart.speed = 520;
    });
    game.player.boost = 1.2;
    game.player.shield = 4;
    game.player.item = ITEMS[0];
    game.karts[1].boost = 1;
    updateRanks();
    game.player.rank = 1;
    game.karts[2].rank = 2;
    say('LAP 2/3 — YOU LEAD!', 9);
    burst(game.player.x - 60, game.player.y + 30,
      ['#ffffff', '#ffd23f', '#ff8fab'], 26, 240, 1.2);
  } else if (name === 'finish') {
    game.screen = 'finish';
    game.raceTime = 58.7;
    game.karts.forEach((kart, i) => {
      kart.rank = i + 1;
      kart.total = game.mode.laps * game.spline.length - i * 220;
    });
    const cam = camera();
    burst(cam.x - 300, cam.y - 220, ['#ff5d8f', '#ffd23f', '#4fc3e8', '#38b26a'], 70, 460, 2.4);
    burst(cam.x + 320, cam.y - 180, ['#9b5de5', '#ffd23f', '#2ec4b6', '#ffffff'], 70, 460, 2.4);
    for (const p of game.particles) { p.x += p.vx * 0.55; p.y += p.vy * 0.55; }
  }
}

setupWorld();
placeGrid();
if (SHOT) {
  document.body.classList.add('shot');
  stageShot(SHOT);
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!SHOT) update(dt);
  render();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Small handle for automated play-testing in a headless browser.
window.__peachNeonGP = { game, startRace, useItem, stageShot, update };
