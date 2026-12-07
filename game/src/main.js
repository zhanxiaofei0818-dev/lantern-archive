// The Lantern Archive — main loop and wiring. Clicks walk, hotspots answer,
// outcomes from puzzles.js are applied here, and solved cases settle with stars.

import { W, H, SCENE_Y, SCENE_H, FLOOR_Y, CASE_COIN_BASE, STAR_COIN_BONUS, ITEMS } from './config.js';
import { G, load, save, resetSave, startCase, starsForRun, giveItem, takeItem, setFlag, flag, buyUpgrade, hasUpgrade, hintCost } from './state.js';
import { CASES, currentStep, caseSolved } from './cases.js';
import { examine, activate, useItem, useItemOnItem, skeletonOpens } from './puzzles.js';
import { mabelDialogue, mabelFirstTalkSet } from './dialogue.js';
import { ROOM_PAINTERS } from './rooms.js';
import { makeWren, updateWren, drawWren, drawThought, drawMabel, drawBiscuit } from './actors.js';
import { hotspotsIn, hotspotAt, hotspotRect, verbFor } from './hotspots.js';
import { drawInventoryStrip, inventoryAt } from './inventory.js';
import { clearButtons, buttonAt, drawTopBar, drawDialogue, drawActionRow, drawHotspotHints, drawBanner } from './hud.js';
import { drawBoard, drawSettled, drawJournal, drawEnding, drawHowTo } from './screens.js';
import { playSound, toggleMute } from './audio.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const wren = makeWren();
wren.speedBoost = hasUpgrade('boots') ? 1.6 : 1;

const dialogue = { lines: [{ who: 'narr', text: 'The Lantern Archive. Twelve bottles have gone dark. Wren, junior keeper, first week.' }], index: 0, chars: 9999, choices: null };
let thought = null;
let thoughtUntil = 0;
let hover = null;
let hoverItem = null;
let mouse = { x: 0, y: 0 };
let banner = null;
let bannerUntil = 0;
let glintBoostUntil = 0;
let result = null;
let loreOpen = null;
let journalPage = 0;
let runSteps = [];
let shotMode = false;
let shotTime = 2.4;
let lastClickAt = 0;
let pendingSolve = false;

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) {
  shotMode = true;
  applyShot(shot, {
    placeWren(x, facing) { wren.x = x; wren.targetX = x; wren.facing = facing; },
    setHover(id) { hover = hotspotsIn(G.room).find((h) => h.id === id) || null; },
    sayNow(lines) { dialogue.lines = lines; dialogue.index = 0; dialogue.chars = 9999; dialogue.choices = null; },
    banner(text, sub) { banner = { text, sub }; bannerUntil = Infinity; },
    setResult(r) { result = r; },
  });
} else {
  const hadSave = load();
  wren.speedBoost = hasUpgrade('boots') ? 1.6 : 1;
  // First ever load: open mid-play in Case 1, not on a menu. The board is one click away.
  if (!hadSave) beginCase(0);
}

function fitCanvas() {
  const scale = Math.min(innerWidth / W, innerHeight / H);
  canvas.style.width = `${Math.floor(W * scale)}px`;
  canvas.style.height = `${Math.floor(H * scale)}px`;
}
addEventListener('resize', fitCanvas);
fitCanvas();

function toGame(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) };
}

function say(lines, choices = null) {
  if (!lines || !lines.length) return;
  dialogue.lines = lines;
  dialogue.index = 0;
  dialogue.chars = 0;
  dialogue.choices = choices;
  statusEl.textContent = lines[0].text;
}

function think(text, seconds = 6) {
  thought = text;
  thoughtUntil = performance.now() / 1000 + seconds;
}

function showBanner(text, sub, seconds = 3.2) {
  banner = { text, sub };
  bannerUntil = performance.now() / 1000 + seconds;
}

