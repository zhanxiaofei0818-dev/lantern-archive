// Tiny WebAudio voice: clicks, pickups, chimes. No audio files ship with the game.

import { G } from './state.js';

let ctx = null;

function ensure() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.08) {
  const ac = ensure();
  if (!ac || G.muted) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(gain, ac.currentTime + at);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(ac.currentTime + at);
  osc.stop(ac.currentTime + at + dur + 0.02);
}

export function playSound(kind) {
  if (G.muted) return;
  switch (kind) {
    case 'click': tone(660, 0, 0.06, 'triangle', 0.05); break;
    case 'pickup': tone(880, 0, 0.09, 'sine', 0.07); tone(1318, 0.07, 0.12, 'sine', 0.06); break;
    case 'success': tone(659, 0, 0.12, 'sine', 0.07); tone(988, 0.09, 0.16, 'sine', 0.07); break;
    case 'chime': tone(523, 0, 0.5, 'sine', 0.09); tone(784, 0.08, 0.55, 'sine', 0.07); tone(1046, 0.16, 0.6, 'sine', 0.05); break;
    case 'fail': tone(220, 0, 0.14, 'triangle', 0.06); break;
    case 'coin': tone(1175, 0, 0.07, 'square', 0.03); tone(1568, 0.06, 0.12, 'square', 0.03); break;
    case 'step': tone(180, 0, 0.04, 'triangle', 0.02); break;
    default: break;
  }
}

export function toggleMute() {
  G.muted = !G.muted;
  return G.muted;
}
