// HUD: top bar, dialogue band, action row, hotspot glints and the verb cursor.
// Buttons register themselves while drawing; main.js hit-tests the registry on click.

import { PALETTE, FONT, TOP_BAR_H, SCENE_Y, DIALOGUE_Y, DIALOGUE_H, ACTION_Y, ACTION_H, ROOM_NAMES } from './config.js';
import { G, totalStars, hintCost, hasUpgrade } from './state.js';
import { CASES, currentStep, stepsDone } from './cases.js';
import { wrapText } from './inventory.js';

export const ui = { buttons: [] };

export function clearButtons() {
  ui.buttons = [];
}

export function button(ctx, x, y, w, h, label, action, opts = {}) {
  const { primary = false, disabled = false, small = false } = opts;
  const prevAlign = ctx.textAlign;
  ctx.fillStyle = disabled ? '#2c2044' : primary ? '#8a5a1f' : '#3d2a5c';
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 9); ctx.fill();
  ctx.strokeStyle = disabled ? '#4a3566' : primary ? PALETTE.gold : '#8a6fae';
  ctx.lineWidth = primary ? 2.4 : 1.8;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 9); ctx.stroke();
  ctx.fillStyle = disabled ? 'rgba(203,185,143,0.5)' : PALETTE.paper;
  ctx.font = small ? FONT.hudSmall : FONT.hud;
  ctx.textAlign = 'center';
  ctx.fillText(label, x + w / 2, y + h / 2 + (small ? 5 : 6));
  ctx.textAlign = prevAlign;
  if (!disabled) ui.buttons.push({ x, y, w, h, action });
  return { x, y, w, h };
}

export function buttonAt(x, y) {
  for (let i = ui.buttons.length - 1; i >= 0; i -= 1) {
    const b = ui.buttons[i];
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return b;
  }
  return null;
}

function star(ctx, x, y, r, filled) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = filled ? PALETTE.gold : 'rgba(203,185,143,0.28)';
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = Math.cos(a) * rad;
    const py = Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

export function drawStarRow(ctx, x, y, count, max = 3, r = 11) {
  for (let i = 0; i < max; i += 1) star(ctx, x + i * (r * 2 + 5), y, r, i < count);
}