function applyOutcome(out, hotspotId) {
  if (!out) return;
  if (out.set) for (const [k, v] of Object.entries(out.set)) setFlag(k, v);
  if (out.give) out.give.forEach(giveItem);
  if (out.take) out.take.forEach(takeItem);
  if (out.record) runSteps.push({ room: G.room, hotspotId: hotspotId || null, label: out.record });
  if (out.sound) playSound(out.sound);
  if (out.goto) {
    G.room = out.goto;
    wren.x = out.goto === 'archive' ? 1150 : 120;
    wren.targetX = wren.x;
    wren.pending = null;
  }
  if (out.openDialogue === 'mabel') {
    G.mabelMet = true;
    const first = mabelFirstTalkSet();
    for (const [k, v] of Object.entries(first)) setFlag(k, v);
    const d = mabelDialogue();
    say(d.lines, d.choices);
    save();
    return;
  }
  if (out.lines && out.lines.length) say(out.lines);
  if (out.fruitless) {
    G.fruitless += 1;
    playSound('fail');
    if (G.fruitless >= 3) {
      const step = currentStep(G.caseIndex, G.flags);
      if (step) think(step.diagnose, 8);
      G.fruitless = 0;
    }
  } else if (out.record || out.give?.length || out.goto) {
    G.fruitless = 0;
  }
  save();
  if (caseSolved(G.caseIndex, G.flags)) pendingSolve = true;
}

function settleCase() {
  pendingSolve = false;
  const stars = starsForRun(CASES[G.caseIndex].par);
  const prevBest = G.stars[G.caseIndex] || 0;
  const coinsEarned = CASE_COIN_BASE + stars * STAR_COIN_BONUS;
  G.coins += coinsEarned;
  G.stars[G.caseIndex] = Math.max(prevBest, stars);
  G.unlocked = Math.min(12, Math.max(G.unlocked, G.caseIndex + 2));
  const seconds = Math.max(1, Math.round((Date.now() - G.caseStartedAt) / 1000));
  let diagnosis = null;
  if (G.hintsUsed > 0) diagnosis = `You used ${G.hintsUsed} hint${G.hintsUsed > 1 ? 's' : ''}. The journal kept your steps — replay the case and the stars are yours.`;
  else if (G.clicks > CASES[G.caseIndex].par) diagnosis = `${G.clicks} clicks against par ${CASES[G.caseIndex].par}. Double-click runs; the magnifier glints every hotspot.`;
  result = {
    caseIndex: G.caseIndex, stars, coinsEarned, clicks: G.clicks,
    hints: G.hintsUsed, seconds, diagnosis,
    steps: runSteps.length ? runSteps : CASES[G.caseIndex].steps.map((s) => ({ label: s.objective })),
  };
  G.journal[G.caseIndex] = { steps: result.steps, stars, clicks: G.clicks, hints: G.hintsUsed };
  if (G.caseIndex === 11) G.finished = true;
  G.screen = 'settled';
  playSound('chime');
  save();
}

function beginCase(index) {
  startCase(index, CASES[index].kit);
  runSteps = [];
  result = null;
  wren.x = 640; wren.targetX = 640; wren.pending = null;
  wren.speedBoost = hasUpgrade('boots') ? 1.6 : 1;
  say([{ who: 'narr', text: `${CASES[index].title}. ${CASES[index].brief}` }]);
  showBanner(CASES[index].title.toUpperCase(), CASES[index].brief, 3.4);
  save();
}

function startReplay(caseIndex) {
  const entry = G.journal[caseIndex];
  if (!entry || !entry.steps.length) return;
  G.caseIndex = caseIndex;
  G.screen = 'room';
  G.replay = { caseIndex, idx: -1 };
  say([{ who: 'narr', text: `Replay — ${CASES[caseIndex].title}. Click to walk each step again.` }]);
  advanceReplay();
}

