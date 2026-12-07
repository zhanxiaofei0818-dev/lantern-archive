// The 12 cases of the Lantern Archive. Each case is a short story chain: notice a problem,
// learn what it needs from the room itself, fetch the right thing, and set it right.
// A step is done when its flag is set; the first unfinished step is the on-screen objective.

export const CASES = [
  {
    title: 'Case 1 · The Rusted Gate',
    brief: 'The Glasshouse gate has rusted shut. Something in the Archive can loosen it.',
    par: 14, kit: [],
    steps: [
      { flag: 'sawGate', objective: 'Try the Glasshouse gate in the Clock Room', hint: 'The iron gate is in the Clock Room, past the Archive Hall door.', diagnose: 'The gate will not move. Rust has eaten the hinge — it needs oil, not strength.' },
      { flag: 'haveOil', objective: 'Find something to oil the hinge', hint: 'Keepers keep machine oil in the Archive desk drawer.', diagnose: 'You need oil. The desk drawer in the Archive Hall is the likeliest place.' },
      { flag: 'gateOiled', objective: 'Oil the gate hinge', hint: 'Select the Oil Can, then click the gate.', diagnose: 'Oil first, then push. Select the Oil Can in your strip and click the gate.' },
      { flag: 'haveShears', objective: 'Take the shears from the potting bench', hint: 'Through the gate, in the Glasshouse, on the potting bench.', diagnose: 'The shears wait on the potting bench in the Glasshouse.' },
    ],
  },
  {
    title: 'Case 2 · The Ivy Door',
    brief: 'Ivy has swallowed a little door in the Glasshouse wall. The shears remember how to argue.',
    par: 12, kit: ['shears'],
    steps: [
      { flag: 'sawIvy', objective: 'Examine the ivy on the Glasshouse wall', hint: 'The thickest ivy grows on the Glasshouse back wall.', diagnose: 'Look closely at the ivy — something rectangular hides behind it.' },
      { flag: 'ivyCut', objective: 'Cut the ivy back', hint: 'Select the Garden Shears, then click the ivy.', diagnose: 'Shears, then ivy. Select the shears in your strip first.' },
      { flag: 'nookOpen', objective: 'Open the little door', hint: 'Click the little door the ivy was hiding.', diagnose: 'The little door is free now. Click it to open the nook.' },
      { flag: 'haveCan', objective: 'Take what the nook kept', hint: 'The watering can, inside the nook.', diagnose: 'Take the watering can from the nook.' },
    ],
  },
  {
    title: 'Case 3 · The Sleeping Cat',
    brief: 'Biscuit the cat is asleep on the potting bench, exactly where you need to be.',
    par: 14, kit: [],
    steps: [
      { flag: 'sawCat', objective: 'See what Biscuit is sleeping on', hint: 'The potting bench in the Glasshouse. Gently.', diagnose: 'Biscuit will not move for hands. He might move for lunch.' },
      { flag: 'haveNet', objective: 'Find a way to catch a fish', hint: 'A pond net hangs beside the Glasshouse pond.', diagnose: 'Fish first. The pond net hangs by the pond.' },
      { flag: 'haveFish', objective: 'Catch a fish for Biscuit', hint: 'Select the Pond Net, then click the pond.', diagnose: 'Net, then pond. Select the net in your strip.' },
      { flag: 'catFed', objective: 'Offer the fish to Biscuit', hint: 'Select the Pond Fish, then click Biscuit.', diagnose: 'Biscuit is dreaming of exactly this fish. Offer it.' },
      { flag: 'haveSeed', objective: 'Take the seed packet from the bench', hint: 'Now that the bench is free.', diagnose: 'The seed packet is on the bench, where Biscuit was.' },
    ],
  },
  {
    title: 'Case 4 · The Thirsty Seed',
    brief: 'A moon seed, a clay pot, and a fountain that runs clear. Some cases are just gardening.',
    par: 14, kit: ['seed'],
    steps: [
      { flag: 'seedPlanted', objective: 'Plant the moon seed', hint: 'Select the Moon Seed, then click the clay pot.', diagnose: 'Seed, then pot. The clay pot stands by the Glasshouse bench.' },
      { flag: 'haveCan2', objective: 'Find the watering can', hint: 'On the potting bench, where you left it.', diagnose: 'The watering can is on the potting bench.' },
      { flag: 'canFilled', objective: 'Fill the watering can', hint: 'Select the Watering Can, then click the fountain.', diagnose: 'An empty can helps no seed. Fill it at the fountain.' },
      { flag: 'seedWatered', objective: 'Water the planted seed', hint: 'Select the full Watering Can, then click the pot.', diagnose: 'Water, then patience. The pot is waiting.' },
      { flag: 'havePetal', objective: 'Take the moon petal', hint: 'Click the bloom on the pot.', diagnose: 'The bloom opened. Take its petal — it is bottled moonlight.' },
    ],
  },
  {
    title: "Case 5 · Mabel's Brooch",
    brief: 'Mabel, who kept this light a hundred years ago, has lost something silver. She remembers everything else.',
    par: 14, kit: [],
    steps: [
      { flag: 'metMabelCase', objective: 'Talk to Mabel in the Clock Room', hint: 'The pale lady by the great clock. Click her to talk.', diagnose: 'Mabel is waiting by the clock. She will tell you what she lost.' },
      { flag: 'haveBrooch', objective: 'Find what Mabel lost', hint: 'A silver moth, lost where keepers wipe their boots — try the Archive rug.', diagnose: 'Something silver glints under the Archive rug. Look there.' },
      { flag: 'broochReturned', objective: 'Return the brooch to Mabel', hint: 'Select the brooch, then click Mabel.', diagnose: 'Mabel has waited a century. Give her the brooch.' },
      { flag: 'haveCrank', objective: 'Take what Mabel unlocks for you', hint: 'The brass crank on the Clock Room workbench.', diagnose: 'Mabel opened the workbench drawer. Take the brass crank.' },
    ],
  },
  {
    title: 'Case 6 · The Stopped Clock',
    brief: 'The great clock stopped at midnight, years ago. The Archive has been holding its breath since.',
    par: 14, kit: ['crank'],
    steps: [
      { flag: 'triedCrank', objective: 'Try winding the great clock', hint: 'Select the Brass Crank, then click the clock face.', diagnose: 'Wind it and listen. The clock will tell you what is wrong.' },
      { flag: 'haveCog', objective: 'Find the missing cog', hint: 'Mabel mentioned a spare behind the Archive ladder books.', diagnose: 'A cog is missing. Keepers hid spares behind the ladder books in the Archive.' },
      { flag: 'cogFitted', objective: 'Fit the cog into the gears', hint: 'Select the Clock Cog, then click the gears.', diagnose: 'Cog into gears first. Then wind.' },
      { flag: 'clockWound', objective: 'Wind the clock', hint: 'Select the Brass Crank, then click the clock face.', diagnose: 'Now wind. The clock has waited long enough.' },
    ],
  },
  {
    title: 'Case 7 · The Dark Bottle',
    brief: 'One bottle on the Archive shelf has gone dark, and its label will not read in this light.',
    par: 16, kit: [],
    steps: [
      { flag: 'sawDark', objective: 'Examine the dark bottle', hint: 'The bottle shelf in the Archive Hall. One bottle is dark.', diagnose: 'Look at the dark bottle first. Its label holds the answer.' },
      { flag: 'haveKey', objective: 'Find a way into the desk drawer', hint: 'Keepers hang small keys in coat pockets. Try the coat stand.', diagnose: 'The drawer is locked. A small key hides in the coat stand pocket.' },
      { flag: 'drawerOpen', objective: 'Unlock the desk drawer', hint: 'Select the Small Key, then click the drawer.', diagnose: 'Key, then drawer. Select the key in your strip.' },
      { flag: 'haveCandle', objective: 'Take a light from the drawer', hint: 'The candle stub, inside the drawer.', diagnose: 'Take the candle from the drawer.' },
      { flag: 'candleLit', objective: 'Light the candle', hint: 'Select the Candle Stub, then click the lantern stand.', diagnose: 'A candle needs a flame. The lantern stand by the shelf burns steady.' },
      { flag: 'labelRead', objective: 'Read the dark bottle by candlelight', hint: 'Select the lit candle, then click the bottle shelf.', diagnose: 'Bring the candle to the shelf. The label will read itself.' },
    ],
  },
  {
    title: 'Case 8 · The Tangled Bell',
    brief: 'The bell that calls the hours has a frayed, tangled rope. Mabel hums when it rings true.',
    par: 14, kit: [],
    steps: [
      { flag: 'sawBell', objective: 'Examine the bell rope', hint: 'Beside the great clock in the Clock Room.', diagnose: 'Look at the bell rope. It is frayed where hands have pulled for years.' },
      { flag: 'haveRibbon', objective: 'Find something strong to mend it', hint: 'Silk ribbon, in the potting bench drawer in the Glasshouse.', diagnose: 'Rope wants silk. The bench drawer in the Glasshouse keeps ribbon.' },
      { flag: 'bellMended', objective: 'Mend the bell rope', hint: 'Select the Red Ribbon, then click the bell rope.', diagnose: 'Ribbon around the fray, then pull. Select the ribbon first.' },
      { flag: 'bellRung', objective: 'Ring the bell', hint: 'Click the mended bell rope.', diagnose: 'Ring it. Mabel has been humming the tune for a century.' },
      { flag: 'haveLens', objective: 'Take what the bell revealed', hint: 'On the workbench, where Mabel was pointing.', diagnose: 'Mabel pointed at the workbench. Take the tower lens.' },
    ],
  },
  {
    title: 'Case 9 · The Fogged Lens',
    brief: 'The tower lamp in the Archive has no lens, and the lens you carry cannot see through its own fog.',
    par: 12, kit: ['lens'],
    steps: [
      { flag: 'triedLens', objective: 'Try fitting the lens', hint: 'Select the Tower Lens, then click the tower lamp.', diagnose: 'Fit it and see. Fog answers fog, usually.' },
      { flag: 'haveCloth', objective: 'Find something soft to polish with', hint: 'A linen cloth hangs on the Archive coat stand.', diagnose: 'Glass wants linen. The coat stand keeps a polishing cloth.' },
      { flag: 'lensPolished', objective: 'Polish the lens', hint: 'Select the Linen Cloth, then click the Tower Lens in your strip.', diagnose: 'Cloth on lens, in your strip. Select the cloth, then click the lens.' },
      { flag: 'lensFitted', objective: 'Fit the polished lens', hint: 'Select the Tower Lens, then click the tower lamp.', diagnose: 'Now fit the lens. The Archive has missed its beam.' },
    ],
  },
  {
    title: 'Case 10 · The Sunken Key',
    brief: 'The new beam caught something glinting at the bottom of the Glasshouse pond.',
    par: 14, kit: [],
    steps: [
      { flag: 'sawGlint', objective: 'Look into the pond', hint: 'The Glasshouse pond, where the beam touched.', diagnose: 'Look into the pond. Something down there is catching light.' },
      { flag: 'haveNet2', objective: 'Find a way to reach the bottom', hint: 'The pond net, by the pond where you left it.', diagnose: 'Hands are too short. The pond net reaches.' },
      { flag: 'haveCabinetKey', objective: 'Fish up what glints', hint: 'Select the Pond Net, then click the pond.', diagnose: 'Net into the pond, slow and steady.' },
      { flag: 'cabinetOpen', objective: 'Unlock the Archive cabinet', hint: 'Select the Cabinet Key, then click the cabinet.', diagnose: 'The key is green with pond water and patience. Use it on the cabinet.' },
    ],
  },
  {
    title: 'Case 11 · The Cabinet of Names',
    brief: 'Three bottles in the cabinet have lost their names. The ledger remembers the order they love.',
    par: 16, kit: [],
    steps: [
      { flag: 'readNames', objective: 'Read the ledger page', hint: 'The great ledger on the Archive desk.', diagnose: 'The ledger names the order. Read it before you touch the bottles.' },
      { flag: 'bottle1', objective: 'Light the bottles in the ledger order (1 of 3)', hint: 'The ledger page names the first bottle. Read it again if unsure.', diagnose: 'The order lives in the ledger, not in guesswork. Read the page, then touch.' },
      { flag: 'bottle2', objective: 'Light the bottles in the ledger order (2 of 3)', hint: 'One lit. The ledger names the second.', diagnose: 'Second in the ledger’s order. The page remembers; so will you.' },
      { flag: 'bottle3', objective: 'Light the bottles in the ledger order (3 of 3)', hint: 'One remains, as the ledger wrote.', diagnose: 'The last of the three. Then all will sing together.' },
    ],
  },
  {
    title: "Case 12 · The Keeper's Return",
    brief: 'The cabinet kept one last note: “Light what I could not — petal, bell, and clock.”',
    par: 14, kit: ['petal', 'crank'],
    steps: [
      { flag: 'readNote', objective: "Read the Keeper's note", hint: 'In the Archive cabinet, under the ledger page.', diagnose: 'The note is in the cabinet. Read what the Keeper left you.' },
      { flag: 'petalPlaced', objective: 'Place the moon petal', hint: 'Select the Moon Petal, then click the bottle shelf.', diagnose: 'Petal on the shelf, where the dark bottle waited.' },
      { flag: 'bellRung2', objective: 'Ring the bell', hint: 'The bell rope in the Clock Room.', diagnose: 'Ring the bell, as the note asks.' },
      { flag: 'clockWound2', objective: 'Wind the clock', hint: 'Select the Brass Crank, then click the clock face.', diagnose: 'Wind the clock last. Then listen.' },
    ],
  },
];

export function currentStep(caseIndex, flags) {
  const c = CASES[caseIndex];
  if (!c) return null;
  return c.steps.find((s) => !flags[s.flag]) || null;
}

export function caseSolved(caseIndex, flags) {
  const c = CASES[caseIndex];
  return !!c && c.steps.every((s) => flags[s.flag]);
}

export function stepsDone(caseIndex, flags) {
  const c = CASES[caseIndex];
  return c ? c.steps.filter((s) => flags[s.flag]).length : 0;
}
