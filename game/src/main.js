// Twinlight Atelier — a spot-the-difference hunt across six hand-painted scenes.
// Two near-identical pictures sit side by side; click either one where they differ.
// Find every difference before the light runs out: combos raise the score, wrong
// clicks cost time, and three hints per scene will ring one hiding place for you.

import { SCENES_A } from './scenes-a.js';
import { SCENES_B } from './scenes-b.js';
import { circle, ellipse, line, rr, text } from './art.js';
import { isMuted, playClick, playFind, playHint, playLose, playMiss, playTick, playWin, setMuted } from './audio.js';

const SCENES = [...SCENES_A, ...SCENES_B];
const W = 1280;
const H = 720;
const PANEL_W = 600;
const PANEL_H = 450;
const PANEL_Y = 104;
const PANEL_X = [24, 656];

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const panelCanvas = [document.createElement('canvas'), document.createElement('canvas')];
for (const c of panelCanvas) { c.width = PANEL_W; c.height = PANEL_H; }

// ---------- saved progress ----------
function loadSave() {
  try {
    const raw = localStorage.getItem('twinlight-atelier-v1');
    if (raw) return { unlocked: 1, stars: {}, best: 0, ...JSON.parse(raw) };
  } catch { /* private mode: play without saving */ }
  return { unlocked: 1, stars: {}, best: 0 };
}
const save = loadSave();
function persist() {
  try { localStorage.setItem('twinlight-atelier-v1', JSON.stringify(save)); } catch { /* ignore */ }
}

// ---------- game state ----------
const game = {
  mode: 'menu', // menu | play | paused | complete | timeup | campaign
  level: 0,
  found: new Set(),
  timeLeft: 0,
  score: 0,
  totalScore: 0,
  combo: 0,
  bestCombo: 0,
  misses: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  message: '',
  messageUntil: 0,
  hintId: null,
  hintUntil: 0,
  marks: [], // {x, y, at} find pulses
  wrongs: [], // {panel, x, y, at}
  particles: [],
  shakeUntil: 0,
  magnifier: false,
  mouse: { x: -100, y: -100 },
  cross: { panel: 0, x: 300, y: 225, active: false },
  lastTickSecond: -1,
  shot: null,
  frozenT: null,
};

let buttons = [];
let startStamp = performance.now();
const menuMinis = [];

function scene() { return SCENES[game.level]; }
function remaining() { return scene().diffs.length - game.found.size; }
function nowSec() { return game.frozenT !== null ? game.frozenT : (performance.now() - startStamp) / 1000; }

function announce(msg) { statusEl.textContent = msg; }

function startLevel(index, keepTotal = true) {
  game.level = index;
  game.mode = 'play';
  game.found = new Set();
  game.timeLeft = scene().time;
  game.score = 0;
  game.combo = 0;
  game.bestCombo = 0;
  game.misses = 0;
  game.hintsLeft = 3;
  game.hintsUsed = 0;
  game.marks = [];
  game.wrongs = [];
  game.particles = [];
  game.hintId = null;
  game.lastTickSecond = -1;
  if (!keepTotal) game.totalScore = 0;
  setMessage(`${scene().name} — find ${scene().diffs.length} differences!`);
  announce(`${scene().name}. Find ${scene().diffs.length} differences. ${scene().time} seconds.`);
}

function setMessage(msg, seconds = 3.2) {
  game.message = msg;
  game.messageUntil = nowSec() + seconds;
}

function burst(x, y, panel) {
  const px = PANEL_X[panel] + x;
  const py = PANEL_Y + y;
  for (let i = 0; i < 22; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 40 + Math.random() * 130;
    game.particles.push({
      x: px, y: py, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 50,
      at: nowSec(), life: 0.65 + Math.random() * 0.4,
      color: ['#ffd94d', '#7fe8c9', '#ff9eb8', '#ffffff'][i % 4],
      r: 2 + Math.random() * 3.4,
    });
  }
}