function advanceReplay() {
  const entry = G.journal[G.replay.caseIndex];
  G.replay.idx += 1;
  if (G.replay.idx >= entry.steps.length) {
    say([{ who: 'narr', text: 'Replay complete. The bottle lights again, exactly as it did.' }]);
    G.replay = null;
    return;
  }
  const step = entry.steps[G.replay.idx];
  if (step.room) G.room = step.room;
  const h = hotspotsIn(G.room).find((x) => x.id === step.hotspotId);
  if (h) wren.targetX = hotspotRect(h).standX;
  say([{ who: 'narr', text: `Step ${G.replay.idx + 1} of ${entry.steps.length}: ${step.label}` }]);
  playSound('step');
}

function walkThen(h, action) {
  const rect = hotspotRect(h);
  const tx = Math.max(40, Math.min(1240, rect.standX));
  // Close enough: act now. Walking is for crossing rooms, not for waiting.
  if (Math.abs(tx - wren.x) <= 180) {
    wren.targetX = tx;
    wren.facing = tx >= wren.x ? 1 : -1;
    action();
    return;
  }
  wren.targetX = tx;
  wren.pending = action;
}

// A click while Wren is walking to an action hurries her there and completes it,
// instead of cancelling the thing the player asked for.
function hurryPending() {
  if (!wren.pending) return false;
  wren.x = wren.targetX;
  const act = wren.pending;
  wren.pending = null;
  wren.walking = false;
  act();
  return true;
}

const DOOR_IDS = new Set(['doorClock', 'doorArchive', 'doorClock2', 'gate']);

function interactHotspot(h, examineOnly) {
  G.clicks += 1;
  playSound('click');
  walkThen(h, () => {
    if (examineOnly) {
      applyOutcome(examine(h.id), h.id);
      return;
    }
    // Doors are for walking through: a selected item never turns a doorway into a puzzle —
    // except the rusted gate, which is exactly the puzzle until it is oiled.
    const rustyGate = h.id === 'gate' && G.caseIndex === 0 && !flag('gateOiled');
    if (G.selected && (!DOOR_IDS.has(h.id) || rustyGate)) {
      const itemId = G.selected;
      const out = useItem(itemId, h.id);
      applyOutcome(out, h.id);
      if (!out.fruitless) G.selected = null;
      return;
    }
    applyOutcome(activate(h.id), h.id);
  });
}

function handleAction(action) {
  playSound('click');
  if (action.startsWith('case:')) { beginCase(Number(action.slice(5))); return; }
  if (action.startsWith('buy:')) {
    if (buyUpgrade(action.slice(4))) { playSound('coin'); wren.speedBoost = hasUpgrade('boots') ? 1.6 : 1; }
    return;
  }
  if (action.startsWith('replay:')) { startReplay(Number(action.slice(7))); return; }
  if (action.startsWith('lore:')) { const n = Number(action.slice(5)); loreOpen = n < 0 ? null : n; return; }
  if (action.startsWith('choice:')) {
    const i = Number(action.slice(7));
    const choice = dialogue.choices && dialogue.choices[i];
    if (choice) {
      if (choice.set) for (const [k, v] of Object.entries(choice.set)) setFlag(k, v);
      if (choice.record) runSteps.push({ room: G.room, hotspotId: 'mabel', label: choice.record });
      say(choice.lines, choice.close ? null : dialogue.choices);
      if (choice.close) dialogue.choices = null;
      save();
      if (caseSolved(G.caseIndex, G.flags)) pendingSolve = true;
    }
    return;
  }
  switch (action) {
    case 'board': G.screen = 'board'; G.replay = null; break;
    case 'journal': G.screen = 'journal'; break;
    case 'howto': G.screen = 'howto'; break;
    case 'ending': G.screen = 'ending'; break;
    case 'mute': toggleMute(); save(); break;
    case 'hint': {
      const cost = hintCost();
      const step = currentStep(G.caseIndex, G.flags);
      if (step && G.coins >= cost) {
        G.coins -= cost;
        G.hintsUsed += 1;
        think(`Hint: ${step.hint}`, 9);
        playSound('coin');
        save();
      } else if (step) think('Not enough coins for a hint. Solve a case, or trust the diagnosis — it is free.', 6);
      break;
    }
    case 'skeleton': {
      const step = currentStep(G.caseIndex, G.flags);
      if (step && hasUpgrade('skeletonkey') && !G.skeletonUsed) {
        G.skeletonUsed = true;
        G.hintsUsed += 1;
        applyOutcome(skeletonOpens(step.flag), null);
      }
      break;
    }
    case 'magnifier': glintBoostUntil = performance.now() / 1000 + 10; break;
    case 'journalpage': journalPage = journalPage === 0 ? 1 : 0; break;
    case 'reset': resetSave(); beginCase(0); break;
    default: break;
  }
}

