// The Lantern Archive — shared constants: canvas layout, palette, item catalogue, shop stock.
// Everything visual in the game is painted on canvas from these numbers; no image files ship.

export const W = 1280;
export const H = 800;

// Vertical layout bands (logical pixels). The scene is the painted room; the bands below it
// always show a dialogue line and the inventory strip, so every moment reads as a complete
// point and click screen.
export const TOP_BAR_H = 54;          // case, stars, coins, buttons
export const SCENE_Y = TOP_BAR_H;     // painted room starts here
export const SCENE_H = 452;           // painted room height
export const SCENE_BOTTOM = SCENE_Y + SCENE_H; // 506
export const DIALOGUE_Y = SCENE_BOTTOM;
export const DIALOGUE_H = 118;
export const INVENTORY_Y = DIALOGUE_Y + DIALOGUE_H; // 624
export const INVENTORY_H = 92;
export const ACTION_Y = INVENTORY_Y + INVENTORY_H;  // 716
export const ACTION_H = H - ACTION_Y;               // 84

export const FLOOR_Y = 444; // Wren's feet on the room floor, scene-local (scene is SCENE_H tall)

export const PALETTE = {
  ink: '#171126',
  panel: '#221838',
  panelEdge: '#4a3566',
  paper: '#f3e6c8',
  paperDim: '#cbb98f',
  gold: '#f2b64f',
  goldBright: '#ffd98a',
  lantern: '#ffb347',
  teal: '#3fa7a0',
  tealDark: '#1d4e4a',
  rose: '#d96a7b',
  violet: '#6c4f9e',
  ghost: '#bfe8e2',
  good: '#7fd08a',
  bad: '#e07a6a',
};

export const FONT = {
  title: '700 34px Georgia, "Times New Roman", serif',
  heading: '700 22px Georgia, "Times New Roman", serif',
  body: '18px Georgia, "Times New Roman", serif',
  small: '15px Georgia, "Times New Roman", serif',
  tiny: '13px Georgia, "Times New Roman", serif',
  hud: '700 17px Georgia, "Times New Roman", serif',
  hudSmall: '700 14px Georgia, "Times New Roman", serif',
};

// Every carryable object. `icon` names the little painter in inventory.js; `blurb` is what
// Wren says when you examine the item in the strip.
export const ITEMS = {
  oilcan:  { name: 'Oil Can',      icon: 'oilcan',  blurb: 'Half full of machine oil. Smells of almonds and old hinges.' },
  crank:   { name: 'Brass Crank',  icon: 'crank',   blurb: 'Heavy brass, square socket. It wants a clock to wind.' },
  shears:  { name: 'Garden Shears',icon: 'shears',  blurb: 'Sharp enough to argue with ivy, and win.' },
  brooch:  { name: "Mabel's Brooch", icon: 'brooch', blurb: 'A silver moth with pearl wings. Someone has missed this for a hundred years.' },
  fish:    { name: 'Pond Fish',    icon: 'fish',    blurb: 'Still wiggling. A cat somewhere is already dreaming about this.' },
  seed:    { name: 'Moon Seed',    icon: 'seed',    blurb: 'It glows faintly when the room is dark. Plant it somewhere kind.' },
  petal:   { name: 'Moon Petal',   icon: 'petal',   blurb: 'Cool to the touch, bright as bottled moonlight.' },
  cog:     { name: 'Clock Cog',    icon: 'cog',     blurb: 'Twelve teeth, one chipped. The clock has been limping without it.' },
  smallkey:{ name: 'Small Key',    icon: 'key',     blurb: 'Small, brass, patient. It fits a drawer somewhere.' },
  candle:  { name: 'Candle Stub',  icon: 'candle',  blurb: 'Beeswax. Needs a flame before it can tell any secrets.' },
  ribbon:  { name: 'Red Ribbon',   icon: 'ribbon',  blurb: 'Strong silk. Long enough to mend a bell rope, or fish for treasure.' },
  lens:    { name: 'Tower Lens',   icon: 'lens',    blurb: 'A lighthouse lens, fogged with a century of breath and dust.' },
  cloth:   { name: 'Linen Cloth',  icon: 'cloth',   blurb: 'Soft linen, folded with care. Made for polishing glass.' },
  net:     { name: 'Pond Net',     icon: 'net',     blurb: 'A net on a willow handle. Good for fish, keys, and lost afternoons.' },
  cabinetkey: { name: 'Cabinet Key', icon: 'key',   blurb: 'Green with pond water. It has waited at the bottom a long time.' },
  wateringcan: { name: 'Watering Can', icon: 'wateringcan', blurb: 'Empty, for now. The fountain in the Glasshouse runs clear.' },
};

// The Keeper's Shop. Every upgrade changes how the game plays; nothing is decoration.
export const SHOP = [
  { id: 'boots',   name: 'Swift Boots',   price: 40,  blurb: 'Wren walks 60% faster, everywhere, forever.' },
  { id: 'magnifier', name: 'Magnifier',   price: 55,  blurb: 'Press F: every hotspot glints bright for 10 seconds.' },
  { id: 'hintlantern', name: 'Hint Lantern', price: 70, blurb: 'Hints cost half. The lantern remembers the way.' },
  { id: 'journal2', name: 'Second Journal', price: 45, blurb: 'Unlocks 6 lore pages about the Archive and its Keeper.' },
  { id: 'skeletonkey', name: 'Skeleton Key', price: 90, blurb: 'Once per case, unlocks one locked step. Counts as a hint.' },
];

export const HINT_COST = 15;      // coins per hint (halved with the Hint Lantern)
export const CASE_COIN_BASE = 25; // coins for solving a case
export const STAR_COIN_BONUS = 10;

export const ROOM_NAMES = {
  archive: 'Archive Hall',
  clock: 'Clock Room',
  glasshouse: 'Glasshouse',
};

export const ROOM_ORDER = ['archive', 'clock', 'glasshouse'];
