// Puzzle logic: what happens when Wren examines, uses, or combines things.
// Every outcome is data — lines to speak, items to move, flags to set — applied by main.js.
// Wrong tries answer with a specific reason, never a bare "that doesn't work".

import { G, flag } from './state.js';

const say = (who, text) => ({ who, text });
const wren = (text) => say('wren', text);
const narr = (text) => say('narr', text);
const mabel = (text) => say('mabel', text);

function out(o) {
  return { lines: [], give: [], take: [], set: {}, fruitless: false, sound: 'click', ...o };
}

const ci = () => G.caseIndex;

// ---------------------------------------------------------------- examine
export function examine(id) {
  switch (id) {
    case 'ledger':
      if (ci() === 10 && !flag('readNames'))
        return out({ lines: [narr('The ledger page is headed “Bottles that lost their names.”'), wren('“Light them as they were loved: first the Moth, then the Bell, then the Moon.”')], set: { readNames: true }, record: 'Read the ledger order: Moth, Bell, Moon', sound: 'success' });
      return out({ lines: [narr('The great ledger. Every keeper since 1893 signed the night watch here.'), wren('The last signature is a hundred years old. The pen is still warm. I choose not to think about that.')] });
    case 'shelf':
      if (ci() === 6 && !flag('sawDark'))
        return out({ lines: [narr('Rows of bottled light, each labeled in a keeper’s hand. One bottle is dark.'), wren('Its label is there, but the ink will not read in this gloom. I need a closer light.')], set: { sawDark: true }, record: 'Found the dark bottle', sound: 'success' });
      if (ci() === 11)
        return out({ lines: [narr('The shelf where the dark bottle waited. A space the shape of a petal is empty.'), wren('“Petal, bell, and clock.” The shelf is first.')] });
      return out({ lines: [narr('Bottled light, shelf upon shelf. Each bottle is a night someone kept safe.'), wren('They hum very quietly, like bees remembering summer.')] });
    case 'drawer':
      if (ci() === 6 && !flag('drawerOpen'))
        return out({ lines: [wren('Locked. The keyhole is small and smug about it.')] });
      return out({ lines: [narr('The desk drawer: string, sealing wax, a keeper’s odds and ends.')] });
    case 'ladder':
      if (ci() === 5 && !flag('haveCog'))
        return out({ lines: [narr('Behind the ladder books, something brass glints.'), wren('A spare cog. Twelve teeth, one chipped. The clock has been limping without it.')], give: ['cog'], set: { haveCog: true }, record: 'Found the spare cog behind the ladder books', sound: 'pickup' });
      return out({ lines: [narr('A rolling ladder. From the top, the whole Archive looks like a held breath.'), wren('I can see three rooms’ worth of dust from here. Historic dust.')] });
    case 'coatstand':
      if (ci() === 6 && !flag('haveKey'))
        return out({ lines: [narr('A keeper’s coat, still holding its shape. Something small and brass sleeps in the pocket.'), wren('A small key. Keepers are predictable in the best way.')], give: ['smallkey'], set: { haveKey: true }, record: 'Found the small key in the coat pocket', sound: 'pickup' });
      if (ci() === 8 && !flag('haveCloth'))
        return out({ lines: [narr('A linen cloth hangs folded on the coat stand, kept for glass.'), wren('Soft as a secret. This will polish the lens.')], give: ['cloth'], set: { haveCloth: true }, record: 'Took the linen cloth', sound: 'pickup' });
      return out({ lines: [narr('The coat stand holds one coat, one hat, and a hundred years of coming home.')] });
    case 'rug':
      if (ci() === 4 && flag('metMabelCase') && !flag('haveBrooch'))
        return out({ lines: [narr('Under the rug’s corner, silver catches the light: a moth with pearl wings.'), wren('Mabel’s brooch. It fell where keepers wipe their boots, just as she said.')], give: ['brooch'], set: { haveBrooch: true }, record: 'Found Mabel’s brooch under the rug', sound: 'pickup' });
      if (ci() === 4 && !flag('metMabelCase'))
        return out({ lines: [narr('Something silver glints under the rug’s corner.'), wren('Someone lost that. Someone in the Clock Room might know who.')] });
      return out({ lines: [narr('The rug is worn in a keeper’s path: door, desk, shelf, door.')] });
    case 'cabinet':
      if (ci() === 11 && !flag('readNote'))
        return out({ lines: [narr('Inside the cabinet, under the ledger page, a folded note in a careful hand.'), wren('“Light what I could not: petal, bell, and clock. Then listen. — E.”')], set: { readNote: true }, record: 'Read the Keeper’s note', sound: 'success' });
      if (ci() === 9 && !flag('cabinetOpen'))
        return out({ lines: [wren('Locked, and the keyhole is green with age. This lock has been swimming, somehow.')] });
      return out({ lines: [narr('The cabinet of names. Three bottles inside wait to be called correctly.')] });
    case 'lamp':
      if (ci() === 8 && flag('lensFitted'))
        return out({ lines: [narr('The tower lamp throws a clean beam across the Archive. Dust dances in it like tiny keepers.')] });
      return out({ lines: [narr('The tower lamp, lensless. Its socket is polished by hopeful hands.')] });
    case 'lanternstand':
      return out({ lines: [narr('A lantern stand by the shelf, its flame steady as a held note. Keepers lit candles here.')] });
    case 'bottleMoth': case 'bottleBell': case 'bottleMoon': {
      const name = id === 'bottleMoth' ? 'Moth' : id === 'bottleBell' ? 'Bell' : 'Moon';
      const lit = (id === 'bottleMoth' && flag('bottle1')) || (id === 'bottleBell' && flag('bottle2')) || (id === 'bottleMoon' && flag('bottle3'));
      return out({ lines: [narr(`A bottle etched with a ${name.toLowerCase()}. ${lit ? 'It glows, content.' : 'It is dark, and a little sulky about it.'}`)] });
    }
    case 'mabel':
      return out({ lines: [narr('Mabel, first keeper of the Lantern Archive, dead a hundred years and still on shift.'), wren('She has the posture of someone who has never once been late.')] });
    case 'clockface':
      if (G.stars[5])
        return out({ lines: [narr('The great clock ticks, slow and sure, like a heart that remembered how.')] });
      return out({ lines: [narr('The great clock stopped at midnight. Its hands point at nothing, politely.')] });
    case 'gears':
      if (ci() === 5 && !flag('cogFitted'))
        return out({ lines: [narr('Gear upon gear, and one clean gap where a cog should be.'), wren('There. The clock is missing a tooth in its smile.')] });
      return out({ lines: [narr('Brass gears, patient as geology.')] });
    case 'workbench':
      if (ci() === 4 && !flag('broochReturned'))
        return out({ lines: [narr('The workbench drawer is locked. A moth is carved into its front.'), wren('Mabel’s mark. She would open it for a friend.')] });
      return out({ lines: [narr('The workbench: tools laid out by a hand that loved order.')] });
    case 'bellrope':
      if (ci() === 7 && !flag('sawBell'))
        return out({ lines: [narr('The bell rope is frayed and tangled where a century of hands pulled it.'), wren('It would snap before it sang. It needs mending, something strong and soft.')], set: { sawBell: true }, record: 'Found the frayed bell rope', sound: 'success' });
      return out({ lines: [narr('The bell rope. Pull it and the whole Archive listens.')] });
    case 'gate':
      if (ci() === 0 && !flag('gateOiled'))
        return out({ lines: [narr('The Glasshouse gate. Rust has welded the hinge into one orange opinion.'), wren('Force will not move this. Oil might persuade it.')], set: { sawGate: true }, record: 'Found the rusted gate', sound: 'success' });
      return out({ lines: [narr('The Glasshouse gate, oiled and obliging.')] });
    case 'cat':
      if (ci() === 2 && !flag('catFed'))
        return out({ lines: [narr('Biscuit, asleep on the potting bench, exactly on the seed packet.'), wren('He is not moving for hands. He might move for lunch.')], set: { sawCat: true }, record: 'Found Biscuit asleep on the seed packet', sound: 'success' });
      return out({ lines: [narr('Biscuit, asleep in a sunbeam he found himself. The purr is structural.')] });
    case 'bench':
      if (ci() === 2 && !flag('catFed'))
        return out({ lines: [wren('I cannot reach past Biscuit. He has seniority and claws.')] });
      return out({ lines: [narr('The potting bench: tools, twine, and a drawer that sticks in wet weather.')] });
    case 'ivy':
      if (ci() === 1 && !flag('sawIvy'))
        return out({ lines: [narr('Ivy thick as a curtain. Behind it, the wall has a rectangular secret.'), wren('A little door, swallowed whole. The shears can argue with this.')], set: { sawIvy: true }, record: 'Spotted the door behind the ivy', sound: 'success' });
      return out({ lines: [narr('Ivy, well-behaved now, framing the little door like a portrait.')] });
    case 'littledoor':
      return out({ lines: [narr('A little door, keeper-sized, with a brass knob worn bright.')] });
    case 'fountain':
      return out({ lines: [narr('The fountain runs clear and cold, fed by a spring under the hill.')] });
    case 'pond':
      if (ci() === 9 && !flag('sawGlint'))
        return out({ lines: [narr('Deep in the pond, something catches the new beam and winks.'), wren('Metal. Small. Patient. Something down there has been waiting to be found.')], set: { sawGlint: true }, record: 'Spotted the glint in the pond', sound: 'success' });
      return out({ lines: [narr('The pond. Fish shadows drift like slow thoughts.')] });
    case 'pot':
      if (flag('seedWatered')) return out({ lines: [narr('The moon bloom, open and glowing, smelling faintly of rain on stone.')] });
      if (flag('seedPlanted')) return out({ lines: [narr('A small mound of dark earth. Something under it is deciding to be brave.')] });
      return out({ lines: [narr('A clay pot of good dark earth, empty and expectant.')] });
    default:
      return out({ lines: [narr('Nothing special. The Archive keeps its secrets in better places.')] });
  }
}

