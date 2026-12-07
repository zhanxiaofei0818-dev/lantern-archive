// The cast: Wren the junior keeper (walks to everything she uses), Mabel the ghost
// (floats, remembers), and Biscuit the cat (sleeps with seniority). All silhouette-first.

import { PALETTE } from './config.js';
import { G, flag } from './state.js';

export function makeWren() {
  return { x: 640, targetX: 640, facing: 1, walking: false, phase: 0, pending: null, speedBoost: 1 };
}

export function updateWren(wren, dt) {
  const dx = wren.targetX - wren.x;
  const base = 520 * wren.speedBoost; // px per second; swift boots raise this
  if (Math.abs(dx) > 4) {
    wren.walking = true;
    wren.facing = dx > 0 ? 1 : -1;
    const step = Math.sign(dx) * Math.min(Math.abs(dx), base * dt);
    wren.x += step;
    wren.phase += dt * 11;
  } else {
    wren.x = wren.targetX;
    wren.walking = false;
    if (wren.pending) {
      const act = wren.pending;
      wren.pending = null;
      act();
    }
  }
}

function lanternGlow(ctx, x, y, t) {
  const r = 120 + Math.sin(t * 7.3) * 5;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, 'rgba(255,179,71,0.34)');
  g.addColorStop(0.5, 'rgba(255,179,71,0.12)');
  g.addColorStop(1, 'rgba(255,179,71,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

// Wren: teal coat, keeper's hat, lantern in hand. Feet at (x, floorY) scene-local.
export function drawWren(ctx, wren, t, floorY) {
  const x = wren.x;
  const bob = wren.walking ? Math.abs(Math.sin(wren.phase)) * 3 : Math.sin(t * 1.8) * 1.2;
  const y = floorY - bob;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(wren.facing, 1);
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 4, 26, 6, 0, 0, Math.PI * 2); ctx.fill();
  lanternGlow(ctx, 26, -64, t);
  // legs
  const swing = wren.walking ? Math.sin(wren.phase) * 13 : 0;
  ctx.strokeStyle = '#2a2138'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-4, -38); ctx.lineTo(-4 + swing, -2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(5, -38); ctx.lineTo(5 - swing, -2); ctx.stroke();
  // boots
  ctx.fillStyle = '#1d1428';
  ctx.fillRect(-11 + swing, -6, 13, 6);
  ctx.fillRect(-2 - swing, -6, 13, 6);
  // coat: a clear bell silhouette with a gold trim
  const coat = ctx.createLinearGradient(0, -104, 0, -30);
  coat.addColorStop(0, '#2f7d78'); coat.addColorStop(1, '#1d4e4a');
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-13, -102);
  ctx.quadraticCurveTo(0, -110, 13, -102);
  ctx.lineTo(19, -34);
  ctx.quadraticCurveTo(0, -27, -19, -34);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = PALETTE.gold; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(0, -100); ctx.lineTo(0, -36); ctx.stroke();
  ctx.fillStyle = PALETTE.gold;
  [-88, -74, -60].forEach((by) => { ctx.beginPath(); ctx.arc(0, by, 2.2, 0, Math.PI * 2); ctx.fill(); });
  // scarf
  ctx.fillStyle = '#d96a7b';
  rr2(ctx, -11, -106, 22, 8, 4); ctx.fill();
  // arm reaching to the lantern
  const armSwing = wren.walking ? Math.sin(wren.phase) * 4 : Math.sin(t * 1.8) * 1.5;
  ctx.strokeStyle = '#2f7d78'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(10, -94); ctx.lineTo(24, -72 + armSwing); ctx.stroke();
  ctx.strokeStyle = '#25665f';
  ctx.beginPath(); ctx.moveTo(-10, -94); ctx.lineTo(-18, -70 - armSwing); ctx.stroke();
  // the lantern
  ctx.save();
  ctx.translate(26, -64 + armSwing);
  ctx.fillStyle = '#241636';
  rr2(ctx, -8, -12, 16, 24, 3); ctx.fill();
  ctx.strokeStyle = PALETTE.gold; ctx.lineWidth = 1.8; rr2(ctx, -8, -12, 16, 24, 3); ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath(); ctx.ellipse(0, 1, 4.4, 7.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -14, 5, Math.PI, 0); ctx.stroke();
  ctx.restore();
  // head + keeper's hat
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath(); ctx.arc(1, -114, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5d3b28';
  ctx.beginPath(); ctx.arc(-2, -116, 10, Math.PI * 0.7, Math.PI * 1.9); ctx.fill(); // hair sweep
  ctx.fillStyle = '#33204d';
  rr2(ctx, -15, -126, 32, 6, 3); ctx.fill(); // brim
  rr2(ctx, -8, -140, 17, 15, 4); ctx.fill(); // crown
  ctx.fillStyle = PALETTE.gold;
  ctx.fillRect(-8, -129, 17, 3.4);
  // eye
  ctx.fillStyle = '#241636';
  ctx.beginPath(); ctx.arc(7, -113, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function rr2(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

// A thought bubble above Wren: hints, diagnoses and asides live here.
export function drawThought(ctx, wren, text, floorY) {
  if (!text) return;
  ctx.save();
  ctx.font = 'italic 15px Georgia, serif';
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    if (ctx.measureText(`${line} ${word}`).width > 300 && line) { lines.push(line); line = word; }
    else line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  const w = Math.min(330, Math.max(...lines.map((l) => ctx.measureText(l).width)) + 26);
  const h = lines.length * 20 + 18;
  const x = Math.max(10, Math.min(1280 - w - 10, wren.x - w / 2));
  const y = floorY - 168 - h;
  ctx.fillStyle = 'rgba(243,230,200,0.96)';
  rr2(ctx, x, y, w, h, 12); ctx.fill();
  ctx.strokeStyle = '#b89b62'; ctx.lineWidth = 2; rr2(ctx, x, y, w, h, 12); ctx.stroke();
  ctx.beginPath(); ctx.arc(wren.x - 6, y + h + 10, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(wren.x - 2, y + h + 20, 3.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3d2c14';
  ctx.textAlign = 'left';
  lines.forEach((l, i) => ctx.fillText(l, x + 13, y + 24 + i * 20));
  ctx.restore();
}

// Mabel: a translucent first keeper, floating by the clock, brooch restored once returned.
export function drawMabel(ctx, t) {
  const x = 944;
  const y = 300 + Math.sin(t * 1.3) * 7;
  ctx.save();
  ctx.translate(x, y);
  const g = ctx.createRadialGradient(0, -90, 4, 0, -80, 120);
  g.addColorStop(0, 'rgba(191,232,226,0.30)');
  g.addColorStop(1, 'rgba(191,232,226,0)');
  ctx.fillStyle = g;
  ctx.fillRect(-120, -220, 240, 260);
  ctx.globalAlpha = 0.92;
  // dress silhouette fading to mist
  const dress = ctx.createLinearGradient(0, -150, 0, 6);
  dress.addColorStop(0, 'rgba(191,232,226,0.95)');
  dress.addColorStop(0.75, 'rgba(143,199,196,0.55)');
  dress.addColorStop(1, 'rgba(143,199,196,0.05)');
  ctx.fillStyle = dress;
  ctx.beginPath();
  ctx.moveTo(-14, -148);
  ctx.quadraticCurveTo(0, -156, 14, -148);
  ctx.quadraticCurveTo(22, -90, 30, -6);
  ctx.quadraticCurveTo(12, -16, 0, -4);
  ctx.quadraticCurveTo(-12, -16, -30, -6);
  ctx.quadraticCurveTo(-22, -90, -14, -148);
  ctx.closePath(); ctx.fill();
  // arms, one raised as if mid-sentence
  ctx.strokeStyle = 'rgba(191,232,226,0.9)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-12, -138); ctx.lineTo(-30, -104); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(12, -138); ctx.quadraticCurveTo(30, -124, 34, -106); ctx.stroke();
  // head, bun, kind face
  ctx.fillStyle = 'rgba(232,246,244,0.97)';
  ctx.beginPath(); ctx.arc(0, -164, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(191,232,226,0.95)';
  ctx.beginPath(); ctx.arc(0, -178, 7, 0, Math.PI * 2); ctx.fill(); // bun
  ctx.beginPath(); ctx.arc(0, -168, 13, Math.PI * 0.95, Math.PI * 2.05); ctx.fill(); // hair
  ctx.fillStyle = '#1d4e4a';
  ctx.beginPath(); ctx.arc(-4.5, -163, 1.7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(4.5, -163, 1.7, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#1d4e4a'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, -157, 4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // the brooch, once returned
  if (flag('broochReturned') || G.stars[4]) {
    ctx.fillStyle = '#e8f2ff';
    ctx.beginPath(); ctx.ellipse(-5, -140, 5, 3, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(5, -140, 5, 3, 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath(); ctx.arc(0, -140, 2.2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  // name tag
  ctx.save();
  ctx.font = '700 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(23,17,38,0.72)';
  const label = 'MABEL · FIRST KEEPER';
  const w = ctx.measureText(label).width + 18;
  rr2(ctx, x - w / 2, y - 208, w, 22, 8); ctx.fill();
  ctx.fillStyle = PALETTE.ghost;
  ctx.fillText(label, x, y - 193);
  ctx.restore();
}

// Biscuit: senior staff. Sleeps on the bench, relocates to the fountain once fed.
export function drawBiscuit(ctx, t) {
  const fed = flag('catFed');
  const x = fed ? 640 : 1028;
  const y = fed ? 196 : 288;
  ctx.save();
  ctx.translate(x, y);
  const breathe = Math.sin(t * 1.6) * 1.4;
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(0, 12, 44, 7, 0, 0, Math.PI * 2); ctx.fill();
  // curled body
  ctx.fillStyle = '#c97e4a';
  ctx.beginPath(); ctx.ellipse(0, 0 + breathe * 0.3, 42, 20 + breathe * 0.4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#a86436';
  ctx.beginPath(); ctx.ellipse(-6, -4, 30, 14, 0, 0, Math.PI * 2); ctx.fill();
  // tail, flicking in dreams
  ctx.strokeStyle = '#c97e4a'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(38, 6);
  ctx.quadraticCurveTo(56, 2 + Math.sin(t * 2.1) * 4, 50, -12 + Math.sin(t * 2.1 + 1) * 4);
  ctx.stroke();
  // head tucked in
  ctx.fillStyle = '#d98d55';
  ctx.beginPath(); ctx.arc(-30, -4, 14, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-40, -14); ctx.lineTo(-36, -24); ctx.lineTo(-30, -15); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-26, -16); ctx.lineTo(-20, -25); ctx.lineTo(-16, -14); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#7a4a26'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(-34, -5, 3.4, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke(); // closed eye
  ctx.fillStyle = '#8a5a34';
  [-14, 2, 18].forEach((sx) => { ctx.fillRect(sx, -16, 4, 12); }); // stripes
  ctx.restore();
  // Zzz, drifting up
  ctx.save();
  ctx.fillStyle = 'rgba(243,230,200,0.85)';
  ctx.textAlign = 'center';
  for (let i = 0; i < 3; i += 1) {
    const ph = (t * 0.4 + i / 3) % 1;
    ctx.globalAlpha = 1 - ph;
    ctx.font = `700 ${13 + i * 4}px Georgia, serif`;
    ctx.fillText('z', x - 34 + ph * 14, y - 26 - ph * 30);
  }
  ctx.restore();
}
