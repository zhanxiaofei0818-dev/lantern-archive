// Screenshot poses (?shot=cover|board|glasshouse|settled). Each pose is a real game
// state reached through the game's own systems — flags, inventory, dialogue — frozen
// for the camera, never composited.

import { G, freshState } from './state.js';

export function applyShot(name, api) {
  Object.assign(G, freshState());
  if (name === 'cover') {
    // Case 6 mid-mystery: Wren carries the crank and cog into the Clock Room,
    // Mabel is mid-sentence, the crank is selected for the great clock.
    G.screen = 'room';
    G.room = 'clock';
    G.caseIndex = 5;
    G.unlocked = 6;
    G.stars = { 0: 3, 1: 2, 2: 3, 3: 2, 4: 3 };
    G.coins = 145;
    G.upgrades = { boots: true };
    G.flags = { triedCrank: true, haveCog: true };
    G.inventory = ['crank', 'cog'];
    G.selected = 'cog';
    G.clicks = 7;
    G.mabelMet = true;
    api.placeWren(500, 1);
    api.setHover('gears');
    api.sayNow([
      { who: 'mabel', text: 'We kept spares behind the ladder books. Eleanor said a clock should always have a second chance within reach.' },
    ]);
  } else if (name === 'board') {
    G.screen = 'board';
    G.unlocked = 7;
    G.stars = { 0: 3, 1: 3, 2: 2, 3: 3, 4: 2, 5: 3 };
    G.coins = 132;
    G.upgrades = { boots: true, journal2: true };
    G.caseIndex = 6;
  } else if (name === 'glasshouse') {
    // Case 4 bloom moment: the moon seed has just opened in the Glasshouse.
    G.screen = 'room';
    G.room = 'glasshouse';
    G.caseIndex = 3;
    G.unlocked = 4;
    G.stars = { 0: 3, 1: 2, 2: 3 };
    G.coins = 88;
    G.flags = { seedPlanted: true, haveCan2: true, canFilled: true, seedWatered: true };
    G.inventory = ['wateringcan', 'shears'];
    G.clicks = 9;
    api.placeWren(352, 1);
    api.setHover('pot');
    api.sayNow([{ who: 'wren', text: 'Oh. Hello, little light. The bloom opened — take its petal, Wren.' }]);
  } else if (name === 'settled') {
    G.screen = 'settled';
    G.caseIndex = 5;
    G.unlocked = 7;
    G.stars = { 0: 3, 1: 2, 2: 3, 3: 2, 4: 3, 5: 3 };
    G.coins = 190;
    api.setResult({
      caseIndex: 5, stars: 3, coinsEarned: 45, clicks: 11, hints: 0, seconds: 96,
      diagnosis: null,
      steps: [
        { label: 'Tried the crank; a cog is missing' },
        { label: 'Found the spare cog behind the ladder books' },
        { label: 'Fitted the cog into the gears' },
        { label: 'Wound the great clock' },
      ],
    });
  }
  return true;
}
