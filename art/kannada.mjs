// The scenes for the Kannada stories, drawn with the characters in art.mjs.
// After a change, run: node tools/make-kannada-scenes.mjs
import { at, backgrounds, characters, el, flowers, ln, pa, re, sun, things } from './art.mjs';
const { uma, cat, monkey, cow, elephant, mouse } = characters;
const { tree, house, box, bush, mango } = things;
const { day, pond } = backgrounds;
const heart = (x, y, s) => at(x, y, s, pa('M0 18C-34 -8 -18 -30 0 -14C18 -30 34 -8 0 18z', '#e3342f'));
// Story 2: the giant mango hangs beside the tree, and the friends stand in a line to its left.
const orchard = day + sun(90, 75) + at(650, 372, 1.5, tree());
const bigMango = at(515, 234, 2.4, mango());
const slice = (x, y, turn) =>
  at(x, y, 1, `<g data-name="slice"><g transform="rotate(${turn})">${pa('M-30 -8Q0 -22 30 -8Q24 24 0 26Q-24 24 -30 -8z', '#ffab1a')}${pa('M-30 -8Q-24 24 0 26Q24 24 30 -8Q20 14 0 15Q-20 14 -30 -8z', '#f2662b')}</g></g>`);
// Story 3: the passengers stand between the sail and the hull. The water in front hides what is below it.
const vessel = (x, y, passengers = '') =>
  at(x, y, 1.6, `<g id="vessel">${ln('M40 -16V-92', '#6b4425', 5)}${pa('M45 -90L76 -30H45z', '#fff')}${pa('M35 -80L10 -30H35z', '#8fd3ea')}${passengers}<g id="hull">${pa('M-62 -14H62L42 18H-42z', '#d9482b')}${re(-62, -18, 124, 8, '#ffd23e', 3)}</g></g>`);
const water = `<g id="water">${pa('M260 352Q305 345 350 352T440 352T530 352T620 352T710 352T800 352V400H400Q275 392 260 352z', '#5bb8e0')}${el(430, 378, 50, 4, '#a9dcf0')}${el(660, 384, 60, 4, '#a9dcf0')}</g>`;
const bank = flowers([[40, 372, '#fff'], [90, 388, '#ff7bac'], [225, 390, '#fff']]);
const sailors = { mouse: (o) => at(-34, 8, 0.36, mouse(o)), cat: (o, x = 20) => at(x, 8, 0.42, cat(o)) };
export const scenes = {
  'day-01': [
    day + sun(110, 80) + at(330, 380, 1.15, uma({ l: 20, r: 60 })) + at(500, 380, 0.72, cat({ l: 40, r: 30 })) + flowers([[90, 365, '#fff'], [180, 378, '#ff7bac'], [690, 366, '#fff']]),
    day + sun(110, 80) + at(700, 340, 0.8, tree()) + at(300, 382, 1.1, uma({ l: 90, r: 90, m: 'scared' })) + at(520, 382, 0.7, cat({ l: 110, r: 110, k: 1 })),
    day + sun(90, 75) + at(600, 368, 0.95, monkey({ l: 60, r: 140 })) + at(520, 362, 1.5, tree()) + at(230, 384, 1.05, uma({ l: 20, r: 80 })),
    day + sun(90, 75) + at(655, 372, 0.95, cow({ l: 40, r: 120 })) + at(520, 362, 1.35, house) + at(230, 384, 1.05, uma({ l: 20, r: 80 })),
    day + at(690, 335, 0.9, tree()) + at(90, 350, 0.9, bush()) + at(500, 382, 1.25, box()) + at(230, 384, 1.05, uma({ l: 20, r: 60, m: '' })),
    day + sun(690, 80) + at(90, 350, 0.9, bush()) + at(500, 330, 0.85, cat({ l: 150, r: 150 })) + at(500, 382, 1.25, box()) + at(270, 384, 1.1, uma({ l: 140, r: 140 })) + `<g id="hearts">${heart(390, 120, 1)}${heart(345, 80, 0.7)}${heart(590, 90, 0.8)}</g>`,
  ],
  'day-02': [
    orchard + bigMango + at(250, 380, 1, uma({ l: 20, r: 140 })) + flowers([[60, 368, '#fff'], [120, 384, '#ff7bac'], [740, 386, '#fff']]),
    orchard + bigMango + at(390, 380, 1, uma({ l: -80, r: 98 })) + flowers([[60, 368, '#fff'], [120, 384, '#ff7bac'], [740, 386, '#fff']]),
    orchard + bigMango + at(270, 382, 0.9, monkey({ l: -70, r: 95 })) + at(390, 380, 1, uma({ l: -80, r: 98 })) + flowers([[60, 368, '#fff'], [740, 386, '#fff']]),
    orchard + bigMango + at(135, 384, 1.05, elephant({ l: -70, r: 95 })) + at(270, 382, 0.9, monkey({ l: -70, r: 95 })) + at(390, 380, 1, uma({ l: -80, r: 98 })),
    orchard + bigMango + at(135, 384, 1.05, elephant({ l: -70, r: 95 })) + at(270, 382, 0.9, monkey({ l: -70, r: 95 })) + at(390, 380, 1, uma({ l: -80, r: 98 })),
    day + sun(90, 75) + at(715, 340, 0.95, tree()) + at(160, 382, 0.95, monkey({ l: 20, r: 145 })) + at(355, 384, 1.1, uma({ l: 20, r: 150 })) + at(580, 384, 1.1, elephant({ l: 20, r: 145 })) + slice(220, 242, -20) + slice(410, 212, -20) + slice(652, 222, -20) + at(470, 318, 2.2, mango()) + flowers([[60, 372, '#fff'], [265, 390, '#ff7bac'], [750, 384, '#fff']]),
  ],
  'day-03': [
    pond + sun(90, 75) + vessel(310, 358) + at(130, 380, 0.58, mouse({ l: 60, r: 120 })) + bank,
    pond + sun(90, 75) + vessel(550, 340, sailors.mouse({ l: 40, r: 120 })) + water + at(150, 380, 0.67, cat({ l: 20, r: 60 })) + bank,
    pond + sun(90, 75) + vessel(450, 340, sailors.cat({ l: 40, r: 120 }) + sailors.mouse({ l: 40, r: 120 })) + water + bank,
    pond + sun(90, 75) + vessel(580, 340, sailors.cat({ l: 30, r: 30 }) + sailors.mouse({ l: 30, r: 30 })) + water + at(150, 384, 1.02, elephant({ l: 20, r: 130 })) + bank,
    pond + sun(90, 75) + vessel(560, 340, at(0, 8, 0.64, elephant({ l: 60, r: 60 })) + sailors.cat({ l: 60, r: 60 }, 36) + sailors.mouse({ l: 60, r: 60 })) + water + bank,
    pond + sun(90, 75) + at(630, 414, 1.02, elephant({ l: 120, r: 120, up: 1 })) + at(375, 376, 0.58, mouse({ l: 140, r: 140 })) + at(485, 388, 0.67, cat({ l: 140, r: 140 })) + water + bank,
  ],
};
