// Full screens: the case board with the Keeper's Shop, case settlement with its
// diagnosis and solution replay, the journal, and the ending. Every screen ends in an action.

import { PALETTE, FONT, SHOP } from './config.js';
import { G, totalStars, hasUpgrade } from './state.js';
import { CASES } from './cases.js';
import { LORE_PAGES } from './dialogue.js';
import { button, drawStarRow } from './hud.js';
import { wrapText } from './inventory.js';

function backdrop(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, 800);
  g.addColorStop(0, '#1a1228');
  g.addColorStop(1, '#0d0a14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 800);
  // a row of tiny bottles along the top, lit by progress
  for (let i = 0; i < 24; i += 1) {
    const lit = i < totalStars();
    ctx.fillStyle = lit ? '#ffb347' : '#332a4d';
    ctx.beginPath(); ctx.roundRect(24 + i * 52, 14, 14, 22, 4); ctx.fill();
    ctx.fillRect(28 + i * 52, 9, 6, 6);
  }
}

export function drawBoard(ctx, t) {
  backdrop(ctx);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.goldBright;
  ctx.font = '700 44px Georgia, serif';
  ctx.fillText('THE LANTERN ARCHIVE', 640, 92);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = FONT.body;
  ctx.fillText('12 cases · 3 rooms · 36 clues · 5 keeper’s tools — light every bottle the Keeper left dark', 640, 122);
  ctx.fillStyle = PALETTE.paperDim;
  ctx.font = FONT.small;
  ctx.fillText('Click to walk · click a glint to use it · right-click examines · select an item, then its target · talk to Mabel, she remembers', 640, 146);

  // case cards, 4 x 3
  const cardW = 196;
  const cardH = 128;
  const x0 = 28;
  const y0 = 168;
  CASES.forEach((c, i) => {
    const x = x0 + (i % 4) * (cardW + 14);
    const y = y0 + Math.floor(i / 4) * (cardH + 14);
    const locked = i >= G.unlocked;
    const stars = G.stars[i] || 0;
    ctx.fillStyle = locked ? '#211832' : i === G.caseIndex ? '#3d2a5c' : '#2c2044';
    ctx.beginPath(); ctx.roundRect(x, y, cardW, cardH, 12); ctx.fill();
    ctx.strokeStyle = i === G.caseIndex && !locked ? PALETTE.gold : PALETTE.panelEdge;
    ctx.lineWidth = i === G.caseIndex && !locked ? 2.6 : 1.6;
    ctx.beginPath(); ctx.roundRect(x, y, cardW, cardH, 12); ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillStyle = locked ? 'rgba(203,185,143,0.5)' : PALETTE.goldBright;
    ctx.font = '700 15px Georgia, serif';
    ctx.fillText(`CASE ${i + 1}`, x + 14, y + 26);
    ctx.fillStyle = locked ? 'rgba(203,185,143,0.55)' : PALETTE.paper;
    ctx.font = '700 16px Georgia, serif';
    const name = c.title.split('· ')[1] || c.title;
    wrapText(ctx, locked ? '???' : name, x + 14, y + 50, cardW - 28, 19, 2);
    if (locked) {
      ctx.font = FONT.small;
      ctx.fillText('Solve the case before', x + 14, y + 92);
      ctx.fillText('to open this one.', x + 14, y + 110);
    } else {
      drawStarRow(ctx, x + 24, y + 96, stars, 3, 10);
      ctx.fillStyle = PALETTE.paperDim;
      ctx.font = FONT.tiny;
      ctx.fillText(stars ? `Best ${stars}/3 · Par ${c.par}` : `Par ${c.par} clicks`, x + 92, y + 101);
      registerCard(x, y, cardW, cardH, `case:${i}`);
    }
  });

  // shop panel, right side
  const sx = 892;
  ctx.fillStyle = '#221838';
  ctx.beginPath(); ctx.roundRect(sx, 168, 360, 414, 14); ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(sx, 168, 360, 414, 14); ctx.stroke();
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.goldBright;
  ctx.font = FONT.heading;
  ctx.fillText('THE KEEPER’S SHOP', sx + 20, 200);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = FONT.hud;
  ctx.fillText(`Wallet: ${G.coins}¢ · Stars ${totalStars()}/36`, sx + 20, 226);
  SHOP.forEach((item, i) => {
    const y = 244 + i * 66;
    const owned = hasUpgrade(item.id);
    ctx.fillStyle = owned ? '#1d3a2a' : '#2c2044';
    ctx.beginPath(); ctx.roundRect(sx + 14, y, 332, 58, 10); ctx.fill();
    ctx.strokeStyle = owned ? '#3f7d52' : PALETTE.panelEdge; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(sx + 14, y, 332, 58, 10); ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillStyle = PALETTE.paper;
    ctx.font = '700 16px Georgia, serif';
    ctx.fillText(item.name, sx + 26, y + 22);
    ctx.fillStyle = PALETTE.paperDim;
    ctx.font = FONT.tiny;
    wrapText(ctx, item.blurb, sx + 26, y + 40, 216, 14, 2);
    if (owned) {
      ctx.fillStyle = PALETTE.good;
      ctx.font = FONT.hudSmall;
      ctx.fillText('OWNED ✓', sx + 262, y + 34);
    } else {
      button(ctx, sx + 252, y + 12, 84, 34, `${item.price}¢`, `buy:${item.id}`, { small: true, disabled: G.coins < item.price });
    }
  });

  // primary actions
  const nextCase = Math.min(G.unlocked - 1, 11);
  const allDone = Object.keys(G.stars).length >= 12;
  button(ctx, 28, 618, 320, 52, allDone ? 'THE ARCHIVE IS LIT — ENDING' : `▶  PLAY CASE ${nextCase + 1}`, allDone ? 'ending' : `case:${nextCase}`, { primary: true });
  button(ctx, 362, 618, 220, 52, 'JOURNAL & REPLAYS', 'journal', {});
  button(ctx, 596, 618, 220, 52, 'HOW TO PLAY', 'howto', {});
  ctx.fillStyle = 'rgba(203,185,143,0.85)';
  ctx.font = FONT.small;
  ctx.textAlign = 'left';
  ctx.fillText('Stars: solve the case · use no hints · finish at or under par clicks. Coins buy tools that change how you play.', 28, 706);
  ctx.fillText('Stuck? Wren thinks it through out loud after a few wrong tries — every failure names what is missing and where it lives.', 28, 730);
  ctx.fillText('Progress saves automatically in this browser.', 28, 754);
  button(ctx, 1092, 706, 160, 38, 'RESET SAVE', 'reset', { small: true });
}