function advanceDialogue() {
  const line = dialogue.lines[dialogue.index];
  if (!line) return false;
  if (dialogue.chars < line.text.length) { dialogue.chars = line.text.length; return true; }
  if (dialogue.choices && dialogue.index >= dialogue.lines.length - 1) return true; // wait for a choice
  if (dialogue.index < dialogue.lines.length - 1) {
    dialogue.index += 1;
    dialogue.chars = 0;
    statusEl.textContent = dialogue.lines[dialogue.index].text;
    return true;
  }
  if (pendingSolve) { settleCase(); return true; }
  return false;
}

canvas.addEventListener('click', (e) => {
  const p = toGame(e);
  const now = performance.now();
  const doubleClick = now - lastClickAt < 320;
  lastClickAt = now;
  const btn = buttonAt(p.x, p.y);
  if (btn) { handleAction(btn.action); return; }
  if (G.screen !== 'room') return;
  if (G.replay) { advanceReplay(); return; }
  if (p.y >= SCENE_Y && p.y <= SCENE_Y + SCENE_H && hurryPending()) return;
  // inventory
  const itemId = inventoryAt(p.x, p.y);
  if (itemId) {
    if (G.selected && G.selected !== itemId) {
      G.clicks += 1;
      const out = useItemOnItem(G.selected, itemId);
      applyOutcome(out, null);
      if (!out.fruitless) G.selected = null;
      return;
    }
    G.selected = G.selected === itemId ? null : itemId;
    if (G.selected) think(ITEMS[itemId].blurb, 5);
    playSound('click');
    return;
  }
  // dialogue advance (clicks in the scene also advance finished lines first)
  if (p.y > SCENE_Y + SCENE_H) { advanceDialogue(); return; }
  if (dialogue.choices) { advanceDialogue(); return; }
  // A click during the typewriter finishes the line AND still lands on the scene:
  // reading fast should never cost a click.
  if (dialogue.chars < dialogue.lines[dialogue.index].text.length) {
    dialogue.chars = dialogue.lines[dialogue.index].text.length;
  } else if (dialogue.index < dialogue.lines.length - 1) {
    advanceDialogue();
    return;
  }
  if (pendingSolve) { settleCase(); return; }
  // scene
  const sy = p.y - SCENE_Y;
  const h = hotspotAt(G.room, p.x, sy);
  if (h) {
    if (doubleClick) wren.speedBoost = (hasUpgrade('boots') ? 1.6 : 1) * 1.9;
    else wren.speedBoost = hasUpgrade('boots') ? 1.6 : 1;
    interactHotspot(h, false);
  } else {
    G.clicks += 1;
    wren.targetX = Math.max(40, Math.min(1240, p.x));
    wren.pending = null;
    if (doubleClick) wren.speedBoost = (hasUpgrade('boots') ? 1.6 : 1) * 1.9;
  }
});

canvas.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  const p = toGame(e);
  if (G.screen !== 'room' || G.replay) return;
  const itemId = inventoryAt(p.x, p.y);
  if (itemId) { think(ITEMS[itemId].blurb, 6); return; }
  const sy = p.y - SCENE_Y;
  if (sy < 0 || sy > SCENE_H) return;
  const h = hotspotAt(G.room, p.x, sy);
  if (h) interactHotspot(h, true);
});