// ---------------------------------------------------------------- activate (plain click)
export function activate(id) {
  switch (id) {
    case 'doorClock': return out({ goto: 'clock', lines: [narr('The Clock Room. The air smells of brass and time.')] });
    case 'doorArchive': return out({ goto: 'archive', lines: [narr('The Archive Hall. Bottled light hums on every shelf.')] });
    case 'doorClock2': return out({ goto: 'clock', lines: [narr('Back to the Clock Room.')] });
    case 'gate':
      if (ci() === 0 && !flag('gateOiled')) return examine('gate');
      return out({ goto: 'glasshouse', lines: [narr('The Glasshouse. Green light, wet earth, and Biscuit’s domain.')] });
    case 'drawer':
      if (ci() === 0 && !flag('haveOil'))
        return out({ lines: [narr('The drawer slides open. Machine oil, exactly where a keeper would keep it.'), wren('Half full. Enough for one very rusty hinge.')], give: ['oilcan'], set: { haveOil: true }, record: 'Took the oil can from the desk drawer', sound: 'pickup' });
      if (ci() === 6 && !flag('drawerOpen')) return examine('drawer');
      if (ci() === 6 && flag('drawerOpen') && !flag('haveCandle'))
        return out({ lines: [narr('Inside: string, wax, and a beeswax candle stub.'), wren('A candle. Now it needs a flame and a dark label to read.')], give: ['candle'], set: { haveCandle: true }, record: 'Took the candle from the drawer', sound: 'pickup' });
      return examine('drawer');
    case 'bench':
      if (ci() === 0 && !flag('haveShears'))
        return out({ lines: [narr('Garden shears, oiled and sharp, laid out like an invitation.'), wren('Mine now. The ivy does not know what is coming.')], give: ['shears'], set: { haveShears: true }, record: 'Took the garden shears', sound: 'pickup' });
      if (ci() === 2 && flag('catFed') && !flag('haveSeed'))
        return out({ lines: [narr('The seed packet, warm from Biscuit. “Moon seeds. Plant kindly.”'), wren('One seed. The Archive believes in small beginnings.')], give: ['seed'], set: { haveSeed: true }, record: 'Took the moon seed packet', sound: 'pickup' });
      if (ci() === 3 && !flag('haveCan2'))
        return out({ lines: [narr('The watering can, where the nook kept it safe.'), wren('Empty. The fountain will fix that.')], give: ['wateringcan'], set: { haveCan2: true }, record: 'Took the watering can', sound: 'pickup' });
      if (ci() === 7 && !flag('haveRibbon'))
        return out({ lines: [narr('The bench drawer sticks, then gives. Inside: red silk ribbon, strong as a promise.'), wren('Silk for the bell rope. Mabel will hum.')], give: ['ribbon'], set: { haveRibbon: true }, record: 'Took the red ribbon', sound: 'pickup' });
      return examine('bench');
    case 'pond':
      if (ci() === 2 && !flag('haveNet'))
        return out({ lines: [narr('A pond net hangs on the willow peg beside the pond.'), wren('For fish, keys, and lost afternoons. Today: fish.')], give: ['net'], set: { haveNet: true }, record: 'Took the pond net', sound: 'pickup' });
      if (ci() === 9 && !flag('haveNet2'))
        return out({ lines: [narr('The pond net, on its peg, ready for deeper work.'), wren('Hands are too short for this. The net reaches.')], give: ['net'], set: { haveNet2: true }, record: 'Took the pond net', sound: 'pickup' });
      return examine('pond');
    case 'littledoor':
      if (ci() === 1 && !flag('ivyCut')) return examine('ivy');
      if (ci() === 1 && !flag('nookOpen'))
        return out({ lines: [narr('The little door opens on a nook lined with cedar. Something tin glints inside.')], set: { nookOpen: true }, record: 'Opened the ivy nook', sound: 'success' });
      if (ci() === 1 && flag('nookOpen') && !flag('haveCan'))
        return out({ lines: [narr('A watering can, kept dry and ready for a hundred years.'), wren('The Keeper planned for thirsty seeds. I like her already.')], give: ['wateringcan'], set: { haveCan: true }, record: 'Took the watering can from the nook', sound: 'pickup' });
      return examine('littledoor');
    case 'pot':
      if (ci() === 3 && flag('seedWatered') && !flag('havePetal'))
        return out({ lines: [narr('The moon bloom gives up one petal, cool and bright as bottled moonlight.'), wren('Thank you. The Archive will keep this safe.')], give: ['petal'], set: { havePetal: true }, record: 'Took the moon petal', sound: 'pickup' });
      return examine('pot');
    case 'workbench':
      if (ci() === 4 && flag('broochReturned') && !flag('haveCrank'))
        return out({ lines: [narr('The workbench drawer stands open. Inside, on green felt: a brass crank.'), wren('Square socket, heavy brass. This winds the great clock.')], give: ['crank'], set: { haveCrank: true }, record: 'Took the brass crank', sound: 'pickup' });
      if (ci() === 7 && flag('bellRung') && !flag('haveLens'))
        return out({ lines: [narr('Where Mabel pointed: a tower lens, wrapped in cloth, fogged with a century of breath.'), wren('The lamp’s missing eye. It needs polishing before it can see.')], give: ['lens'], set: { haveLens: true }, record: 'Took the tower lens', sound: 'pickup' });
      return examine('workbench');
    case 'mabel':
      return out({ openDialogue: 'mabel', sound: 'click' });
    case 'bellrope':
      if (ci() === 7 && flag('bellMended') && !flag('bellRung'))
        return out({ lines: [narr('The bell speaks — one clear note that rolls through all three rooms.'), mabel('There. That is the tune. A hundred years, and it still knows it. Look at the workbench, dear. I kept something for a keeper who mends things.')], set: { bellRung: true }, record: 'Rang the mended bell', sound: 'chime' });
      if (ci() === 11 && flag('readNote') && !flag('bellRung2'))
        return out({ lines: [narr('The bell speaks, and somewhere a bottle answers with light.'), mabel('Petal, bell, and clock. She always did like an order of service.')], set: { bellRung2: true }, record: 'Rang the bell for the Keeper', sound: 'chime' });
      if (ci() === 7 && !flag('bellMended'))
        return out({ lines: [wren('It would snap before it sang. Mend first, ring second.')], fruitless: true });
      return out({ lines: [narr('The bell gives a soft, contented note. Biscuit approves, briefly.')], sound: 'chime' });
    case 'cat':
      if (ci() === 2 && !flag('catFed')) return examine('cat');
      return out({ lines: [narr('Biscuit opens one eye, judges you kindly, and closes it again. The purr deepens.')] });
    case 'fountain':
      return out({ lines: [narr('Cold, clear water. Wren drinks from cupped hands like every keeper before her.')] });
    case 'bottleMoth': case 'bottleBell': case 'bottleMoon': {
      if (ci() !== 10) return examine(id);
      if (!flag('readNames'))
        return out({ lines: [wren('Three dark bottles, three names. Touching them blindly would be rude. The ledger first.')], fruitless: true });
      const want = !flag('bottle1') ? 'bottleMoth' : !flag('bottle2') ? 'bottleBell' : 'bottleMoon';
      if (id === want) {
        const stepFlag = id === 'bottleMoth' ? 'bottle1' : id === 'bottleBell' ? 'bottle2' : 'bottle3';
        const name = id === 'bottleMoth' ? 'Moth' : id === 'bottleBell' ? 'Bell' : 'Moon';
        return out({ lines: [narr(`The ${name} bottle kindles, soft and sure. ${id === 'bottleMoon' ? 'All three sing together, a chord of bottled light.' : 'One down. The ledger order holds.'}`)], set: { [stepFlag]: true }, record: `Lit the ${name} bottle`, sound: 'success' });
      }
      return out({ lines: [narr('The bottles dim and sulk. Wrong order.'), wren('Moth, then Bell, then Moon. The ledger was clear; my hands were hasty.')], set: { bottle1: false, bottle2: false }, fruitless: true });
    }
    case 'cabinet':
      if (ci() === 11) return examine('cabinet');
      return examine('cabinet');
    default:
      return examine(id);
  }
}