// case cards are click targets too: they register in the same hit list buttons use
import { ui } from './hud.js';
function registerCard(x, y, w, h, action) {
  ui.buttons.push({ x, y, w, h, action });
}

export function drawSettled(ctx, result) {
  backdrop(ctx);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.goldBright;
  ctx.font = '700 46px Georgia, serif';
  ctx.fillText('CASE SOLVED', 640, 110);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = FONT.heading;
  ctx.fillText(CASES[result.caseIndex].title, 640, 146);
  drawStarRow(ctx, 592, 196, result.stars, 3, 22);
  ctx.font = FONT.body;
  ctx.fillStyle = PALETTE.paper;
  const starText = result.stars === 3 ? 'Solved clean — no hints, under par. Keeper’s work.'
    : result.stars === 2 ? 'Solved well. One star still glints for a cleaner run.'
    : 'Solved. The bottle lights again — replay it for the other stars.';
  ctx.fillText(starText, 640, 244);
  ctx.font = FONT.hud;
  ctx.fillText(`+${result.coinsEarned}¢  ·  Clicks ${result.clicks} (par ${CASES[result.caseIndex].par})  ·  Hints ${result.hints}  ·  Time ${result.seconds}s`, 640, 282);
  if (result.diagnosis) {
    ctx.fillStyle = '#f0c9a8';
    ctx.font = FONT.body;
    wrapText(ctx, `What slowed you: ${result.diagnosis}`, 340, 318, 600, 24, 2);
  }
  // solution replay: the recorded steps
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.goldBright;
  ctx.font = FONT.heading;
  ctx.fillText('HOW YOU SOLVED IT', 340, 392);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = FONT.body;
  result.steps.forEach((s, i) => {
    ctx.fillText(`${i + 1}.  ${s.label}`, 340, 424 + i * 26);
  });
  const nextY = 424 + result.steps.length * 26 + 26;
  ctx.fillStyle = PALETTE.paperDim;
  ctx.font = FONT.body;
  if (result.caseIndex < 11) {
    wrapText(ctx, `Next: ${CASES[result.caseIndex + 1].title} — ${CASES[result.caseIndex + 1].brief}`, 340, nextY, 600, 24, 2);
  } else {
    ctx.fillText('Every bottle is lit. The Keeper’s note is answered.', 340, nextY);
  }
  ctx.font = FONT.hud;
  ctx.fillStyle = PALETTE.paper;
  ctx.fillText(`Archive totals: ${totalStars()}/36 stars · ${G.coins}¢ · ${Object.keys(G.stars).length}/12 cases lit`, 340, nextY + 58);
  const isLast = result.caseIndex >= 11;
  button(ctx, 340, 660, 280, 52, isLast ? '▶  THE ENDING' : `▶  NEXT: CASE ${result.caseIndex + 2}`, isLast ? 'ending' : `case:${result.caseIndex + 1}`, { primary: true });
  button(ctx, 636, 660, 190, 52, 'REPLAY CASE', `replay:${result.caseIndex}`, {});
  button(ctx, 842, 660, 190, 52, 'CASE BOARD', 'board', {});
}

