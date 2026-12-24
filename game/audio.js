// Peach Neon GP — tiny synth: engine hum, pickup arpeggio, countdown beeps.
// Created lazily on the first key press or click so browsers allow it.

let ctx = null;
let engineOsc = null;
let engineGain = null;
let muted = false;

export function ensureAudio() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    return;
  }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  } catch {
    return;
  }
  engineOsc = ctx.createOscillator();
  engineOsc.type = 'sawtooth';
  engineOsc.frequency.value = 55;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  engineGain = ctx.createGain();
  engineGain.gain.value = 0;
  engineOsc.connect(filter).connect(engineGain).connect(ctx.destination);
  engineOsc.start();
}

export function setEngine(speedRatio, racing) {
  if (!ctx || !engineOsc) return;
  const t = ctx.currentTime;
  const target = muted || !racing ? 0 : 0.028 + Math.abs(speedRatio) * 0.05;
  engineGain.gain.setTargetAtTime(target, t, 0.08);
  engineOsc.frequency.setTargetAtTime(52 + Math.abs(speedRatio) * 165, t, 0.06);
}

function tone(freq, dur, type = 'sine', gain = 0.12, when = 0, slideTo = null) {
  if (!ctx || muted) return;
  const t0 = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export function beep(final) {
  tone(final ? 880 : 440, final ? 0.55 : 0.22, 'square', 0.09);
}

export function pickupSound() {
  [660, 880, 1180, 1560].forEach((f, i) => tone(f, 0.16, 'triangle', 0.11, i * 0.055));
}

export function boostSound() {
  tone(240, 0.5, 'sawtooth', 0.08, 0, 980);
}

export function bonkSound() {
  tone(150, 0.18, 'square', 0.1, 0, 70);
}

export function lapSound() {
  [784, 988, 1319].forEach((f, i) => tone(f, 0.22, 'triangle', 0.12, i * 0.09));
}

export function fanfare() {
  [523, 659, 784, 1047, 784, 1047].forEach((f, i) =>
    tone(f, 0.34, 'triangle', 0.13, i * 0.14));
}

export function toggleMute() {
  muted = !muted;
  return muted;
}
