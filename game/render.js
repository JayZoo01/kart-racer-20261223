// Peach Neon GP — all drawing. Canvas-vector art, chunky shapes that stay
// readable at thumbnail size: huge title, fat karts, glowing item boxes.

import { ROAD_HALF, pointAt } from './world.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;

const FONT = '"Arial Black", "Segoe UI", system-ui, sans-serif';
const BODY = '"Segoe UI", system-ui, sans-serif';

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function text(ctx, str, x, y, size, color, align = 'center', font = FONT) {
  ctx.font = `${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
}

function outlined(ctx, str, x, y, size, fill, stroke, width) {
  ctx.font = `${size}px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.strokeText(str, x, y);
  ctx.fillStyle = fill;
  ctx.fillText(str, x, y);
}

// ---- scenery pieces -------------------------------------------------------

function drawTree(ctx, it, track, t) {
  const sway = Math.sin(t * 1.4 + it.phase) * 3;
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.beginPath(); ctx.ellipse(it.x + 8, it.y + 16, 30 * it.scale, 12 * it.scale, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#7a4a2b';
  ctx.fillRect(it.x - 5 * it.scale, it.y - 6 * it.scale, 10 * it.scale, 26 * it.scale);
  const greens = ['#2f9e5f', '#37b24d', '#51cf66', '#ff8fab'];
  ctx.fillStyle = greens[Math.floor(it.hue * greens.length)];
  for (const [dx, dy, r] of [[0, -34, 34], [-24, -14, 24], [24, -14, 24]]) {
    ctx.beginPath();
    ctx.arc(it.x + (dx + sway) * it.scale, it.y + dy * it.scale, r * it.scale, 0, 7);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath(); ctx.arc(it.x - 12 * it.scale, it.y - 46 * it.scale, 11 * it.scale, 0, 7); ctx.fill();
}

function drawBalloon(ctx, it, track, t) {
  const bob = Math.sin(t * 1.1 + it.phase) * 10;
  const colors = ['#ff5d8f', '#ffd23f', '#4fc3e8', '#9b5de5', '#2ec4b6'];
  const c = colors[Math.floor(it.hue * colors.length)];
  ctx.strokeStyle = 'rgba(40,30,60,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(it.x, it.y); ctx.lineTo(it.x, it.y - 64 * it.scale + bob); ctx.stroke();
  ctx.fillStyle = c;
  ctx.beginPath(); ctx.ellipse(it.x, it.y - 96 * it.scale + bob, 30 * it.scale, 38 * it.scale, 0, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.beginPath(); ctx.ellipse(it.x - 11 * it.scale, it.y - 112 * it.scale + bob, 9 * it.scale, 15 * it.scale, -0.4, 0, 7); ctx.fill();
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(it.x - 10 * it.scale, it.y - 58 * it.scale + bob, 20 * it.scale, 14 * it.scale);
}

function drawHouse(ctx, it, track) {
  const s = it.scale;
  const roofs = ['#e4572e', '#c9184a', '#577590', '#f4a261'];
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.beginPath(); ctx.ellipse(it.x + 10, it.y + 26 * s, 52 * s, 15 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff4e0';
  ctx.fillRect(it.x - 42 * s, it.y - 18 * s, 84 * s, 48 * s);
  ctx.fillStyle = roofs[Math.floor(it.hue * roofs.length)];
  ctx.beginPath();
  ctx.moveTo(it.x - 54 * s, it.y - 16 * s);
  ctx.lineTo(it.x, it.y - 58 * s);
  ctx.lineTo(it.x + 54 * s, it.y - 16 * s);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd166';
  ctx.fillRect(it.x - 26 * s, it.y - 4 * s, 16 * s, 16 * s);
  ctx.fillRect(it.x + 12 * s, it.y - 4 * s, 16 * s, 16 * s);
  ctx.fillStyle = '#7a4a2b';
  ctx.fillRect(it.x - 7 * s, it.y + 6 * s, 15 * s, 24 * s);
}

function drawFlag(ctx, it, track, t) {
  const s = it.scale;
  const wave = Math.sin(t * 6 + it.phase) * 4;
  ctx.strokeStyle = '#f8f9fa';
  ctx.lineWidth = 4 * s;
  ctx.beginPath(); ctx.moveTo(it.x, it.y + 24 * s); ctx.lineTo(it.x, it.y - 52 * s); ctx.stroke();
  const colors = ['#ff5d73', '#ffd23f', '#4fc3e8', '#38b26a'];
  ctx.fillStyle = colors[Math.floor(it.hue * colors.length)];
  ctx.beginPath();
  ctx.moveTo(it.x, it.y - 52 * s);
  ctx.quadraticCurveTo(it.x + 26 * s, it.y - 46 * s + wave, it.x + 46 * s, it.y - 38 * s + wave);
  ctx.quadraticCurveTo(it.x + 24 * s, it.y - 30 * s + wave, it.x, it.y - 24 * s);
  ctx.closePath(); ctx.fill();
}

function drawScenery(ctx, scenery, track, t, cam) {
  for (const it of scenery) {
    if (Math.abs(it.x - cam.x) > 980 || Math.abs(it.y - cam.y) > 640) continue;
    if (it.kind === 'tree') drawTree(ctx, it, track, t);
    else if (it.kind === 'balloon') drawBalloon(ctx, it, track, t);
    else if (it.kind === 'house') drawHouse(ctx, it, track);
    else if (it.kind === 'flag') drawFlag(ctx, it, track, t);
    else if (it.kind === 'rock') {
      ctx.fillStyle = '#9aa5b1';
      ctx.beginPath(); ctx.ellipse(it.x, it.y, 26 * it.scale, 18 * it.scale, it.hue, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      ctx.beginPath(); ctx.ellipse(it.x - 8 * it.scale, it.y - 7 * it.scale, 11 * it.scale, 7 * it.scale, it.hue, 0, 7); ctx.fill();
    } else {
      const cols = ['#ff8fab', '#ffd23f', '#ffffff', '#c77dff'];
      ctx.fillStyle = cols[Math.floor(it.hue * cols.length)];
      for (let k = 0; k < 5; k++) {
        const a = k / 5 * Math.PI * 2 + it.phase;
        ctx.beginPath();
        ctx.arc(it.x + Math.cos(a) * 10 * it.scale, it.y + Math.sin(a) * 10 * it.scale, 7 * it.scale, 0, 7);
        ctx.fill();
      }
      ctx.fillStyle = '#ffb703';
      ctx.beginPath(); ctx.arc(it.x, it.y, 6 * it.scale, 0, 7); ctx.fill();
    }
  }
}

// ---- track ----------------------------------------------------------------

function strokeSpline(ctx, spline, width, style, dash = null) {
  const pts = spline.points;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.closePath();
  ctx.lineWidth = width;
  ctx.strokeStyle = style;
  ctx.lineJoin = 'round';
  if (dash) ctx.setLineDash(dash); else ctx.setLineDash([]);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawCurbs(ctx, spline, track) {
  const pts = spline.points;
  const step = 10;
  for (let i = 0; i < pts.length; i += step) {
    const a = pts[i];
    const b = pts[(i + step) % pts.length];
    ctx.strokeStyle = (i / step) % 2 === 0 ? track.curbA : track.curbB;
    ctx.lineWidth = ROAD_HALF * 2 + 34;
    ctx.lineCap = 'butt';
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  }
}

function drawStartLine(ctx, spline) {
  const p = pointAt(spline, 0, 0);
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.angle);
  const cell = 22;
  const rows = 2;
  const cols = Math.floor(ROAD_HALF * 2 / cell);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      ctx.fillStyle = (r + c) % 2 === 0 ? '#14141f' : '#ffffff';
      ctx.fillRect(-cell / 2 + r * cell - cell / 2, -ROAD_HALF + c * cell, cell, cell);
    }
  }
  // start gantry: two posts and a banner arching over the line
  ctx.fillStyle = '#2b2d42';
  ctx.fillRect(-14, -ROAD_HALF - 66, 28, 66);
  ctx.fillRect(-14, ROAD_HALF, 28, 66);
  ctx.fillStyle = '#ff5d8f';
  roundRect(ctx, -30, -ROAD_HALF - 96, 60, ROAD_HALF * 2 + 192, 26);
  ctx.globalAlpha = 0.92; ctx.fill(); ctx.globalAlpha = 1;
  ctx.save();
  ctx.rotate(Math.PI / 2);
  text(ctx, '★ PEACH NEON GP ★', 0, 2, 44, '#ffffff');
  ctx.restore();
  ctx.restore();
}

export function drawWorld(ctx, game, cam, zoom) {
  const { track, spline, scenery } = game;
  // ground with soft checker mowing stripes
  ctx.fillStyle = track.ground;
  ctx.fillRect(cam.x - VIEW_W / zoom / 2 - 60, cam.y - VIEW_H / zoom / 2 - 60,
    VIEW_W / zoom + 120, VIEW_H / zoom + 120);
  ctx.fillStyle = track.groundAlt;
  const cell = 260;
  const x0 = Math.floor((cam.x - VIEW_W / zoom / 2) / cell) * cell;
  const y0 = Math.floor((cam.y - VIEW_H / zoom / 2) / cell) * cell;
  for (let x = x0; x < cam.x + VIEW_W / zoom / 2 + cell; x += cell) {
    for (let y = y0; y < cam.y + VIEW_H / zoom / 2 + cell; y += cell) {
      if (((x / cell) + (y / cell)) % 2 === 0) ctx.fillRect(x, y, cell, cell);
    }
  }
  drawScenery(ctx, scenery, track, game.time, cam);
  // soft shadow bed, curbs, asphalt, edge lines, dashed centre
  strokeSpline(ctx, spline, ROAD_HALF * 2 + 64, 'rgba(0,0,0,0.16)');
  drawCurbs(ctx, spline, track);
  strokeSpline(ctx, spline, ROAD_HALF * 2, track.road);
  strokeSpline(ctx, spline, ROAD_HALF * 2 - 14, 'rgba(255,255,255,0.10)');
  strokeSpline(ctx, spline, 7, 'rgba(255,255,255,0.75)', [46, 40]);
  drawStartLine(ctx, spline);
}

// ---- karts ----------------------------------------------------------------

export function drawKart(ctx, kart, t, big = false, showTag = false) {
  const racer = kart.racer;
  const s = big ? 1.34 : 1.12;
  ctx.save();
  ctx.translate(kart.x, kart.y);
  ctx.rotate(kart.angle);
  ctx.scale(s, s);
  // shadow
  ctx.fillStyle = 'rgba(10,10,30,0.30)';
  ctx.beginPath(); ctx.ellipse(4, 12, 40, 24, 0, 0, 7); ctx.fill();
  // boost flames
  if (kart.boost > 0) {
    const flick = 1 + Math.sin(t * 40 + kart.seed) * 0.35;
    for (const dy of [-13, 13]) {
      const grad = ctx.createLinearGradient(-34, dy, -34 - 62 * flick, dy);
      grad.addColorStop(0, '#fff3b0');
      grad.addColorStop(0.45, '#ffb703');
      grad.addColorStop(1, 'rgba(239,71,111,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(-32, dy - 8);
      ctx.lineTo(-34 - 64 * flick, dy);
      ctx.lineTo(-32, dy + 8);
      ctx.closePath(); ctx.fill();
    }
  }
  // wheels
  ctx.fillStyle = '#17171f';
  for (const [wx, wy] of [[24, -24], [24, 24], [-24, -25], [-24, 25]]) {
    roundRect(ctx, wx - 12, wy - 8, 24, 16, 6); ctx.fill();
    ctx.fillStyle = '#e9ecef';
    ctx.beginPath(); ctx.arc(wx, wy, 5.5, 0, 7); ctx.fill();
    ctx.fillStyle = '#17171f';
  }
  // body: nose, tub, side pods
  ctx.fillStyle = racer.body;
  ctx.beginPath();
  ctx.moveTo(44, 0);
  ctx.quadraticCurveTo(40, -20, 16, -21);
  ctx.lineTo(-26, -21);
  ctx.quadraticCurveTo(-38, -20, -38, -8);
  ctx.lineTo(-38, 8);
  ctx.quadraticCurveTo(-38, 20, -26, 21);
  ctx.lineTo(16, 21);
  ctx.quadraticCurveTo(40, 20, 44, 0);
  ctx.fill();
  ctx.strokeStyle = 'rgba(23,18,43,0.55)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = racer.trim;
  ctx.beginPath();
  ctx.moveTo(44, 0);
  ctx.quadraticCurveTo(38, -13, 20, -14);
  ctx.lineTo(6, -14); ctx.lineTo(6, 14); ctx.lineTo(20, 14);
  ctx.quadraticCurveTo(38, 13, 44, 0);
  ctx.fill();
  // racing stripe + number roundel
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.fillRect(-30, -4, 58, 8);
  ctx.beginPath(); ctx.arc(24, 0, 11, 0, 7); ctx.fill();
  text(ctx, String(kart.number), 24, 1, 15, '#22223b');
  // seat and driver
  ctx.fillStyle = '#22223b';
  roundRect(ctx, -24, -15, 30, 30, 9); ctx.fill();
  ctx.fillStyle = racer.body;
  ctx.beginPath(); ctx.arc(-9, 0, 13, 0, 7); ctx.fill();
  ctx.fillStyle = racer.helmet;
  ctx.beginPath(); ctx.arc(-7, 0, 11, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(23,18,43,0.5)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = racer.trim;
  ctx.beginPath(); ctx.arc(-7, 0, 11, -0.9, 0.9); ctx.fill();
  ctx.fillStyle = '#17324f';
  roundRect(ctx, -1, -7, 8, 14, 4); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.fillRect(2, -6, 3, 6);
  // spoiler
  ctx.fillStyle = racer.trim;
  roundRect(ctx, -46, -27, 12, 54, 5); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.fillRect(-46, -27, 5, 54);
  // shield bubble / sparkle ring
  if (kart.shield > 0 || kart.sparkle > 0) {
    ctx.strokeStyle = kart.sparkle > 0 ? 'rgba(255,210,63,0.95)' : 'rgba(120,220,255,0.9)';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 0, 52 + Math.sin(t * 7 + kart.seed) * 3, 0, 7); ctx.stroke();
    ctx.fillStyle = kart.sparkle > 0 ? 'rgba(255,210,63,0.13)' : 'rgba(120,220,255,0.13)';
    ctx.fill();
  }
  ctx.restore();
  // player arrow in races; name tags only where a screen asks for them
  if (kart.isPlayer && !big) {
    const bob = Math.sin(t * 5) * 5;
    ctx.fillStyle = '#ffd23f';
    ctx.strokeStyle = '#7a4a00';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(kart.x, kart.y - 58 * s + bob);
    ctx.lineTo(kart.x - 13, kart.y - 82 * s + bob);
    ctx.lineTo(kart.x + 13, kart.y - 82 * s + bob);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (showTag) {
    text(ctx, racer.name, kart.x, kart.y - 62 * s, 21, '#ffffff');
  }
}

export function drawPickups(ctx, game) {
  const t = game.time;
  for (const box of game.pickups) {
    if (!box.active) continue;
    const bob = Math.sin(t * 3 + box.phase) * 6;
    const spin = Math.sin(t * 2.2 + box.phase) * 0.35;
    ctx.save();
    ctx.translate(box.x, box.y + bob);
    ctx.rotate(spin);
    const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, 52);
    glow.addColorStop(0, 'rgba(255,240,170,0.95)');
    glow.addColorStop(1, 'rgba(255,190,60,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, 0, 52, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffcf3f';
    ctx.strokeStyle = '#fff7dd';
    ctx.lineWidth = 4;
    roundRect(ctx, -24, -24, 48, 48, 11); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff8fab';
    roundRect(ctx, -24, -24, 48, 15, 8); ctx.fill();
    text(ctx, '?', 0, 8, 34, '#7a3b00');
    ctx.restore();
  }
}

export function drawDrops(ctx, game) {
  for (const d of game.drops) {
    ctx.save();
    ctx.translate(d.x, d.y);
    if (d.kind === 'peel') {
      ctx.fillStyle = '#ffb703';
      for (const a of [-0.8, 0, 0.8]) {
        ctx.save(); ctx.rotate(a);
        ctx.beginPath(); ctx.ellipse(0, -13, 7, 16, 0, 0, 7); ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = '#ff8fab';
      ctx.beginPath(); ctx.arc(0, 0, 8, 0, 7); ctx.fill();
    } else {
      ctx.fillStyle = 'rgba(201,24,74,0.85)';
      ctx.beginPath(); ctx.ellipse(0, 0, 34, 22, d.seed, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.beginPath(); ctx.ellipse(-10, -6, 12, 6, d.seed, 0, 7); ctx.fill();
    }
    ctx.restore();
  }
}

export function drawParticles(ctx, game) {
  for (const p of game.particles) {
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
    ctx.fillStyle = p.color;
    if (p.shape === 'rect') {
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    } else {
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, 7); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}

// ---- HUD ------------------------------------------------------------------

function pill(ctx, x, y, w, h, label, value, accent) {
  ctx.fillStyle = 'rgba(24,20,48,0.82)';
  roundRect(ctx, x, y, w, h, 18); ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  roundRect(ctx, x, y, w, h, 18); ctx.stroke();
  text(ctx, label, x + w / 2, y + 22, 17, accent);
  text(ctx, value, x + w / 2, y + h - 27, 38, '#ffffff');
}

export function drawHud(ctx, game) {
  const p = game.player;
  pill(ctx, 26, 22, 168, 92, 'LAP', `${Math.min(p.lap, game.mode.laps)}/${game.mode.laps}`, '#ffd23f');
  pill(ctx, 210, 22, 190, 92, 'POSITION', `${p.rank}${['st', 'nd', 'rd'][p.rank - 1] || 'th'}`, '#ff8fab');
  pill(ctx, VIEW_W - 236, 22, 210, 92, 'SPEED km/h', `${Math.round(Math.abs(p.speed) * 0.42)}`, '#4fe3c1');
  // item slot
  const ix = VIEW_W - 236;
  const iy = VIEW_H - 150;
  ctx.fillStyle = 'rgba(24,20,48,0.85)';
  roundRect(ctx, ix, iy, 210, 122, 20); ctx.fill();
  ctx.strokeStyle = p.item ? p.item.color : 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 4;
  roundRect(ctx, ix, iy, 210, 122, 20); ctx.stroke();
  if (p.item) {
    text(ctx, p.item.icon, ix + 42, iy + 52, 46, p.item.color);
    text(ctx, p.item.name, ix + 132, iy + 42, 18, '#ffffff');
    text(ctx, 'SPACE to use', ix + 132, iy + 74, 16, '#ffd23f', 'center', BODY);
  } else {
    text(ctx, '?', ix + 52, iy + 56, 48, 'rgba(255,255,255,0.4)');
    text(ctx, 'grab a ? box', ix + 128, iy + 56, 18, 'rgba(255,255,255,0.75)', 'center', BODY);
  }
  // leaderboard, top-left under the pills
  const order = [...game.karts].sort((a, b) => a.rank - b.rank);
  ctx.fillStyle = 'rgba(24,20,48,0.72)';
  roundRect(ctx, 26, 130, 218, 26 + order.length * 27, 16); ctx.fill();
  order.forEach((k, i) => {
    const y = 152 + i * 27;
    ctx.fillStyle = k.racer.body;
    ctx.beginPath(); ctx.arc(52, y, 9, 0, 7); ctx.fill();
    text(ctx, `${k.rank}. ${k.racer.name}${k.isPlayer ? ' (you)' : ''}`,
      70, y, 18, k.isPlayer ? '#ffd23f' : '#ffffff', 'left', BODY);
  });
  // minimap bottom-left
  drawMinimap(ctx, game, 26, VIEW_H - 216, 218, 188);
  // race clock + track name, top centre
  ctx.fillStyle = 'rgba(24,20,48,0.72)';
  roundRect(ctx, VIEW_W / 2 - 190, 22, 380, 64, 18); ctx.fill();
  text(ctx, game.track.name.toUpperCase(), VIEW_W / 2, 44, 21, '#ffffff');
  text(ctx, formatTime(game.raceTime), VIEW_W / 2, 70, 20, '#ffd23f', 'center', BODY);
  if (game.message && game.messageT > 0) {
    outlined(ctx, game.message, VIEW_W / 2, 168, 54, '#ffffff', '#c9184a', 10);
  }
}

export function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec - m * 60;
  return `${m}:${s.toFixed(1).padStart(4, '0')}`;
}

function drawMinimap(ctx, game, x, y, w, h) {
  ctx.fillStyle = 'rgba(24,20,48,0.78)';
  roundRect(ctx, x, y, w, h, 16); ctx.fill();
  const pts = game.spline.points;
  let minX = 1e9; let maxX = -1e9; let minY = 1e9; let maxY = -1e9;
  for (const p of pts) {
    minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
    minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
  }
  const sc = Math.min((w - 28) / (maxX - minX), (h - 28) / (maxY - minY));
  const ox = x + w / 2 - (minX + maxX) / 2 * sc;
  const oy = y + h / 2 - (minY + maxY) / 2 * sc;
  ctx.beginPath();
  pts.forEach((p, i) => {
    const px = ox + p.x * sc;
    const py = oy + p.y * sc;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  });
  ctx.closePath();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 9;
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.strokeStyle = '#3d4a6b';
  ctx.lineWidth = 5;
  ctx.stroke();
  for (const k of game.karts) {
    ctx.fillStyle = k.racer.body;
    ctx.strokeStyle = k.isPlayer ? '#ffd23f' : '#ffffff';
    ctx.lineWidth = k.isPlayer ? 3 : 1.5;
    ctx.beginPath(); ctx.arc(ox + k.x * sc, oy + k.y * sc, k.isPlayer ? 7 : 5, 0, 7);
    ctx.fill(); ctx.stroke();
  }
}

// ---- full screens ---------------------------------------------------------

export function drawCover(ctx, game) {
  // sunset wash over the live grid scene
  const grad = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  grad.addColorStop(0, 'rgba(255,150,120,0.30)');
  grad.addColorStop(0.55, 'rgba(255,93,143,0.10)');
  grad.addColorStop(1, 'rgba(43,45,66,0.42)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  // checkered ribbon behind the title
  for (let i = 0; i < 40; i++) {
    for (let r = 0; r < 2; r++) {
      ctx.fillStyle = (i + r) % 2 === 0 ? 'rgba(20,20,31,0.9)' : 'rgba(255,255,255,0.92)';
      ctx.fillRect(i * 32, 26 + r * 32, 32, 32);
    }
  }
  outlined(ctx, 'PEACH NEON', VIEW_W / 2, 168, 118, '#ffffff', '#c9184a', 20);
  outlined(ctx, 'GRAND PRIX', VIEW_W / 2, 262, 96, '#ffd23f', '#7a3b00', 18);
  text(ctx, '★ KART RACER ★', VIEW_W / 2, 332, 34, '#ffffff');
  // scope pills — the whole game in one glance
  const pills = ['8 KARTS', '4 TRACKS', '12 ITEMS', '3 LAPS', '3 MODES'];
  const colors = ['#ff5d8f', '#4fc3e8', '#ffd23f', '#38b26a', '#9b5de5'];
  let px = VIEW_W / 2 - (pills.length * 196 - 16) / 2;
  pills.forEach((label, i) => {
    ctx.fillStyle = colors[i];
    roundRect(ctx, px, 560, 180, 56, 28); ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4;
    roundRect(ctx, px, 560, 180, 56, 28); ctx.stroke();
    text(ctx, label, px + 90, 589, 27, '#ffffff');
    px += 196;
  });
  const pulse = 1 + Math.sin(game.time * 4) * 0.04;
  ctx.save();
  ctx.translate(VIEW_W / 2, 664);
  ctx.scale(pulse, pulse);
  outlined(ctx, 'PRESS ENTER TO RACE', 0, 0, 40, '#ffffff', '#2b2d42', 9);
  ctx.restore();
  text(ctx, 'WASD / arrows drive · SHIFT drift · SPACE item · G garage · 1–4 track',
    VIEW_W / 2, 706, 19, 'rgba(255,255,255,0.92)', 'center', BODY);
}

export function drawGarage(ctx, game, tracks, racers, items, modes) {
  const grad = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  grad.addColorStop(0, '#2b2d5c');
  grad.addColorStop(1, '#7b2d5b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  outlined(ctx, 'GARAGE & CIRCUITS', VIEW_W / 2, 58, 58, '#ffffff', '#c9184a', 12);
  text(ctx, 'Pick a track (1–4), a mode (Q / E), then ENTER to race',
    VIEW_W / 2, 108, 21, '#ffe8f3', 'center', BODY);
  // track cards
  tracks.forEach((track, i) => {
    const x = 44 + i * 306;
    const y = 140;
    const selected = game.trackIndex === i;
    ctx.fillStyle = selected ? '#ffffff' : 'rgba(255,255,255,0.16)';
    roundRect(ctx, x, y, 282, 196, 20); ctx.fill();
    if (selected) {
      ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 6;
      roundRect(ctx, x, y, 282, 196, 20); ctx.stroke();
    }
    // mini circuit squiggle from the real control points
    const pts = track.points;
    ctx.beginPath();
    pts.forEach((p, j) => {
      const px = x + 141 + p[0] * 0.115;
      const py = y + 84 + p[1] * 0.082;
      if (j === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.strokeStyle = selected ? track.curbA : '#ffffff';
    ctx.lineWidth = 13; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.strokeStyle = track.road;
    ctx.lineWidth = 8; ctx.stroke();
    text(ctx, `${i + 1}. ${track.name}`, x + 141, y + 158, 21, selected ? '#2b2d42' : '#ffffff');
    text(ctx, track.tag, x + 141, y + 182, 16, selected ? '#6c757d' : '#e8e8ff', 'center', BODY);
  });
  // mode pills
  let mx = VIEW_W / 2 - 470;
  modes.forEach((mode, i) => {
    const selected = game.modeIndex === i;
    ctx.fillStyle = selected ? '#ffd23f' : 'rgba(255,255,255,0.16)';
    roundRect(ctx, mx, 362, 300, 66, 20); ctx.fill();
    text(ctx, mode.name.toUpperCase(), mx + 150, 386, 25, selected ? '#5c3a00' : '#ffffff');
    text(ctx, mode.blurb, mx + 150, 412, 16, selected ? '#7a5a00' : '#e8e8ff', 'center', BODY);
    mx += 320;
  });
  // the eight karts in a row
  text(ctx, 'THE GRID — 8 KARTS', 64, 470, 24, '#ffd23f', 'left');
  racers.forEach((racer, i) => {
    const x = 132 + i * 145;
    const ghost = {
      x, y: 536, angle: -0.5, racer, number: i + 1,
      boost: i === 0 ? 1 : 0, shield: 0, sparkle: 0, seed: i * 2.3, isPlayer: i === 0,
    };
    drawKart(ctx, ghost, game.time, true);
    text(ctx, racer.name, x, 606, 20, '#ffffff');
    text(ctx, racer.kart, x, 630, 15, '#e8e8ff', 'center', BODY);
  });
  // item strip
  text(ctx, '12 ITEMS IN EVERY ? BOX', 64, 668, 22, '#ffd23f', 'left');
  items.forEach((item, i) => {
    const x = 430 + i * 68;
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    roundRect(ctx, x - 29, 640, 58, 58, 14); ctx.fill();
    text(ctx, item.icon, x, 670, item.icon.length > 1 ? 24 : 32, item.color);
  });
}

export function drawFinish(ctx, game) {
  const grad = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  grad.addColorStop(0, 'rgba(43,45,92,0.55)');
  grad.addColorStop(1, 'rgba(123,45,91,0.72)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  for (let i = 0; i < 40; i++) {
    for (let r = 0; r < 2; r++) {
      ctx.fillStyle = (i + r) % 2 === 0 ? '#14141f' : '#ffffff';
      ctx.fillRect(i * 32, r * 32, 32, 32);
    }
  }
  const p = game.player;
  const won = p.rank === 1;
  outlined(ctx, won ? '🏆 YOU WIN!' : `FINISHED ${p.rank}${['st', 'nd', 'rd'][p.rank - 1] || 'th'}`,
    VIEW_W / 2, 128, 92, '#ffd23f', '#7a3b00', 18);
  text(ctx, `${game.track.name} · ${game.mode.name} · ${formatTime(game.raceTime)}`,
    VIEW_W / 2, 192, 26, '#ffffff', 'center', BODY);
  // podium: top three karts on steps
  const order = [...game.karts].sort((a, b) => a.rank - b.rank);
  const steps = [
    { kart: order[1], x: 268, h: 104, label: '2' },
    { kart: order[0], x: 520, h: 164, label: '1' },
    { kart: order[2], x: 772, h: 72, label: '3' },
  ];
  for (const step of steps) {
    if (!step.kart) continue;
    const baseY = 598;
    ctx.fillStyle = step.label === '1' ? '#ffd23f' : '#e9ecef';
    roundRect(ctx, step.x - 118, baseY - step.h, 236, step.h, 14); ctx.fill();
    text(ctx, step.label, step.x, baseY - step.h / 2, 64, 'rgba(43,45,66,0.55)');
    const ghost = { ...step.kart, x: step.x, y: baseY - step.h - 66, angle: -0.35, boost: step.label === '1' ? 1 : 0 };
    drawKart(ctx, ghost, game.time, true);
    text(ctx, step.kart.racer.name, step.x, baseY - step.h - 138, 30, '#ffffff');
  }
  // full results, right side
  ctx.fillStyle = 'rgba(24,20,48,0.8)';
  roundRect(ctx, VIEW_W - 330, 232, 292, 40 + order.length * 34, 18); ctx.fill();
  text(ctx, 'RESULTS', VIEW_W - 184, 258, 24, '#ffd23f');
  order.forEach((k, i) => {
    const y = 292 + i * 34;
    ctx.fillStyle = k.racer.body;
    ctx.beginPath(); ctx.arc(VIEW_W - 292, y, 11, 0, 7); ctx.fill();
    text(ctx, `${k.rank}. ${k.racer.name} — ${k.racer.kart}`,
      VIEW_W - 268, y, 19, k.isPlayer ? '#ffd23f' : '#ffffff', 'left', BODY);
  });
  outlined(ctx, 'ENTER — RACE AGAIN', VIEW_W / 2, 668, 36, '#ffffff', '#2b2d42', 8);
}

export function drawCountdown(ctx, game) {
  const n = Math.ceil(game.countdown);
  const label = game.countdown > 0 ? String(Math.min(3, n)) : 'GO!';
  const frac = game.countdown > 0 ? 1 - (game.countdown % 1) : 1;
  ctx.save();
  ctx.translate(VIEW_W / 2, VIEW_H / 2 - 60);
  const scale = 0.7 + frac * 0.5;
  ctx.scale(scale, scale);
  outlined(ctx, label, 0, 0, label === 'GO!' ? 150 : 190,
    label === 'GO!' ? '#51cf66' : '#ffd23f', '#2b2d42', 22);
  ctx.restore();
  text(ctx, `${game.track.name} · ${game.mode.name} · ${game.mode.laps} lap${game.mode.laps > 1 ? 's' : ''}`,
    VIEW_W / 2, VIEW_H / 2 + 110, 30, '#ffffff');
}
