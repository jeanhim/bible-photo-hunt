import { isMuted } from './storage.js';

let audioCtx = null;

function getCtx() {
  if (isMuted()) return null;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function tone(freq, duration, { type = 'sine', gain = 0.08, delay = 0 } = {}) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.exponentialRampToValueAtTime(gain, now + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playHit() {
  tone(523.25, 0.14, { type: 'triangle', gain: 0.09, delay: 0 });
  tone(659.25, 0.18, { type: 'triangle', gain: 0.09, delay: 0.06 });
}

export function playMiss() {
  tone(175, 0.14, { type: 'sine', gain: 0.08, delay: 0 });
  tone(140, 0.16, { type: 'sine', gain: 0.07, delay: 0.06 });
}

export function playHint() {
  tone(783.99, 0.22, { type: 'sine', gain: 0.07, delay: 0 });
}

export function playWin() {
  tone(523.25, 0.16, { type: 'triangle', gain: 0.09, delay: 0 });
  tone(659.25, 0.16, { type: 'triangle', gain: 0.09, delay: 0.09 });
  tone(783.99, 0.16, { type: 'triangle', gain: 0.09, delay: 0.18 });
  tone(1046.5, 0.36, { type: 'triangle', gain: 0.11, delay: 0.27 });
}

export function playFail() {
  tone(329.63, 0.2, { type: 'sine', gain: 0.08, delay: 0 });
  tone(246.94, 0.3, { type: 'sine', gain: 0.08, delay: 0.14 });
}