export function drawJournal(ctx, loreOpen, page = 0) {
  backdrop(ctx);
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.goldBright;
  ctx.font = '700 36px Georgia, serif';
  ctx.fillText('THE KEEPER’S JOURNAL', 40, 84);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = FONT.body;
  ctx.fillText('Every solved case, step by step. Replay one and Wren walks it again.', 40, 114);
  const solved = Object.keys(G.journal).map(Number).sort((a, b) => a - b);
  if (!solved.length) {
    ctx.fillStyle = PALETTE.paperDim;
    ctx.font = FONT.body;
    ctx.fillText('No cases solved yet. The first bottle is waiting in the Clock Room.', 40, 170);
  }
  const perPage = 6;
  const pageCount = Math.max(1, Math.ceil(solved.length / perPage));
  const safePage = Math.min(page, pageCount - 1);
  solved.slice(safePage * perPage, safePage * perPage + perPage).forEach((ci, row) => {
    const entry = G.journal[ci];
    const y = 150 + row * 92;
    ctx.fillStyle = '#2c2044';
    ctx.beginPath(); ctx.roundRect(40, y, 760, 82, 12); ctx.fill();
    ctx.strokeStyle = PALETTE.panelEdge; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(40, y, 760, 82, 12); ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillStyle = PALETTE.goldBright;
    ctx.font = '700 17px Georgia, serif';
    ctx.fillText(CASES[ci].title, 60, y + 28);
    drawStarRow(ctx, 560, y + 22, entry.stars, 3, 10);
    ctx.fillStyle = PALETTE.paperDim;
    ctx.font = FONT.small;
    const stepsText = entry.steps.map((s) => s.label).join('  →  ');
    wrapText(ctx, stepsText, 60, y + 54, 560, 18, 2);
    button(ctx, 640, y + 22, 140, 38, '▶ REPLAY', `replay:${ci}`, { small: true });
  });
  if (pageCount > 1) {
    button(ctx, 560, 710, 240, 48, safePage === 0 ? 'MORE CASES →' : '← EARLIER CASES', 'journalpage', { small: true });
  }
  // lore pages (Second Journal upgrade)
  const lx = 830;
  ctx.fillStyle = '#221838';
  ctx.beginPath(); ctx.roundRect(lx, 150, 410, 470, 14); ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(lx, 150, 410, 470, 14); ctx.stroke();
  ctx.fillStyle = PALETTE.goldBright;
  ctx.font = FONT.heading;
  ctx.fillText('ARCHIVE LORE', lx + 20, 186);
  if (!hasUpgrade('journal2')) {
    ctx.fillStyle = PALETTE.paperDim;
    ctx.font = FONT.body;
    wrapText(ctx, 'The Second Journal (45¢ in the shop) unlocks six lore pages: the first night, Biscuit’s post, Keeper Eleanor, and the order of service.', lx + 20, 222, 370, 24, 5);
  } else if (loreOpen !== null && LORE_PAGES[loreOpen]) {
    const page = LORE_PAGES[loreOpen];
    ctx.fillStyle = PALETTE.paper;
    ctx.font = '700 19px Georgia, serif';
    ctx.fillText(page.title, lx + 20, 226);
    ctx.font = FONT.body;
    wrapText(ctx, page.text, lx + 20, 258, 370, 26, 8);
    button(ctx, lx + 20, 540, 150, 40, '← ALL PAGES', 'lore:-1', { small: true });
  } else {
    LORE_PAGES.forEach((page, i) => {
      button(ctx, lx + 20, 210 + i * 54, 370, 42, `${i + 1}. ${page.title}`, `lore:${i}`, { small: true });
    });
  }
  button(ctx, 40, 710, 200, 48, '← CASE BOARD', 'board', { primary: true });
}