// ---------------------------------------------------------------- use item on hotspot
export function useItem(itemId, id) {
  const key = `${itemId}@${id}`;
  switch (key) {
    case 'oilcan@gate':
      if (ci() === 0 && !flag('gateOiled'))
        return out({ lines: [narr('Oil creeps into the hinge. The gate sighs, then swings like it never doubted you.'), wren('There. Rust is just iron that needed persuading.')], set: { gateOiled: true, sawGate: true }, record: 'Oiled the gate hinge', sound: 'success' });
      break;
    case 'shears@ivy':
      if (ci() === 1 && !flag('ivyCut'))
        return out({ lines: [narr('Snip, snip. The ivy parts like a curtain at a small, green theatre.'), wren('A little door. The Glasshouse has been keeping secrets politely.')], set: { ivyCut: true, sawIvy: true }, record: 'Cut back the ivy', sound: 'success' });
      break;
    case 'net@pond':
      if (ci() === 2 && !flag('haveFish'))
        return out({ lines: [narr('Slow, steady — and the net comes up with one bright, indignant fish.'), wren('Sorry, friend. You are about to be extremely appreciated.')], give: ['fish'], set: { haveFish: true }, record: 'Caught a fish for Biscuit', sound: 'pickup' });
      if (ci() === 9 && !flag('haveCabinetKey'))
        return out({ lines: [narr('The net rises dripping, and in its mesh: a key, green with pond water and patience.'), wren('The cabinet key. It waited at the bottom all this time.')], give: ['cabinetkey'], set: { haveCabinetKey: true }, record: 'Fished up the cabinet key', sound: 'pickup' });
      break;
    case 'fish@cat':
      if (ci() === 2 && !flag('catFed'))
        return out({ lines: [narr('Biscuit wakes, considers the fish, and relocates to the fountain with great dignity.'), wren('The bench is free. Diplomacy works.')], take: ['fish'], set: { catFed: true, sawCat: true }, record: 'Fed Biscuit; he moved to the fountain', sound: 'success' });
      break;
    case 'seed@pot':
      if (ci() === 3 && !flag('seedPlanted'))
        return out({ lines: [narr('The moon seed settles into dark earth. It glows once, faintly, like a held breath let go.')], take: ['seed'], set: { seedPlanted: true }, record: 'Planted the moon seed', sound: 'success' });
      break;
    case 'wateringcan@fountain':
      if (ci() === 3 && !flag('canFilled'))
        return out({ lines: [narr('The can fills, clear and cold, heavy with promise.')], set: { canFilled: true }, record: 'Filled the watering can', sound: 'success' });
      break;
    case 'wateringcan@pot':
      if (ci() === 3 && flag('seedPlanted') && flag('canFilled') && !flag('seedWatered'))
        return out({ lines: [narr('Water darkens the earth. For a moment, nothing. Then — a sprout, uncurling, and a bloom opening like a small moon.'), wren('Oh. Hello, little light.')], set: { seedWatered: true }, record: 'Watered the seed; it bloomed', sound: 'chime' });
      if (ci() === 3 && flag('seedPlanted') && !flag('canFilled'))
        return out({ lines: [wren('The can is empty. The fountain first, then the pot.')], fruitless: true });
      if (ci() === 3 && !flag('seedPlanted'))
        return out({ lines: [wren('Watering empty earth is just making mud with extra steps. Plant the seed first.')], fruitless: true });
      break;
    case 'brooch@mabel':
      if (ci() === 4 && !flag('broochReturned'))
        return out({ lines: [mabel('My moth. Oh — my moth. A hundred years I have reached for it every morning, out of habit.'), mabel('You are a keeper, Wren. Take the crank from my workbench. The clock has waited for hands like yours.')], take: ['brooch'], set: { broochReturned: true }, record: 'Returned Mabel’s brooch', sound: 'chime' });
      break;
    case 'crank@clockface':
      if (ci() === 5 && !flag('cogFitted'))
        return out({ lines: [narr('The crank turns — then grinds to a stop. Somewhere inside, a gear spins on nothing.'), wren('A cog is missing. The clock is trying to smile with a gap in its teeth. Spares lived behind the ladder books, Mabel said.')], set: { triedCrank: true }, record: 'Tried the crank; a cog is missing', sound: 'success' });
      if (ci() === 5 && flag('cogFitted') && !flag('clockWound'))
        return out({ lines: [narr('The crank turns smooth and sure. The great clock clears its throat — and chimes, once, like a heart remembering how to beat.'), mabel('Midnight, at last, is over. Listen to it go.')], set: { clockWound: true, triedCrank: true }, record: 'Wound the great clock', sound: 'chime' });
      if (ci() === 11 && !flag('clockWound2')) {
        if (!flag('petalPlaced') || !flag('bellRung2'))
          return out({ lines: [wren('Not yet. The note said petal, bell, and clock — in that order. The clock is last.')], fruitless: true });
        return out({ lines: [narr('The crank turns. The clock chimes. The bell answers. On the shelf, the petal kindles — and every bottle in the Archive lights at once, like a city remembering dawn.'), mabel('She kept her word, our Keeper. She just needed hands. Yours, dear.')], set: { clockWound2: true }, record: 'Wound the clock; the Archive lit', sound: 'chime' });
      }
      break;
    case 'cog@gears':
      if (ci() === 5 && !flag('cogFitted'))
        return out({ lines: [narr('The cog seats with a small, satisfied click. The gear train is whole again.'), wren('Now the crank. Gently. It has waited a century.')], take: ['cog'], set: { cogFitted: true, triedCrank: true }, record: 'Fitted the cog into the gears', sound: 'success' });
      break;
    case 'smallkey@drawer':
      if (ci() === 6 && !flag('drawerOpen'))
        return out({ lines: [narr('The small key turns like it was never away. The drawer opens.')], set: { drawerOpen: true }, record: 'Unlocked the desk drawer', sound: 'success' });
      break;
    case 'candle@lanternstand':
      if (ci() === 6 && !flag('candleLit'))
        return out({ lines: [narr('The candle takes the flame and stands a little taller. Now it can tell secrets.')], set: { candleLit: true }, record: 'Lit the candle', sound: 'success' });
      break;
    case 'candle@shelf':
      if (ci() === 6 && flag('candleLit') && !flag('labelRead'))
        return out({ lines: [narr('By candlelight the label reads: “For Mabel, who kept the light when no one was watching.” The dark bottle kindles as Wren shelves it true.'), wren('It was never broken. It was just waiting to be read.')], set: { labelRead: true }, record: 'Read the label; the bottle lit', sound: 'chime' });
      if (ci() === 6 && !flag('candleLit'))
        return out({ lines: [wren('An unlit candle reads nothing. The lantern stand first.')], fruitless: true });
      break;
    case 'ribbon@bellrope':
      if (ci() === 7 && !flag('bellMended'))
        return out({ lines: [narr('Silk wraps the fray, knot over knot, until the rope is whole and handsome.'), wren('Strong and soft. Now — ring it.')], take: ['ribbon'], set: { bellMended: true, sawBell: true }, record: 'Mended the bell rope with ribbon', sound: 'success' });
      break;
    case 'lens@lamp':
      if (ci() === 8 && !flag('lensPolished'))
        return out({ lines: [narr('The lens seats — and the beam comes out as fog, apologizing.'), wren('It cannot see through its own century. Linen, patience, and small circles.')], set: { triedLens: true }, record: 'Tried the fogged lens', sound: 'success' });
      if (ci() === 8 && flag('lensPolished') && !flag('lensFitted'))
        return out({ lines: [narr('The polished lens seats, and the tower lamp throws a clean beam across the Archive — out the window, over the Glasshouse, touching the pond.'), wren('There. And look — something down in the pond just winked back.')], take: ['lens'], set: { lensFitted: true, triedLens: true }, record: 'Fitted the polished lens', sound: 'chime' });
      break;
    case 'cabinetkey@cabinet':
      if (ci() === 9 && !flag('cabinetOpen'))
        return out({ lines: [narr('The green key turns. The cabinet of names opens on three dark bottles and a folded page.'), wren('Names next. The ledger will know the order.')], set: { cabinetOpen: true }, record: 'Unlocked the cabinet of names', sound: 'success' });
      break;
    case 'petal@shelf':
      if (ci() === 11 && flag('readNote') && !flag('petalPlaced'))
        return out({ lines: [narr('The moon petal settles into its space on the shelf, and glows a little brighter, like it recognizes the address.')], take: ['petal'], set: { petalPlaced: true }, record: 'Placed the moon petal', sound: 'success' });
      if (ci() === 11 && !flag('readNote'))
        return out({ lines: [wren('The note first. I want to do this the way she asked.')], fruitless: true });
      break;
    default:
      break;
  }
  return wrongUse(itemId, id);
}

