// Mabel, first keeper of the Lantern Archive. She remembers what Wren has done —
// the brooch, the bell, the clock — and her lines change with the campaign.

import { G, flag } from './state.js';

const mabel = (text) => ({ who: 'mabel', text });
const wren = (text) => ({ who: 'wren', text });
const narr = (text) => ({ who: 'narr', text });

function broochReturnedEver() {
  return !!G.stars[4] || flag('broochReturned');
}
function clockWoundEver() {
  return !!G.stars[5] || flag('clockWound');
}
function bellRungEver() {
  return !!G.stars[7] || flag('bellRung');
}

// Returns { lines, choices } — choices are { label, lines, set?, give? }.
export function mabelDialogue() {
  const ci = G.caseIndex;
  const lines = [];
  if (!G.mabelMet) {
    lines.push(mabel('Oh. A living keeper. It has been — let me count — a hundred years of Tuesdays.'));
    lines.push(wren('I’m Wren. Junior keeper, first week. You’re… Mabel? From the portraits?'));
    lines.push(mabel('Mabel, first keeper, still on shift. Death was not in my contract, dear.'));
  } else if (ci === 4 && !flag('broochReturned')) {
    lines.push(mabel('Wren. Have you seen a silver moth? Pearl wings. I reach for it every morning, out of habit, and every morning it is not there.'));
  } else if (broochReturnedEver()) {
    lines.push(mabel('Wren. My moth sits where it belongs again, thanks to you. The Archive feels… tended.'));
  } else {
    lines.push(mabel('Wren. Mind the third step by the clock — it has opinions.'));
  }

  const choices = [];

  if (ci === 4 && !flag('broochReturned')) {
    choices.push({
      label: '“Tell me about the brooch.”',
      lines: [
        mabel('Silver, shaped like a moth. I lost it the night the clock stopped — I was running, and moths are poor at staying.'),
        mabel('Try where keepers wipe their boots. Things fall there, and rugs keep secrets.'),
      ],
      set: { metMabelCase: true }, record: 'Mabel described her lost brooch',
    });
  }

  choices.push({
    label: '“What happened to the Keeper?”',
    lines: clockWoundEver()
      ? [mabel('Eleanor kept this light forty years, then left a note and a hundred small kindnesses. She trusted the Archive to ask for help when it needed it. It asked. You came.')]
      : [mabel('Eleanor. She kept the light, then one midnight the clock stopped and she… stepped aside. Keepers do that, when the Archive needs new hands. Yours will do, dear.')],
  });

  choices.push({
    label: '“What is this place, really?”',
    lines: [
      mabel('Every bottle is a night someone kept safe — a lighthouse lit, a lamp left on, a promise kept in the dark.'),
      mabel('When a bottle goes dark, a case opens. Twelve dark cases, Wren. Light them, and the Archive remembers its keeper.'),
    ],
  });

  if (bellRungEver()) {
    choices.push({
      label: '“You hum when the bell rings.”',
      lines: [mabel('It is the tune the hours used to walk in by. I hum so the new keeper knows the way. You are learning it, dear. I can hear it in your step.')],
    });
  }

  if (ci === 5 && flag('triedCrank') && !flag('haveCog')) {
    choices.push({
      label: '“The clock is missing a cog.”',
      lines: [mabel('We kept spares behind the ladder books in the Archive. Eleanor said a clock should always have a second chance within reach.')],
    });
  }

  choices.push({
    label: '“I should get back to work.”',
    lines: [mabel('Mind the third step. And Wren — thank you for asking, instead of just clicking past an old ghost.')],
    close: true,
  });

  return { lines, choices };
}

// Talking alone does not advance Case 5: Wren must actually ask about the brooch,
// so Mabel's memory gates the case instead of decorating it.
export function mabelFirstTalkSet() {
  return {};
}

export const LORE_PAGES = [
  { id: 'lore1', title: 'The First Night', text: '1893. Mabel lit the first bottle with a match and a promise: no night kept safe would ever be forgotten. The Archive has kept her promise for a hundred years.' },
  { id: 'lore2', title: 'On Bottled Light', text: 'A bottle goes dark when its night is doubted. It lights again when someone reads its label aloud, or does the small true thing it was waiting for.' },
  { id: 'lore3', title: 'Biscuit, Senior Staff', text: 'Biscuit is the fourth cat to hold the post of Senior Staff. The post involves sleeping on important objects. He is excellent at it.' },
  { id: 'lore4', title: 'The Stopped Midnight', text: 'The clock stopped the night Eleanor stepped aside. Mabel says midnight is not an ending; it is a door that only opens for new hands.' },
  { id: 'lore5', title: 'Keeper Eleanor', text: 'Eleanor kept the light forty years and left twelve dark cases like a trail of breadcrumbs. “A keeper is not found,” she wrote. “A keeper is asked.”' },
  { id: 'lore6', title: 'The Order of Service', text: 'Petal, bell, and clock: gratitude first, then the call, then time itself. Eleanor’s order for lighting what she could not.' },
];