function tryMark(panel, x, y) {
  if (game.mode !== 'play') return;
  const diffs = scene().diffs;
  let best = null;
  let bestDist = Infinity;
  for (const d of diffs) {
    if (game.found.has(d.id)) continue;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist < bestDist) { bestDist = dist; best = d; }
  }
  if (best && bestDist <= best.r + 8) {
    game.found.add(best.id);
    game.combo += 1;
    game.bestCombo = Math.max(game.bestCombo, game.combo);
    const gained = 100 + (game.combo - 1) * 25;
    game.score += gained;
    game.marks.push({ x: best.x, y: best.y, at: nowSec() });
    burst(best.x, best.y, panel);
    burst(best.x, best.y, 1 - panel);
    playFind(game.combo);
    if (remaining() === 0) {
      finishLevel();
    } else {
      setMessage(`Found: ${best.label}. +${gained}${game.combo > 1 ? `  Combo x${game.combo}!` : ''}  ${remaining()} to go.`);
      announce(`Found. ${remaining()} differences remain.`);
    }
  } else {
    game.combo = 0;
    game.misses += 1;
    game.score = Math.max(0, game.score - 25);
    game.timeLeft = Math.max(0, game.timeLeft - 4);
    game.wrongs.push({ panel, x, y, at: nowSec() });
    game.shakeUntil = nowSec() + 0.32;
    playMiss();
    setMessage('Not there — the twins agree on that spot. −4 seconds.');
    announce('Wrong spot. Minus four seconds.');
    if (game.timeLeft <= 0) timeUp();
  }
}

function useHint() {
  if (game.mode !== 'play' || game.hintsLeft <= 0) return;
  const left = scene().diffs.filter((d) => !game.found.has(d.id));
  if (!left.length) return;
  const pick = left[Math.floor(Math.random() * left.length)];
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.combo = 0;
  game.score = Math.max(0, game.score - 50);
  game.hintId = pick.id;
  game.hintUntil = nowSec() + 2.8;
  playHint();
  setMessage('A hint rings one hiding place — look at both pictures!');
}

function starsFor() {
  if (game.misses === 0 && game.hintsUsed <= 1) return 3;
  if (game.misses <= 3 && game.hintsUsed <= 2) return 2;
  return 1;
}

function finishLevel() {
  const timeBonus = Math.round(game.timeLeft) * 5;
  game.score += timeBonus;
  game.totalScore += game.score;
  const stars = starsFor();
  save.stars[scene().id] = Math.max(save.stars[scene().id] || 0, stars);
  save.unlocked = Math.max(save.unlocked, Math.min(SCENES.length, game.level + 2));
  save.best = Math.max(save.best, game.totalScore);
  persist();
  game.mode = game.level === SCENES.length - 1 ? 'campaign' : 'complete';
  game.timeBonus = timeBonus;
  game.earnedStars = stars;
  playWin();
  setMessage(`Scene complete! Time bonus +${timeBonus}.`, 6);
  announce(`Scene complete. Score ${game.score}.`);
}

function timeUp() {
  game.mode = 'timeup';
  playLose();
  announce(`Time up. ${remaining()} differences were still hiding.`);
}

// ---------- painting ----------
function paintPanels(t) {
  const s = scene();
  const left = panelCanvas[0].getContext('2d');
  const right = panelCanvas[1].getContext('2d');
  left.clearRect(0, 0, PANEL_W, PANEL_H);
  right.clearRect(0, 0, PANEL_W, PANEL_H);
  s.paint(left, () => false, t);
  s.paint(right, () => true, t);
}

function drawBackdrop(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#191430');
  g.addColorStop(0.55, '#241b42');
  g.addColorStop(1, '#17122c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) {
    const x = (i * 197.3) % W;
    const y = (i * 89.7) % H;
    const tw = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 1.8 + i * 2.1));
    circle(ctx, x, y, 1.4, `rgba(255,240,210,${tw})`);
  }
}

