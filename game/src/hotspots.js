// Hotspots: the usable places in each painted room. Rects are scene-local (1280 x 452);
// standX is where Wren walks to before she acts, so using always looks like going there.

import { ITEMS } from './config.js';
import { G, flag } from './state.js';

export const HOTSPOTS = [
  // ---- Archive Hall
  { id: 'shelf', room: 'archive', x: 56, y: 52, w: 348, h: 196, standX: 230, name: 'bottle shelf' },
  { id: 'ladder', room: 'archive', x: 412, y: 64, w: 78, h: 272, standX: 452, name: 'ladder' },
  { id: 'lanternstand', room: 'archive', x: 508, y: 176, w: 58, h: 168, standX: 536, name: 'lantern stand' },
  { id: 'lamp', room: 'archive', x: 602, y: 26, w: 96, h: 128, standX: 650, name: 'tower lamp' },
  { id: 'ledger', room: 'archive', x: 618, y: 252, w: 128, h: 58, standX: 682, name: 'great ledger' },
  { id: 'drawer', room: 'archive', x: 706, y: 306, w: 112, h: 52, standX: 762, name: 'desk drawer' },
  { id: 'rug', room: 'archive', x: 500, y: 386, w: 300, h: 52, standX: 650, name: 'rug' },
  { id: 'coatstand', room: 'archive', x: 868, y: 118, w: 72, h: 248, standX: 904, name: 'coat stand' },
  { id: 'cabinet', room: 'archive', x: 958, y: 238, w: 212, h: 178, standX: 1064, name: 'cabinet of names' },
  { id: 'bottleMoth', room: 'archive', x: 972, y: 168, w: 52, h: 66, standX: 998, name: 'Moth bottle' },
  { id: 'bottleBell', room: 'archive', x: 1038, y: 168, w: 52, h: 66, standX: 1064, name: 'Bell bottle' },
  { id: 'bottleMoon', room: 'archive', x: 1104, y: 168, w: 52, h: 66, standX: 1130, name: 'Moon bottle' },
  { id: 'doorClock', room: 'archive', x: 1196, y: 138, w: 74, h: 262, standX: 1224, name: 'door to the Clock Room' },
  // ---- Clock Room
  { id: 'doorArchive', room: 'clock', x: 14, y: 138, w: 72, h: 262, standX: 58, name: 'door to the Archive Hall' },
  { id: 'workbench', room: 'clock', x: 112, y: 262, w: 272, h: 104, standX: 248, name: 'workbench' },
  { id: 'clockface', room: 'clock', x: 486, y: 18, w: 308, h: 272, standX: 640, name: 'great clock' },
  { id: 'gears', room: 'clock', x: 556, y: 296, w: 168, h: 84, standX: 640, name: 'clock gears' },
  { id: 'bellrope', room: 'clock', x: 826, y: 54, w: 52, h: 312, standX: 852, name: 'bell rope' },
  { id: 'mabel', room: 'clock', x: 892, y: 108, w: 104, h: 204, standX: 920, name: 'Mabel' },
  { id: 'gate', room: 'clock', x: 1078, y: 116, w: 166, h: 254, standX: 1160, name: 'Glasshouse gate' },
  // ---- Glasshouse
  { id: 'doorClock2', room: 'glasshouse', x: 14, y: 138, w: 72, h: 262, standX: 58, name: 'door to the Clock Room' },
  { id: 'pond', room: 'glasshouse', x: 104, y: 230, w: 310, h: 202, standX: 244, name: 'pond' },
  { id: 'pot', room: 'glasshouse', x: 418, y: 272, w: 86, h: 144, standX: 461, name: 'clay pot' },
  { id: 'fountain', room: 'glasshouse', x: 556, y: 168, w: 168, h: 204, standX: 640, name: 'fountain' },
  { id: 'ivy', room: 'glasshouse', x: 756, y: 36, w: 150, h: 236, standX: 830, name: 'ivy' },
  { id: 'littledoor', room: 'glasshouse', x: 792, y: 150, w: 80, h: 196, standX: 832, name: 'little door' },
  { id: 'bench', room: 'glasshouse', x: 884, y: 264, w: 330, h: 104, standX: 1049, name: 'potting bench' },
  { id: 'cat', room: 'glasshouse', x: 972, y: 224, w: 112, h: 86, standX: 1028, name: 'Biscuit the cat' },
];

export function hotspotsIn(room) {
  return HOTSPOTS.filter((h) => h.room === room && isAvailable(h));
}

export function isAvailable(h) {
  // During Case 2 itself the ivy state is case-local, so replays can cut it again;
  // in later cases the ivy stays cut for good.
  const ivyCut = G.caseIndex === 1 ? flag('ivyCut') : (flag('ivyCut') || !!G.stars[1]);
  if (h.id === 'littledoor') return ivyCut;
  if (h.id === 'ivy') return !ivyCut;
  return true;
}

// Biscuit relocates to the fountain once fed; his hotspot follows him.
export function hotspotRect(h) {
  if (h.id === 'cat' && flag('catFed')) return { ...h, x: 596, y: 166, h: 56, standX: 640 };
  return h;
}

export function hotspotAt(room, x, y) {
  const list = hotspotsIn(room);
  // Smallest rect wins, so bottles and the cat beat the furniture behind them.
  const hits = list
    .map((h) => hotspotRect(h))
    .filter((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h)
    .sort((a, b) => a.w * a.h - b.w * b.h);
  return hits[0] || null;
}

const TAKE_VERBS = {
  drawer: 'Open the desk drawer',
  bench: 'Search the potting bench',
  pond: 'Look by the pond',
  workbench: 'Search the workbench',
  littledoor: 'Open the little door',
  pot: 'Tend the clay pot',
  bellrope: 'Ring the bell',
  cat: 'Pet Biscuit',
  fountain: 'Drink from the fountain',
  cabinet: 'Open the cabinet of names',
  gate: 'Go through the Glasshouse gate',
  doorClock: 'Go to the Clock Room',
  doorArchive: 'Go to the Archive Hall',
  doorClock2: 'Go to the Clock Room',
  mabel: 'Talk to Mabel',
  bottleMoth: 'Touch the Moth bottle',
  bottleBell: 'Touch the Bell bottle',
  bottleMoon: 'Touch the Moon bottle',
};

// The verb line under the cursor: it always says what a click will do,
// including when the honest answer is "look closer first".
export function verbFor(h, selectedItemId) {
  if (selectedItemId && ITEMS[selectedItemId]) {
    return `Use ${ITEMS[selectedItemId].name} on ${h.name}`;
  }
  if (h.id === 'gate' && G.caseIndex === 0 && !flag('gateOiled')) return 'Examine the rusted gate';
  if (h.id === 'bellrope' && G.caseIndex === 7 && !flag('bellMended')) return 'Examine the frayed bell rope';
  if (h.id === 'drawer' && G.caseIndex === 6 && !flag('drawerOpen')) return 'Examine the locked drawer';
  if (h.id === 'cabinet' && G.caseIndex === 9 && !flag('cabinetOpen')) return 'Examine the locked cabinet';
  if (h.id === 'cat' && G.caseIndex === 2 && !flag('catFed')) return 'Look at Biscuit';
  if (TAKE_VERBS[h.id]) return TAKE_VERBS[h.id];
  return `Examine the ${h.name}`;
}