// ---------------------------------------------------------------- item on item
export function useItemOnItem(itemId, targetId) {
  if (itemId === 'cloth' && targetId === 'lens' && ci() === 8 && !flag('lensPolished'))
    return out({ lines: [narr('Small circles. The fog gives up in patches, then all at once — the lens is clear as spring water.'), wren('There you are. Now the lamp can see.')], set: { lensPolished: true }, record: 'Polished the tower lens', sound: 'success' });
  if (itemId === 'lens' && targetId === 'cloth')
    return out({ lines: [wren('Other way round: cloth on lens. Select the cloth first.')], fruitless: true });
  return out({ lines: [wren('Those two have nothing to say to each other.')], fruitless: true });
}

// ---------------------------------------------------------------- wrong combinations
const WRONG = {
  'shears@gate': 'Shears will not cut iron. The hinge wants oil, not an argument.',
  'shears@bellrope': 'Cutting the rope would mend nothing. It needs wrapping, not trimming.',
  'crank@gears': 'The crank winds the clock face. The gears only want their missing cog.',
  'oilcan@clockface': 'Oil on the face would fog the glass. The rusty hinge is the thirsty one.',
  'oilcan@gears': 'The gears are dry but whole — except one gap. Oil cannot fill a missing cog.',
  'fish@bench': 'Biscuit is the audience for this fish. Offer it to him directly.',
  'seed@fountain': 'The seed would drown happy, but it belongs in earth. The clay pot.',
  'seed@pond': 'Ponds are for fish. Seeds want the clay pot.',
  'candle@gears': 'Wax in the gears would stop the clock for another century. No.',
  'smallkey@cabinet': 'Too small, and too proud. The cabinet wants its own key — the one that has been swimming.',
  'cabinetkey@drawer': 'Too grand for a desk drawer. The cabinet is its home.',
  'lens@shelf': 'The lens belongs in the tower lamp, not on a shelf. It has a job.',
  'net@cat': 'Netting Biscuit would end our friendship and possibly me. Fish first.',
  'ribbon@ivy': 'Ribbon will not cut ivy. The shears are the argument here.',
  'crank@gate': 'The crank winds clocks. The gate wants oil.',
  'brooch@clockface': 'Pretty, but the clock does not wear jewelry. Mabel does.',
  'petal@pond': 'The petal has waited long enough to be placed, not floated. The shelf.',
  'wateringcan@cat': 'Biscuit has opinions about water, and all of them are no.',
};