function button(x, y, w, h, label, action, opts = {}) {
  buttons.push({ x, y, w, h, label, action, disabled: !!opts.disabled });
  const hover = !opts.disabled && game.mouse.x >= x && game.mouse.x <= x + w && game.mouse.y >= y && game.mouse.y <= y + h;
  rr(ctx, x, y + (hover ? -1 : 0), w, h, h / 2, opts.disabled ? 'rgba(90,84,120,0.5)' : (opts.primary ? '#e4572e' : 'rgba(64,52,110,0.92)'));
  ctx.strokeStyle = hover ? '#ffd94d' : 'rgba(255,220,160,0.35)';
  ctx.lineWidth = hover ? 2.4 : 1.4;
  ctx.beginPath();
  ctx.roundRect(x, y + (hover ? -1 : 0), w, h, h / 2);
  ctx.stroke();
  text(ctx, label, x + w / 2, y + h / 2 + (hover ? -1 : 0) + 1, opts.size || 17, opts.disabled ? '#9a94b8' : '#fff6e6', 'center', 700, 'Verdana, sans-serif');
}

function pill(x, y, w, h, label, value, accent = '#ffd94d') {
  rr(ctx, x, y, w, h, h / 2, 'rgba(20,15,40,0.72)');
  ctx.strokeStyle = 'rgba(255,220,160,0.28)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.stroke();
  text(ctx, label, x + 16, y + h / 2 + 1, 12, '#b8aede', 'left', 700, 'Verdana, sans-serif');
  text(ctx, value, x + w - 14, y + h / 2 + 1, 21, accent, 'right', 800, 'Verdana, sans-serif');
}

function drawHud(t) {
  const s = scene();
  text(ctx, 'TWINLIGHT ATELIER', 24, 30, 15, '#ffd94d', 'left', 700, 'Verdana, sans-serif');
  text(ctx, `${game.level + 1}. ${s.name}`, 24, 62, 30, '#fff6e6', 'left', 700, 'Georgia, serif');
  text(ctx, s.sub, 24, 86, 14, '#b8aede', 'left', 400, 'Georgia, serif');
  pill(452, 18, 196, 44, 'FOUND', `${game.found.size} / ${s.diffs.length}`, '#7fe8c9');
  const urgent = game.timeLeft <= 15 && game.mode === 'play';
  pill(660, 18, 196, 44, 'LEFT TO FIND', `${remaining()}`, remaining() ? '#ffd94d' : '#7fe8c9');
  pill(868, 18, 176, 44, 'SCORE', `${game.score}`, '#ff9eb8');
  // timer
  const frac = Math.max(0, game.timeLeft / s.time);
  rr(ctx, 452, 74, 592, 14, 7, 'rgba(20,15,40,0.8)');
  const barColor = urgent ? (Math.sin(t * 9) > 0 ? '#ff5a4d' : '#ff9a3d') : '#f2a541';
  if (frac > 0) rr(ctx, 452, 74, Math.max(14, 592 * frac), 14, 7, barColor);
  const secs = Math.ceil(game.timeLeft);
  text(ctx, `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`, 1062, 82, 22, urgent ? '#ff7a6d' : '#fff6e6', 'left', 800, 'Verdana, sans-serif');
  if (game.combo > 1 && game.mode === 'play') {
    text(ctx, `COMBO x${game.combo}`, 1256, 64, 15, '#ffd94d', 'right', 800, 'Verdana, sans-serif');
  }
  button(1056, 14, 96, 38, `Hint ×${game.hintsLeft}`, useHint, { disabled: game.hintsLeft <= 0 || game.mode !== 'play', size: 15 });
  button(1160, 14, 96, 38, game.magnifier ? 'Lens ON' : 'Lens', () => { game.magnifier = !game.magnifier; playClick(); }, { size: 15 });
}