canvas.addEventListener('mousemove', (e) => {
  mouse = toGame(e);
  hoverItem = inventoryAt(mouse.x, mouse.y);
  if (shotMode) return; // poses keep their staged hover
  const sy = mouse.y - SCENE_Y;
  hover = G.screen === 'room' && sy >= 0 && sy <= SCENE_H ? hotspotAt(G.room, mouse.x, sy) : null;
  canvas.style.cursor = hover || hoverItem ? 'pointer' : 'default';
});

addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { G.screen = 'board'; G.replay = null; }
  if (e.key === 'm' || e.key === 'M') { toggleMute(); save(); }
  if ((e.key === 'f' || e.key === 'F') && hasUpgrade('magnifier')) glintBoostUntil = performance.now() / 1000 + 10;
  if ((e.key === 'h' || e.key === 'H') && G.screen === 'room') handleAction('hint');
  if (e.key === ' ' || e.key === 'Enter') advanceDialogue();
  if (dialogue.choices && ['1', '2', '3', '4', '5'].includes(e.key)) handleAction(`choice:${Number(e.key) - 1}`);
});

// Test hook: lets the interaction test drive the real game state (not used in play).
window.__lantern = { G, beginCase, applyOutcome, settleCase, wren, dialogue };

let last = performance.now();
function frame(nowMs) {
  const dt = Math.min(0.05, (nowMs - last) / 1000);
  last = nowMs;
  const t = shotMode ? shotTime : nowMs / 1000;
  clearButtons();

  if (G.screen === 'board') drawBoard(ctx, t);
  else if (G.screen === 'settled' && result) drawSettled(ctx, result);
  else if (G.screen === 'journal') drawJournal(ctx, loreOpen, journalPage);
  else if (G.screen === 'ending') drawEnding(ctx, t);
  else if (G.screen === 'howto') drawHowTo(ctx);
  else {
    // room screen
    drawTopBar(ctx);
    ctx.save();
    ctx.translate(0, SCENE_Y);
    ROOM_PAINTERS[G.room](ctx, t);
    if (G.room === 'clock') drawMabel(ctx, t);
    if (G.room === 'glasshouse') drawBiscuit(ctx, t);
    drawWren(ctx, wren, t, FLOOR_Y);
    ctx.restore();
    const glintBoost = t < glintBoostUntil;
    drawHotspotHints(ctx, hotspotsIn(G.room).map(hotspotRect), hover ? hotspotRect(hover) : null, t, glintBoost, hover ? verbFor(hover, G.selected) : '');
    if (thought && t < thoughtUntil) drawThought(ctx, wren, thought, FLOOR_Y + SCENE_Y);
    if (banner && t < bannerUntil) drawBanner(ctx, banner.text, banner.sub, t);
    if (G.replay) {
      ctx.fillStyle = 'rgba(23,17,38,0.85)';
      ctx.beginPath(); ctx.roundRect(440, SCENE_Y + 10, 400, 34, 9); ctx.fill();
      ctx.fillStyle = '#ffd98a';
      ctx.font = '700 16px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('REPLAY — CLICK TO WALK THE NEXT STEP', 640, SCENE_Y + 32);
    }
    drawDialogue(ctx, dialogue);
    drawInventoryStrip(ctx, hoverItem);
    drawActionRow(ctx);
    if (!shotMode) {
      updateWren(wren, dt);
      const line = dialogue.lines[dialogue.index];
      if (line && dialogue.chars < line.text.length) dialogue.chars += dt * 55;
      if (pendingSolve && dialogue.index >= dialogue.lines.length - 1 && dialogue.chars >= (line ? line.text.length : 0)) {
        // let the last line land, then settle on the next click (advanceDialogue)
      }
    }
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
