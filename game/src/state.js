// Campaign state: 12 cases, stars, coins, upgrades, journal, and the localStorage save.
// A case is solved by setting its story flags; stars reward solving cleanly and quickly.

import { SHOP, HINT_COST } from './config.js';

const SAVE_KEY = 'lantern-archive-save-v1';

export function freshState() {
  return {
    screen: 'board',           // board | room | settled | journal | ending
    room: 'archive',
    caseIndex: 0,              // the case being played (0-based)
    unlocked: 1,               // cases open on the board
    stars: {},                 // caseIndex -> 1..3 best
    coins: 30,
    upgrades: {},              // shop id -> true
    flags: {},                 // story flags for the current case run
    inventory: [],
    selected: null,            // selected inventory item id
    clicks: 0,                 // clicks this case run (par star)
    hintsUsed: 0,
    fruitless: 0,              // wrong tries in a row (triggers diagnosis)
    caseStartedAt: 0,
    journal: {},               // caseIndex -> { steps: [...], stars, clicks, hints }
    loreRead: {},              // lore page id -> true
    mabelMet: false,
    skeletonUsed: false,
    replay: null,              // { caseIndex, step } while a journal replay runs
    muted: false,
    finished: false,
  };
}

export const G = freshState();

export function save() {
  try {
    const { screen, replay, ...keep } = G;
    localStorage.setItem(SAVE_KEY, JSON.stringify(keep));
  } catch { /* storage may be unavailable; the game still plays */ }
}

export function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    Object.assign(G, freshState(), data, { screen: 'board', replay: null });
    return true;
  } catch {
    return false;
  }
}

export function resetSave() {
  try { localStorage.removeItem(SAVE_KEY); } catch { /* ignore */ }
  Object.assign(G, freshState());
}

export function totalStars() {
  return Object.values(G.stars).reduce((a, b) => a + b, 0);
}

export function hasUpgrade(id) {
  return !!G.upgrades[id];
}

export function hintCost() {
  return hasUpgrade('hintlantern') ? Math.ceil(HINT_COST / 2) : HINT_COST;
}

export function buyUpgrade(id) {
  const item = SHOP.find((s) => s.id === id);
  if (!item || G.upgrades[id] || G.coins < item.price) return false;
  G.coins -= item.price;
  G.upgrades[id] = true;
  save();
  return true;
}

export function giveItem(id) {
  if (!G.inventory.includes(id)) G.inventory.push(id);
}

export function takeItem(id) {
  G.inventory = G.inventory.filter((x) => x !== id);
  if (G.selected === id) G.selected = null;
}

export function hasItem(id) {
  return G.inventory.includes(id);
}

export function setFlag(name, value = true) {
  G.flags[name] = value;
}

export function flag(name) {
  return !!G.flags[name];
}

// Begin (or replay) a case: story flags and the bag reset to the case's starting kit,
// while coins, stars and upgrades carry across the whole campaign.
export function startCase(index, startingKit) {
  G.caseIndex = index;
  G.flags = {};
  G.inventory = [...startingKit];
  G.selected = null;
  G.clicks = 0;
  G.hintsUsed = 0;
  G.fruitless = 0;
  G.skeletonUsed = false;
  G.replay = null;
  G.room = 'archive';
  G.screen = 'room';
  G.caseStartedAt = Date.now();
  save();
}

// Stars for a finished run: solved, no hints, and at or under par clicks.
export function starsForRun(parClicks) {
  let stars = 1;
  if (G.hintsUsed === 0) stars += 1;
  if (G.clicks <= parClicks) stars += 1;
  return stars;
}