export function drawEnding(ctx, t) {
  backdrop(ctx);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.goldBright;
  ctx.font = '700 46px Georgia, serif';
  ctx.fillText('THE ARCHIVE IS LIT', 640, 130);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = FONT.body;
  wrapText(ctx, 'Petal, bell, and clock. Every bottle on every shelf burns steady, and the great clock ticks like a heart that remembered how. Somewhere below, Biscuit sleeps in a sunbeam of bottled light.', 340, 180, 600, 26, 3);
  ctx.fillStyle = PALETTE.ghost;
  ctx.font = 'italic 20px Georgia, serif';
  wrapText(ctx, '“She kept her word, our Keeper. She just needed hands. Yours, dear. Mind the third step — it has opinions, but so do you now.” — Mabel', 340, 286, 600, 28, 3);
  drawStarRow(ctx, 592, 410, Math.min(3, Math.round(totalStars() / 12)), 3, 22);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.paper;
  ctx.font = FONT.hud;
  ctx.fillText(`Total stars ${totalStars()}/36 · Coins ${G.coins}¢ · Cases solved ${Object.keys(G.stars).length}/12`, 640, 470);
  ctx.font = FONT.body;
  ctx.fillText(totalStars() >= 36 ? 'A perfect keeping. Eleanor could not have done better. She said so. Mabel wrote it down.'
    : 'Replay any case from the journal to chase its missing stars — no hints, under par.', 640, 508);
  button(ctx, 340, 580, 280, 52, 'CASE BOARD', 'board', { primary: true });
  button(ctx, 636, 580, 280, 52, 'JOURNAL & REPLAYS', 'journal', {});
}

export function drawHowTo(ctx) {
  backdrop(ctx);
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.goldBright;
  ctx.font = '700 36px Georgia, serif';
  ctx.fillText('HOW TO PLAY', 40, 84);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = FONT.body;
  const lines = [
    'You are Wren, junior keeper of the Lantern Archive. Twelve bottles of kept light have gone dark; each is a case.',
    'Click the floor to walk. Click a glowing hotspot and Wren walks there and uses it. The label under your cursor always says what a click will do.',
    'Right-click examines. To use an object, click it in the CARRYING strip, then click its target — the oil can on the gate, the fish for Biscuit.',
    'Talk to Mabel in the Clock Room. She remembers what you have done, and her memory is half the Archive.',
    'Puzzles come from the story, not from trying everything on everything: examine first, and the room tells you what it needs.',
    'Wrong tries are answered with a reason. After a few, Wren thinks it through out loud — that diagnosis is free.',
    'Hints cost coins; the shop sells tools that change how you play. Stars reward solving cleanly: no hints, under par clicks.',
    'Every solved case is written into the journal with its steps, ready to replay. Progress saves automatically.',
  ];
  lines.forEach((l, i) => wrapText(ctx, l, 40, 140 + i * 62, 1160, 26, 2));
  button(ctx, 40, 660, 240, 52, '← CASE BOARD', 'board', { primary: true });
}