export function wrongUse(itemId, id) {
  const line = WRONG[`${itemId}@${id}`];
  if (line) return out({ lines: [wren(line)], fruitless: true });
  return out({ lines: [wren('That does not belong there. Let me think about what this room is asking for.')], fruitless: true });
}

// The skeleton key (shop upgrade): opens the current step outright, once per case.
// On a "find the thing" step it also puts the thing in Wren's bag, so no case can strand.
const SKELETON_ITEMS = {
  haveOil: 'oilcan', haveShears: 'shears', haveCan: 'wateringcan', haveCan2: 'wateringcan',
  haveNet: 'net', haveNet2: 'net', haveFish: 'fish', haveSeed: 'seed', havePetal: 'petal',
  haveBrooch: 'brooch', haveCrank: 'crank', haveCog: 'cog', haveKey: 'smallkey',
  haveCandle: 'candle', haveRibbon: 'ribbon', haveLens: 'lens', haveCloth: 'cloth',
  haveCabinetKey: 'cabinetkey',
};

export function skeletonOpens(stepFlag) {
  const item = SKELETON_ITEMS[stepFlag];
  return out({
    lines: [narr('The skeleton key turns in a lock that was never quite there. The way opens.'), wren('Keeper’s privilege. I will make it up to the Archive later.')],
    give: item ? [item] : [],
    set: { [stepFlag]: true }, record: 'Opened the way with the skeleton key', sound: 'success',
  });
}