export function drawTopBar(ctx) {
  ctx.fillStyle = PALETTE.ink;
  ctx.fillRect(0, 0, 1280, TOP_BAR_H);
  ctx.fillStyle = PALETTE.panelEdge;
  ctx.fillRect(0, TOP_BAR_H - 2, 1280, 2);
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.goldBright;
  ctx.font = '700 20px Georgia, serif';
  ctx.fillText('THE LANTERN ARCHIVE', 18, 34);
  const c = CASES[G.caseIndex];
  ctx.fillStyle = PALETTE.paper;
  ctx.font = FONT.hud;
  ctx.fillText(`CASE ${G.caseIndex + 1}/12`, 330, 34);
  // step pips
  const done = stepsDone(G.caseIndex, G.flags);
  for (let i = 0; i < c.steps.length; i += 1) {
    ctx.fillStyle = i < done ? PALETTE.good : 'rgba(203,185,143,0.3)';
    ctx.beginPath(); ctx.arc(452 + i * 17, 28, 5.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = PALETTE.paperDim;
  ctx.font = FONT.hudSmall;
  ctx.fillText(ROOM_NAMES[G.room].toUpperCase(), 560, 34);
  // stars and coins
  star(ctx, 800, 27, 11, true);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = FONT.hud;
  ctx.fillText(`${totalStars()}/36`, 818, 34);
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath(); ctx.arc(892, 27, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a5a1f';
  ctx.font = '700 12px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('¢', 892, 31);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = FONT.hud; ctx.textAlign = 'left';
  ctx.fillText(`${G.coins}`, 908, 34);
  button(ctx, 986, 9, 86, 36, 'BOARD', 'board', { small: true });
  button(ctx, 1080, 9, 94, 36, 'JOURNAL', 'journal', { small: true });
  button(ctx, 1182, 9, 84, 36, G.muted ? 'UNMUTE' : 'MUTE', 'mute', { small: true });
}

// The dialogue band: portrait chip, speaker name, typewriter text, choices or continue.
export function drawDialogue(ctx, dialogue) {
  ctx.fillStyle = '#1a1228';
  ctx.fillRect(0, DIALOGUE_Y, 1280, DIALOGUE_H);
  ctx.fillStyle = PALETTE.panelEdge;
  ctx.fillRect(0, DIALOGUE_Y, 1280, 2);
  const line = dialogue.lines[dialogue.index];
  if (!line) return;
  const names = { wren: 'WREN · JUNIOR KEEPER', mabel: 'MABEL · FIRST KEEPER', narr: 'THE ARCHIVE' };
  // portrait chip
  ctx.save();
  ctx.translate(52, DIALOGUE_Y + 46);
  ctx.fillStyle = line.who === 'mabel' ? '#1d4e4a' : line.who === 'wren' ? '#2f7d78' : '#33204d';
  ctx.beginPath(); ctx.roundRect(-30, -30, 60, 60, 10); ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(-30, -30, 60, 60, 10); ctx.stroke();
  if (line.who === 'wren') {
    ctx.fillStyle = '#f2c9a0'; ctx.beginPath(); ctx.arc(0, 2, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#33204d'; ctx.beginPath(); ctx.roundRect(-17, -16, 34, 7, 3); ctx.fill();
    ctx.beginPath(); ctx.roundRect(-9, -26, 18, 12, 4); ctx.fill();
    ctx.fillStyle = '#241636'; ctx.beginPath(); ctx.arc(5, 2, 2, 0, Math.PI * 2); ctx.fill();
  } else if (line.who === 'mabel') {
    ctx.fillStyle = '#e8f6f4'; ctx.beginPath(); ctx.arc(0, 2, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#bfe8e2'; ctx.beginPath(); ctx.arc(0, -13, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1d4e4a';
    ctx.beginPath(); ctx.arc(-4, 2, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(4, 2, 1.8, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath(); ctx.ellipse(0, 2, 5, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PALETTE.gold; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(-9, -8, 18, 24, 3); ctx.stroke();
  }
  ctx.restore();
  ctx.textAlign = 'left';
  ctx.fillStyle = line.who === 'mabel' ? PALETTE.ghost : PALETTE.goldBright;
  ctx.font = FONT.hudSmall;
  ctx.fillText(names[line.who] || 'THE ARCHIVE', 100, DIALOGUE_Y + 26);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = FONT.body;
  const shown = line.text.slice(0, Math.floor(dialogue.chars));
  wrapText(ctx, shown, 100, DIALOGUE_Y + 52, 800, 24, 3);
  const finished = dialogue.chars >= line.text.length;
  if (dialogue.choices && finished && dialogue.index >= dialogue.lines.length - 1) {
    // choices stack upward from the band into the scene's lower edge, so 4-5 options fit
    const n = dialogue.choices.length;
    dialogue.choices.forEach((choice, i) => {
      button(ctx, 930, DIALOGUE_Y - (n - i) * 38 + 6, 330, 32, choice.label, `choice:${i}`, { small: true });
    });
  } else if (finished) {
    ctx.fillStyle = 'rgba(203,185,143,0.85)';
    ctx.font = FONT.small;
    ctx.fillText(dialogue.index < dialogue.lines.length - 1 ? 'Click to continue ▸' : 'Click to close ▸', 100, DIALOGUE_Y + DIALOGUE_H - 12);
  }
}

export function drawActionRow(ctx) {
  ctx.fillStyle = PALETTE.ink;
  ctx.fillRect(0, ACTION_Y, 1280, ACTION_H);
  ctx.fillStyle = PALETTE.panelEdge;
  ctx.fillRect(0, ACTION_Y, 1280, 2);
  const step = currentStep(G.caseIndex, G.flags);
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.goldBright;
  ctx.font = FONT.hudSmall;
  ctx.fillText('OBJECTIVE', 18, ACTION_Y + 24);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = FONT.body;
  ctx.fillText(step ? step.objective : 'Case solved — the bottle lights again.', 18, ACTION_Y + 52);
  ctx.fillStyle = 'rgba(203,185,143,0.8)';
  ctx.font = FONT.tiny;
  ctx.fillText(`Clicks ${G.clicks} · Par ${CASES[G.caseIndex].par} · Hints ${G.hintsUsed} · Click walks · Right-click examines · Double-click runs`, 18, ACTION_Y + 74);
  const cost = hintCost();
  button(ctx, 806, ACTION_Y + 14, 150, 40, `HINT · ${cost}¢`, 'hint', { disabled: G.coins < cost });
  if (hasUpgrade('skeletonkey')) {
    button(ctx, 966, ACTION_Y + 14, 170, 40, G.skeletonUsed ? 'KEY SPENT' : 'SKELETON KEY', 'skeleton', { disabled: G.skeletonUsed });
  }
  if (hasUpgrade('magnifier')) {
    button(ctx, 1146, ACTION_Y + 14, 118, 40, 'GLINTS (F)', 'magnifier', { small: true });
  }
}

// Hotspot glints: a soft pulse on everything usable; hover gets an outline and a verb tag.
export function drawHotspotHints(ctx, hotspots, hover, t, glintBoost, verbText) {
  ctx.save();
  ctx.translate(0, SCENE_Y);
  for (const h of hotspots) {
    const cx = h.x + h.w / 2;
    const cy = h.y + h.h / 2;
    const pulse = 0.55 + Math.sin(t * 2.4 + h.x * 0.05) * 0.3;
    const r = glintBoost ? 15 : 9;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * 2.2);
    g.addColorStop(0, `rgba(255,217,138,${(glintBoost ? 0.85 : 0.5) * pulse})`);
    g.addColorStop(1, 'rgba(255,217,138,0)');
    ctx.fillStyle = g;
    ctx.fillRect(cx - r * 2.2, cy - r * 2.2, r * 4.4, r * 4.4);
    ctx.fillStyle = `rgba(255,243,207,${0.75 * pulse})`;
    ctx.beginPath(); ctx.arc(cx, cy, glintBoost ? 3.4 : 2.4, 0, Math.PI * 2); ctx.fill();
    if (glintBoost) {
      ctx.strokeStyle = 'rgba(255,217,138,0.5)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(h.x, h.y, h.w, h.h, 8); ctx.stroke();
    }
  }
  if (hover) {
    ctx.strokeStyle = PALETTE.goldBright; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.roundRect(hover.x, hover.y, hover.w, hover.h, 8); ctx.stroke();
    ctx.fillStyle = 'rgba(23,17,38,0.88)';
    ctx.font = FONT.hud;
    const w = ctx.measureText(verbText).width + 24;
    const tx = Math.max(6, Math.min(1280 - w - 6, hover.x + hover.w / 2 - w / 2));
    const ty = Math.max(4, hover.y - 40);
    ctx.beginPath(); ctx.roundRect(tx, ty, w, 30, 8); ctx.fill();
    ctx.strokeStyle = PALETTE.gold; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(tx, ty, w, 30, 8); ctx.stroke();
    ctx.fillStyle = PALETTE.paper;
    ctx.textAlign = 'center';
    ctx.fillText(verbText, tx + w / 2, ty + 20);
  }
  ctx.restore();
}

// A banner for big moments: a slim strip at the scene's top edge, never covering the play.
export function drawBanner(ctx, text, sub, t) {
  ctx.save();
  ctx.fillStyle = 'rgba(13,10,20,0.72)';
  ctx.fillRect(0, SCENE_Y + 6, 1280, sub ? 62 : 42);
  ctx.fillStyle = PALETTE.goldBright;
  ctx.font = '700 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(text, 640, SCENE_Y + 34);
  if (sub) {
    ctx.fillStyle = PALETTE.paper;
    ctx.font = FONT.small;
    ctx.fillText(sub, 640, SCENE_Y + 58);
  }
  ctx.restore();
}