function drawPanels(t) {
  const shake = nowSec() < game.shakeUntil ? Math.sin(nowSec() * 70) * 5 : 0;
  for (let p = 0; p < 2; p++) {
    const x = PANEL_X[p] + shake;
    // frame
    rr(ctx, x - 7, PANEL_Y - 7, PANEL_W + 14, PANEL_H + 14, 16, '#0f0b22');
    ctx.strokeStyle = p === 0 ? 'rgba(127,232,201,0.55)' : 'rgba(255,158,184,0.55)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.roundRect(x - 7, PANEL_Y - 7, PANEL_W + 14, PANEL_H + 14, 16);
    ctx.stroke();
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, PANEL_Y, PANEL_W, PANEL_H, 10);
    ctx.clip();
    ctx.drawImage(panelCanvas[p], x, PANEL_Y);
    // found markers on both twins
    for (const d of scene().diffs) {
      if (!game.found.has(d.id)) continue;
      const pulse = 1 + 0.07 * Math.sin(t * 3.4 + d.x);
      ctx.strokeStyle = '#2ee6a8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(x + d.x, PANEL_Y + d.y, (d.r - 2) * pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.9)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(x + d.x, PANEL_Y + d.y, (d.r - 7) * pulse, 0, Math.PI * 2);
      ctx.stroke();
      circle(ctx, x + d.x + (d.r - 2) * 0.72, PANEL_Y + d.y - (d.r - 2) * 0.72, 11, '#2ee6a8');
      line(ctx, x + d.x + (d.r - 2) * 0.72 - 5, PANEL_Y + d.y - (d.r - 2) * 0.72, x + d.x + (d.r - 2) * 0.72 - 1.5, PANEL_Y + d.y - (d.r - 2) * 0.72 + 4, '#0c2e22', 3);
      line(ctx, x + d.x + (d.r - 2) * 0.72 - 1.5, PANEL_Y + d.y - (d.r - 2) * 0.72 + 4, x + d.x + (d.r - 2) * 0.72 + 5.5, PANEL_Y + d.y - (d.r - 2) * 0.72 - 4.5, '#0c2e22', 3);
    }
    // hint ring
    if (game.hintId && nowSec() < game.hintUntil) {
      const d = scene().diffs.find((v) => v.id === game.hintId);
      if (d && !game.found.has(d.id)) {
        const k = 1 - (game.hintUntil - nowSec()) / 2.8;
        const r = d.r + 34 * (1 - k) + 6 * Math.sin(t * 10);
        ctx.strokeStyle = '#ffd94d';
        ctx.lineWidth = 4.5;
        ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.arc(x + d.x, PANEL_Y + d.y, r, t * 2, t * 2 + Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    // reveal missed on time-up
    if (game.mode === 'timeup') {
      for (const d of scene().diffs) {
        if (game.found.has(d.id)) continue;
        ctx.strokeStyle = '#ff5a4d';
        ctx.lineWidth = 3.6;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.arc(x + d.x, PANEL_Y + d.y, d.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    // wrong marks
    for (const w of game.wrongs) {
      const age = nowSec() - w.at;
      if (age > 0.9 || w.panel !== p) continue;
      const a = 1 - age / 0.9;
      line(ctx, x + w.x - 13, PANEL_Y + w.y - 13, x + w.x + 13, PANEL_Y + w.y + 13, `rgba(255,90,77,${a})`, 6);
      line(ctx, x + w.x + 13, PANEL_Y + w.y - 13, x + w.x - 13, PANEL_Y + w.y + 13, `rgba(255,90,77,${a})`, 6);
    }
    // keyboard crosshair
    if (game.cross.active && game.cross.panel === p && game.mode === 'play') {
      const cx = x + game.cross.x;
      const cy = PANEL_Y + game.cross.y;
      ctx.strokeStyle = '#ffd94d';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(cx, cy, 20, 0, Math.PI * 2);
      ctx.stroke();
      line(ctx, cx - 30, cy, cx - 10, cy, '#ffd94d', 2.6);
      line(ctx, cx + 10, cy, cx + 30, cy, '#ffd94d', 2.6);
      line(ctx, cx, cy - 30, cx, cy - 10, '#ffd94d', 2.6);
      line(ctx, cx, cy + 10, cx, cy + 30, '#ffd94d', 2.6);
    }
    ctx.restore();
    text(ctx, p === 0 ? 'ORIGINAL' : 'THE TWIN', x + PANEL_W / 2, PANEL_Y + PANEL_H + 26, 13, p === 0 ? '#7fe8c9' : '#ff9eb8', 'center', 800, 'Verdana, sans-serif');
  }
  // magnifier lens over the hovered panel
  if (game.magnifier && game.mode === 'play') {
    const p = panelAt(game.mouse.x, game.mouse.y);
    if (p >= 0) {
      const sx = game.mouse.x - PANEL_X[p];
      const sy = game.mouse.y - PANEL_Y;
      const R = 96;
      const zoom = 1.9;
      ctx.save();
      ctx.beginPath();
      ctx.arc(game.mouse.x, game.mouse.y, R, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(panelCanvas[p], sx - R / zoom, sy - R / zoom, (2 * R) / zoom, (2 * R) / zoom,
        game.mouse.x - R, game.mouse.y - R, 2 * R, 2 * R);
      ctx.restore();
      ctx.strokeStyle = '#ffd94d';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(game.mouse.x, game.mouse.y, R, 0, Math.PI * 2);
      ctx.stroke();
      line(ctx, game.mouse.x + R * 0.72, game.mouse.y + R * 0.72, game.mouse.x + R * 1.18, game.mouse.y + R * 1.18, '#8a6242', 13);
    }
  }
}

function drawFooter(t) {
  // message banner
  if (game.message && nowSec() < game.messageUntil) {
    rr(ctx, 290, 588, 700, 40, 20, 'rgba(15,11,34,0.88)');
    ctx.strokeStyle = 'rgba(255,217,77,0.5)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(290, 588, 700, 40, 20);
    ctx.stroke();
    text(ctx, game.message, 640, 609, 17, '#fff6e6', 'center', 600, 'Georgia, serif');
  }
  // found checklist chips
  const diffs = scene().diffs;
  const chipW = Math.min(118, 980 / diffs.length - 8);
  const totalW = diffs.length * (chipW + 8) - 8;
  let cx = 640 - totalW / 2;
  for (let i = 0; i < diffs.length; i++) {
    const got = game.found.has(diffs[i].id);
    rr(ctx, cx, 640, chipW, 34, 17, got ? 'rgba(46,230,168,0.22)' : 'rgba(64,52,110,0.55)');
    ctx.strokeStyle = got ? '#2ee6a8' : 'rgba(184,174,222,0.4)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(cx, 640, chipW, 34, 17);
    ctx.stroke();
    text(ctx, got ? `✓ ${i + 1}` : `? ${i + 1}`, cx + chipW / 2, 658, 16, got ? '#7fe8c9' : '#b8aede', 'center', 800, 'Verdana, sans-serif');
    cx += chipW + 8;
  }
  text(ctx, 'Click either picture where they differ  ·  H hint  ·  Z lens  ·  Arrows + Enter mark  ·  P pause  ·  M mute',
    640, 698, 14, '#8f86b8', 'center', 400, 'Verdana, sans-serif');
  button(24, 640, 104, 38, 'Scenes', () => { game.mode = 'menu'; playClick(); }, { size: 15 });
  button(1152, 640, 104, 38, isMuted() ? 'Unmute' : 'Mute', () => { setMuted(!isMuted()); }, { size: 15 });
}

function drawParticles(dt) {
  game.particles = game.particles.filter((p) => nowSec() - p.at < p.life);
  for (const p of game.particles) {
    const age = nowSec() - p.at;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 260 * dt;
    circle(ctx, p.x, p.y, p.r * (1 - age / p.life), p.color);
  }
}

function overlayCard(title, lines, accent = '#ffd94d') {
  ctx.fillStyle = 'rgba(12,8,28,0.66)';
  ctx.fillRect(0, 0, W, H);
  rr(ctx, 390, 196, 500, 330, 24, 'rgba(30,22,58,0.97)');
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.roundRect(390, 196, 500, 330, 24);
  ctx.stroke();
  text(ctx, title, 640, 252, 40, '#fff6e6', 'center', 700, 'Georgia, serif');
  lines.forEach((ln, i) => text(ctx, ln, 640, 302 + i * 34, 19, '#d8d0f2', 'center', 400, 'Georgia, serif'));
}

function starRow(cx, cy, earned, s = 17) {
  for (let i = 0; i < 3; i++) {
    const x = cx + (i - 1) * (s * 2.7);
    ctx.fillStyle = i < earned ? '#ffd94d' : 'rgba(140,130,180,0.4)';
    ctx.beginPath();
    for (let k = 0; k < 10; k++) {
      const a = -Math.PI / 2 + (k * Math.PI) / 5;
      const r = k % 2 ? s * 0.46 : s;
      const px = x + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }
}

function drawMenu(t) {
  text(ctx, 'TWINLIGHT', 640, 84, 64, '#fff6e6', 'center', 700, 'Georgia, serif');
  text(ctx, 'A T E L I E R', 640, 128, 24, '#ffd94d', 'center', 700, 'Verdana, sans-serif');
  text(ctx, 'Two pictures, painted twice. Find every place the twin betrayed the original.',
    640, 162, 18, '#b8aede', 'center', 400, 'Georgia, serif');
  const totalStars = Object.values(save.stars).reduce((a, b) => a + b, 0);
  text(ctx, `Stars ${totalStars} / ${SCENES.length * 3}   ·   Best run ${save.best}`, 640, 192, 15, '#8f86b8', 'center', 700, 'Verdana, sans-serif');
  // scene cards with live mini previews
  for (let i = 0; i < SCENES.length; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 150 + col * 340;
    const y = 216 + row * 196;
    const locked = i >= save.unlocked;
    const hover = !locked && game.mouse.x >= x && game.mouse.x <= x + 300 && game.mouse.y >= y && game.mouse.y <= y + 176;
    rr(ctx, x - 4, y - 4 + (hover ? -3 : 0), 308, 184, 16, hover ? '#3a2c6e' : 'rgba(30,22,58,0.9)');
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y + (hover ? -3 : 0), 300, 122, 12);
    ctx.clip();
    if (!menuMinis[i]) {
      const mini = document.createElement('canvas');
      mini.width = PANEL_W;
      mini.height = PANEL_H;
      SCENES[i].paint(mini.getContext('2d'), () => false, 1.2);
      menuMinis[i] = mini;
    }
    ctx.drawImage(menuMinis[i], x, y + (hover ? -3 : 0), 300, 122);
    if (locked) { ctx.fillStyle = 'rgba(15,11,34,0.72)'; ctx.fillRect(x, y, 300, 122); }
    ctx.restore();
    if (locked) text(ctx, '🔒', x + 150, y + 62, 34, '#fff6e6');
    text(ctx, `${i + 1}. ${SCENES[i].name}`, x + 14, y + 146, 18, locked ? '#8f86b8' : '#fff6e6', 'left', 700, 'Georgia, serif');
    text(ctx, `${SCENES[i].diffs.length} differences`, x + 286, y + 168, 13, '#b8aede', 'right', 700, 'Verdana, sans-serif');
    starRow(x + 52, y + 168, save.stars[SCENES[i].id] || 0, 9);
    if (!locked) buttons.push({ x, y, w: 300, h: 176, label: SCENES[i].name, action: () => { playClick(); startLevel(i, false); } });
  }
  text(ctx, 'Click a scene to begin  ·  Wrong clicks cost 4 seconds  ·  Combos multiply your score',
    640, 632, 15, '#8f86b8', 'center', 400, 'Verdana, sans-serif');
  button(1152, 640, 104, 38, isMuted() ? 'Unmute' : 'Mute', () => { setMuted(!isMuted()); }, { size: 15 });
}

function draw() {
  const t = nowSec();
  buttons = [];
  drawBackdrop(t);
  if (game.mode === 'menu') {
    drawMenu(t);
    return;
  }
  paintPanels(t);
  drawHud(t);
  drawPanels(t);
  drawFooter(t);
  drawParticles(1 / 60);
  if (game.mode === 'paused') {
    overlayCard('Paused', ['The twins wait, patiently.', 'Press P or tap Resume when ready.']);
    button(520, 420, 240, 52, 'Resume', () => { game.mode = 'play'; playClick(); }, { primary: true, size: 19 });
    button(520, 484, 240, 44, 'Scenes', () => { game.mode = 'menu'; playClick(); });
  } else if (game.mode === 'complete' || game.mode === 'campaign') {
    const last = game.mode === 'campaign';
    overlayCard(last ? 'Atelier Complete!' : 'Scene Complete!', [
      `${scene().name} — every difference found.`,
      `Score ${game.score}  (time bonus +${game.timeBonus || 0})`,
      `Best combo x${Math.max(1, game.bestCombo)}  ·  Misses ${game.misses}  ·  Hints ${game.hintsUsed}`,
      last ? `Run total ${game.totalScore}. The twins bow to you.` : `Run total so far: ${game.totalScore}`,
    ], '#2ee6a8');
    starRow(640, 448, game.earnedStars || 1, 19);
    if (!last) button(430, 478, 200, 50, 'Next Scene →', () => { playClick(); startLevel(game.level + 1); }, { primary: true, size: 18 });
    button(last ? 540 : 650, 478, 200, 50, last ? 'Play Again' : 'Scenes', () => { playClick(); game.mode = 'menu'; }, { size: 18 });
  } else if (game.mode === 'timeup') {
    overlayCard('The Light Ran Out', [
      `${remaining()} difference${remaining() === 1 ? '' : 's'} still hiding — ringed in red.`,
      'Study them, then hunt again with fresh eyes.',
      `Found ${game.found.size} of ${scene().diffs.length}  ·  Score ${game.score}`,
    ], '#ff5a4d');
    button(430, 478, 200, 50, 'Try Again', () => { playClick(); startLevel(game.level); }, { primary: true, size: 18 });
    button(650, 478, 200, 50, 'Scenes', () => { playClick(); game.mode = 'menu'; }, { size: 18 });
  }
}

// ---------- input ----------
function panelAt(mx, my) {
  for (let p = 0; p < 2; p++) {
    if (mx >= PANEL_X[p] && mx <= PANEL_X[p] + PANEL_W && my >= PANEL_Y && my <= PANEL_Y + PANEL_H) return p;
  }
  return -1;
}

function toGameCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

canvas.addEventListener('pointermove', (event) => {
  game.mouse = toGameCoords(event);
  game.cross.active = false;
});

canvas.addEventListener('pointerdown', (event) => {
  const { x, y } = toGameCoords(event);
  game.mouse = { x, y };
  for (const b of [...buttons].reverse()) {
    if (!b.disabled && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
      b.action();
      return;
    }
  }
  const p = panelAt(x, y);
  if (p >= 0 && game.mode === 'play') tryMark(p, x - PANEL_X[p], y - PANEL_Y);
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'm') { setMuted(!isMuted()); return; }
  if (game.mode === 'menu') {
    const n = Number.parseInt(key, 10);
    if (n >= 1 && n <= SCENES.length && n <= save.unlocked) startLevel(n - 1, false);
    return;
  }
  if (key === 'p' || key === 'escape') {
    if (game.mode === 'play') game.mode = 'paused';
    else if (game.mode === 'paused') game.mode = 'play';
    return;
  }
  if (game.mode !== 'play') {
    if (key === 'enter' || key === ' ') {
      if (game.mode === 'complete') startLevel(game.level + 1);
      else if (game.mode === 'timeup') startLevel(game.level);
      else if (game.mode === 'campaign') game.mode = 'menu';
    }
    return;
  }
  if (key === 'h') { useHint(); return; }
  if (key === 'z') { game.magnifier = !game.magnifier; return; }
  const step = event.shiftKey ? 42 : 16;
  if (key.startsWith('arrow')) {
    event.preventDefault();
    game.cross.active = true;
    if (key === 'arrowleft') game.cross.x -= step;
    if (key === 'arrowright') game.cross.x += step;
    if (key === 'arrowup') game.cross.y -= step;
    if (key === 'arrowdown') game.cross.y += step;
    if (game.cross.x < 0 && game.cross.panel === 1) { game.cross.panel = 0; game.cross.x = PANEL_W - 4; }
    if (game.cross.x > PANEL_W && game.cross.panel === 0) { game.cross.panel = 1; game.cross.x = 4; }
    game.cross.x = Math.max(0, Math.min(PANEL_W, game.cross.x));
    game.cross.y = Math.max(0, Math.min(PANEL_H, game.cross.y));
    return;
  }
  if (key === 'tab') {
    event.preventDefault();
    game.cross.active = true;
    game.cross.panel = 1 - game.cross.panel;
    return;
  }
  if ((key === 'enter' || key === ' ') && game.cross.active) {
    event.preventDefault();
    tryMark(game.cross.panel, game.cross.x, game.cross.y);
  }
});

// ---------- main loop ----------
let lastFrame = performance.now();
function frame(stamp) {
  const dt = Math.min(0.05, (stamp - lastFrame) / 1000);
  lastFrame = stamp;
  if (game.mode === 'play' && game.frozenT === null) {
    game.timeLeft -= dt;
    const whole = Math.ceil(game.timeLeft);
    if (whole <= 10 && whole > 0 && whole !== game.lastTickSecond) {
      game.lastTickSecond = whole;
      playTick();
    }
    if (game.timeLeft <= 0) {
      game.timeLeft = 0;
      timeUp();
    }
  }
  draw();
  requestAnimationFrame(frame);
}

// ---------- screenshot scenes (?shot=cover|market|reef|complete|menu) ----------
function setupShot(name) {
  game.shot = name;
  game.frozenT = 2.4;
  startStamp = performance.now() - 2400;
  if (name === 'menu') {
    save.unlocked = SCENES.length;
    save.stars = { harbor: 3, market: 2, cabin: 3, desert: 1 };
    game.mode = 'menu';
    return;
  }
  const setups = {
    cover: { level: 0, found: 3, time: 97, score: 375, combo: 3 },
    market: { level: 1, found: 4, time: 88, score: 525, combo: 2 },
    reef: { level: 5, found: 5, time: 121, score: 725, combo: 4 },
    desert: { level: 3, found: 3, time: 104, score: 400, combo: 3 },
    library: { level: 4, found: 4, time: 112, score: 550, combo: 2 },
    complete: { level: 2, found: 99, time: 64, score: 1180, combo: 5 },
  };
  const cfg = setups[name] || setups.cover;
  startLevel(cfg.level, false);
  const diffs = scene().diffs;
  const n = Math.min(cfg.found, diffs.length);
  for (let i = 0; i < n; i++) game.found.add(diffs[i].id);
  game.timeLeft = cfg.time;
  game.score = cfg.score;
  game.combo = cfg.combo;
  game.bestCombo = cfg.combo;
  game.hintsLeft = 2;
  game.mouse = { x: 940, y: 330 };
  if (name === 'complete') {
    game.mode = 'complete';
    game.timeBonus = 320;
    game.earnedStars = 3;
    game.totalScore = 3425;
    setMessage('Scene complete! Time bonus +320.', 30);
  } else {
    const lastFound = diffs[n - 1];
    setMessage(`Found: ${lastFound.label}.  ${remaining()} to go — keep hunting!`, 30);
  }
}

const params = new URLSearchParams(location.search);
if (params.has('shot')) {
  setupShot(params.get('shot'));
  draw();
  draw();
  window.__shotReady = true;
} else {
  requestAnimationFrame(frame);
}
