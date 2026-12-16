// Tiny synthesized sound: no audio files, everything is oscillators through one gain.
// The context is created on the first user gesture, as browsers require.

let ctx = null;
let master = null;
let muted = false;

export function setMuted(value) {
  muted = value;
  if (master) master.gain.value = muted ? 0 : 0.5;
}

export function isMuted() {
  return muted;
}

function ensure() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.5;
  master.connect(ctx.destination);
  return true;
}

function tone(freq, at, dur, type = 'sine', vol = 0.5, slideTo = null) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, at + dur);
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(vol, at + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(gain).connect(master);
  osc.start(at);
  osc.stop(at + dur + 0.05);
}

export function playFind(combo = 0) {
  if (!ensure()) return;
  const t = ctx.currentTime;
  const base = 660 * Math.pow(1.059, Math.min(combo, 8));
  tone(base, t, 0.22, 'sine', 0.45);
  tone(base * 1.5, t + 0.07, 0.3, 'sine', 0.4);
  tone(base * 2, t + 0.14, 0.36, 'triangle', 0.3);
}

export function playMiss() {
  if (!ensure()) return;
  const t = ctx.currentTime;
  tone(196, t, 0.24, 'triangle', 0.4, 147);
}

export function playHint() {
  if (!ensure()) return;
  const t = ctx.currentTime;
  tone(880, t, 0.18, 'sine', 0.3);
  tone(1174, t + 0.12, 0.26, 'sine', 0.3);
}

export function playClick() {
  if (!ensure()) return;
  tone(520, ctx.currentTime, 0.09, 'triangle', 0.25);
}

export function playWin() {
  if (!ensure()) return;
  const t = ctx.currentTime;
  [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, t + i * 0.11, 0.5, 'triangle', 0.38));
}

export function playLose() {
  if (!ensure()) return;
  const t = ctx.currentTime;
  [392, 330, 262].forEach((f, i) => tone(f, t + i * 0.18, 0.42, 'triangle', 0.36));
}

export function playTick() {
  if (!ensure()) return;
  tone(1046, ctx.currentTime, 0.07, 'square', 0.12);
}
