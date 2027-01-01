// The scenes for the Kannada stories, drawn with the characters in art.mjs.
// After a change, run: node tools/make-kannada-scenes.mjs
import { at, backgrounds, characters, el, flowers, ln, pa, re, sun, things } from './art.mjs';
const { uma, cat, monkey, cow, elephant, mouse } = characters;
const { tree, house, box, bush, mango, kite } = things;
const { day, pond } = backgrounds;
const heart = (x, y, s) => at(x, y, s, pa('M0 18C-34 -8 -18 -30 0 -14C18 -30 34 -8 0 18z', '#e3342f'));
// Story 5: the giant mango hangs beside the tree, and the friends stand in a line to its left.
const orchard = day + sun(90, 75) + at(650, 372, 1.5, tree());
const bigMango = at(515, 234, 2.4, mango());
const slice = (x, y, turn) =>
  at(x, y, 1, `<g data-name="slice"><g transform="rotate(${turn})">${pa('M-30 -8Q0 -22 30 -8Q24 24 0 26Q-24 24 -30 -8z', '#ffab1a')}${pa('M-30 -8Q-24 24 0 26Q24 24 30 -8Q20 14 0 15Q-20 14 -30 -8z', '#f2662b')}</g></g>`);
// Story 6: the passengers stand between the sail and the hull. The water in front hides what is below it.
const vessel = (x, y, passengers = '') =>
  at(x, y, 1.6, `<g id="vessel">${ln('M40 -16V-92', '#6b4425', 5)}${pa('M45 -90L76 -30H45z', '#fff')}${pa('M35 -80L10 -30H35z', '#8fd3ea')}${passengers}<g id="hull">${pa('M-62 -14H62L42 18H-42z', '#d9482b')}${re(-62, -18, 124, 8, '#ffd23e', 3)}</g></g>`);
const water = `<g id="water">${pa('M260 352Q305 345 350 352T440 352T530 352T620 352T710 352T800 352V400H400Q275 392 260 352z', '#5bb8e0')}${el(430, 378, 50, 4, '#a9dcf0')}${el(660, 384, 60, 4, '#a9dcf0')}</g>`;
const bank = flowers([[40, 372, '#fff'], [90, 388, '#ff7bac'], [225, 390, '#fff']]);
const sailors = { mouse: (o) => at(-34, 8, 0.36, mouse(o)), cat: (o, x = 20) => at(x, 8, 0.42, cat(o)) };
// Stories 1 to 3: Uma, Raja the monkey and Gaja the elephant.
const monkeyTail = (x, y) => at(x, y, 1.3, `<g id="tail">${ln('M0 0Q44 16 54 -30Q56 -66 34 -60Q22 -54 30 -42', '#8a5630', 10)}</g>`);
const elephantTail = (x, y) => at(x, y, 1.3, `<g id="tail">${ln('M0 0Q34 -6 42 34', '#8fa3b8', 9)}${pa('M34 30Q28 54 40 62Q56 54 50 28z', '#5d7186')}</g>`);
/** A kite that flies from someone's hand, which is at x, y. */
const flying = (x, y, size = 0.75) => at(x, y, 1, `<g id="flying">${ln('M0 0Q40 -30 84 -92', '#fff', 3)}${at(96, -130, size, kite())}</g>`);
const pot = (x, y, size, full = true) =>
  at(x, y, size, `<g id="pot">${pa('M-50 -62Q-70 0 -28 0H28Q70 0 50 -62z', '#d9962b')}${pa('M-40 -50Q-50 -14 -24 -8', '#f3c766')}${el(0, -64, 50, 12, '#7a4a12')}<g id="payasa"${full ? '' : ' style="opacity:0"'}>${el(0, -63, 43, 9, '#fff3d6')}${el(-16, -65, 5, 3, '#c9772b')}${el(12, -62, 5, 3, '#c9772b')}${el(26, -66, 4, 2.5, '#8ccb73')}</g>${ln('M-50 -62Q0 -42 50 -62', '#f0bb4a', 8)}</g>`);
const lid = (x, y, size) => at(x, y, size, `<g id="lid">${pa('M-54 0Q-46 -30 0 -32Q46 -30 54 0Q0 12 -54 0z', '#f0bb4a')}${el(0, -36, 9, 8, '#d9962b')}</g>`);
const steam = (x, y, size) => at(x, y, size, `<g id="steam">${ln('M-24 0q-12 -18 0 -34t0 -34M4 -6q-12 -18 0 -34t0 -34M30 0q-12 -18 0 -34t0 -34', '#fff', 7, 'opacity=".85"')}</g>`);
const plate = (id, x) => at(x, 388, 1, `<g id="${id}">${el(0, 0, 46, 10, '#2f7a35')}${el(0, -2, 40, 7, '#57b04a')}</g>`);
const picnic = day + sun(90, 75) + at(715, 322, 0.85, house);
// Story 3: the kite is caught in this tree.
const kiteTree = day + sun(90, 75) + at(600, 366, 1.45, tree());
const caught = at(670, 105, 0.85, kite());
const branch = `<g id="branch">${ln('M596 290Q550 268 470 262', '#7a4a2a', 15)}</g>`;
const meadow = flowers([[60, 370, '#fff'], [130, 388, '#ff7bac'], [740, 386, '#fff']]);
export const icons = { payasa: steam(100, 88, 0.9) + pot(100, 185, 1.4) };
export const scenes = {
  'day-01': [
    day + sun(110, 80) + at(570, 362, 1.45, tree()) + at(270, 384, 1.1, uma({ l: 20, r: 145 })) + meadow,
    day + sun(110, 80) + monkeyTail(588, 330) + at(570, 362, 1.45, tree()) + at(270, 384, 1.1, uma({ l: 20, r: 95 })) + meadow,
    day + sun(110, 80) + monkeyTail(588, 330) + at(665, 372, 0.95, monkey({ l: 60, r: 140 })) + at(570, 362, 1.45, tree()) + at(330, 384, 1.1, uma({ l: 100, r: 100 })) + meadow,
    day + sun(690, 75) + at(110, 335, 0.9, tree()) + elephantTail(665, 300) + at(560, 378, 1.1, elephant({ l: 120, r: 120 })) + at(560, 384, 1.5, bush()) + at(290, 384, 1.1, uma({ l: 100, r: 100 })),
    day + sun(90, 75) + at(95, 384, 0.85, monkey({ l: 20, r: 60 })) + `<g id="long-tail">${ln('M660 340Q590 290 530 335T395 262', '#8a5630', 10)}</g>` + at(690, 384, 1.5, bush()) + at(330, 384, 1.1, uma({ l: 98, r: 85, m: '' })),
    day + sun(90, 75) + at(160, 384, 0.95, monkey({ l: 120, r: 120 })) + at(650, 384, 1.05, elephant({ l: 120, r: 120 })) + at(385, 384, 1.1, uma({ l: 110, r: 150 })) + `<g id="string">${ln('M435 217Q470 262 440 300T476 372Q490 392 520 384', '#fff', 4)}</g>` + flying(435, 217),
  ],
  'day-02': [
    picnic + at(300, 384, 1.1, uma({ l: 120, r: 20 })) + pot(470, 384, 1.3) + steam(470, 285, 1.3) + lid(190, 232, 1.3),
    picnic + at(220, 384, 1.1, uma({ l: 20, r: 120 })) + pot(390, 384, 1.3) + steam(390, 285, 1.3) + at(580, 384, 0.95, monkey({ l: 140, r: 30 })),
    picnic + at(100, 384, 0.95, monkey({ l: 20, r: 60 })) + at(260, 384, 1.1, uma({ l: 20, r: 120 })) + pot(420, 384, 1.3) + steam(420, 285, 1.3) + at(620, 384, 1.1, elephant({ l: 140, r: 30 })),
    picnic + at(110, 380, 0.95, monkey({ l: 110, r: 110 })) + at(275, 380, 1.1, uma({ l: 110, r: 110 })) + pot(435, 380, 1.3) + steam(435, 281, 1.3) + at(620, 380, 1.1, elephant({ l: 110, r: 110 })) + plate('plate-1', 110) + plate('plate-2', 275) + plate('plate-3', 620),
    picnic + at(110, 384, 0.95, monkey({ l: 60, r: 60, m: 'scared' })) + at(275, 384, 1.1, uma({ l: 60, r: 60, m: 'scared' })) + at(580, 384, 1.1, elephant({ l: 30, r: 30, m: 'shut', up: 'pot' })) + pot(443, 384, 1.3),
    picnic + at(110, 384, 0.95, monkey({ l: 120, r: 120 })) + at(275, 384, 1.1, uma({ l: 120, r: 120 })) + pot(430, 384, 1.3, false) + at(620, 384, 1.1, `<g id="gaja">${elephant({ l: 30, r: 60, m: '' })}${el(-22, -68, 13, 9, '#fff3d6')}${el(-3, -92, 7, 6, '#fff3d6')}${el(18, -128, 7, 5, '#fff3d6')}</g>`),
  ],
  'day-03': [
    day + sun(90, 75) + at(700, 330, 0.75, tree()) + at(290, 384, 1.1, uma({ l: 30, r: 150, k: 1 })) + flying(341, 216, 0.9) + meadow,
    kiteTree + caught + at(240, 384, 1.1, uma({ l: 110, r: 130, m: 'scared' })) + meadow,
    kiteTree + caught + at(180, 384, 1.1, uma({ l: 20, r: 95 })) + at(400, 384, 0.95, monkey({ l: 20, r: 145 })) + meadow,
    kiteTree + caught + branch + at(510, 266, 0.72, monkey({ l: 120, r: 120, m: 'scared' })) + at(200, 384, 1.1, uma({ l: 130, r: 130, m: 'scared' })) + meadow,
    kiteTree + at(300, 384, 0.9, monkey({ l: 20, r: 120 })) + at(130, 384, 1.1, uma({ l: 20, r: 130 })) + at(575, 384, 1.15, elephant({ l: 30, r: 30, up: 'high' })) + caught,
    day + sun(90, 75) + at(740, 325, 0.8, tree()) + at(150, 384, 0.95, monkey({ l: 120, r: 120 })) + at(630, 384, 1.1, elephant({ l: 120, r: 120, up: 1 })) + at(350, 384, 1.1, uma({ l: 110, r: 150 })) + flying(401, 216) + at(350, 285, 0.8, `<g id="held" style="opacity:0">${kite()}</g>`) + `<g id="hearts">${heart(290, 110, 0.8)}${heart(330, 70, 0.6)}</g>` + meadow,
  ],
  'day-04': [
    day + sun(110, 80) + at(330, 380, 1.15, uma({ l: 20, r: 60 })) + at(500, 380, 0.72, cat({ l: 40, r: 30 })) + flowers([[90, 365, '#fff'], [180, 378, '#ff7bac'], [690, 366, '#fff']]),
    day + sun(110, 80) + at(700, 340, 0.8, tree()) + at(300, 382, 1.1, uma({ l: 90, r: 90, m: 'scared' })) + at(520, 382, 0.7, cat({ l: 110, r: 110, k: 1 })),
    day + sun(90, 75) + at(600, 368, 0.95, monkey({ l: 60, r: 140 })) + at(520, 362, 1.5, tree()) + at(230, 384, 1.05, uma({ l: 20, r: 80 })),
    day + sun(90, 75) + at(655, 372, 0.95, cow({ l: 40, r: 120 })) + at(520, 362, 1.35, house) + at(230, 384, 1.05, uma({ l: 20, r: 80 })),
    day + at(690, 335, 0.9, tree()) + at(90, 350, 0.9, bush()) + at(500, 382, 1.25, box()) + at(230, 384, 1.05, uma({ l: 20, r: 60, m: '' })),
    day + sun(690, 80) + at(90, 350, 0.9, bush()) + at(500, 330, 0.85, cat({ l: 150, r: 150 })) + at(500, 382, 1.25, box()) + at(270, 384, 1.1, uma({ l: 140, r: 140 })) + `<g id="hearts">${heart(390, 120, 1)}${heart(345, 80, 0.7)}${heart(590, 90, 0.8)}</g>`,
  ],
  'day-05': [
    orchard + bigMango + at(250, 380, 1, uma({ l: 20, r: 140 })) + flowers([[60, 368, '#fff'], [120, 384, '#ff7bac'], [740, 386, '#fff']]),
    orchard + bigMango + at(390, 380, 1, uma({ l: -80, r: 98 })) + flowers([[60, 368, '#fff'], [120, 384, '#ff7bac'], [740, 386, '#fff']]),
    orchard + bigMango + at(270, 382, 0.9, monkey({ l: -70, r: 95 })) + at(390, 380, 1, uma({ l: -80, r: 98 })) + flowers([[60, 368, '#fff'], [740, 386, '#fff']]),
    orchard + bigMango + at(135, 384, 1.05, elephant({ l: -70, r: 95 })) + at(270, 382, 0.9, monkey({ l: -70, r: 95 })) + at(390, 380, 1, uma({ l: -80, r: 98 })),
    orchard + bigMango + at(135, 384, 1.05, elephant({ l: -70, r: 95 })) + at(270, 382, 0.9, monkey({ l: -70, r: 95 })) + at(390, 380, 1, uma({ l: -80, r: 98 })),
    day + sun(90, 75) + at(715, 340, 0.95, tree()) + at(160, 382, 0.95, monkey({ l: 20, r: 145 })) + at(355, 384, 1.1, uma({ l: 20, r: 150 })) + at(580, 384, 1.1, elephant({ l: 20, r: 145 })) + slice(220, 242, -20) + slice(410, 212, -20) + slice(652, 222, -20) + at(470, 318, 2.2, mango()) + flowers([[60, 372, '#fff'], [265, 390, '#ff7bac'], [750, 384, '#fff']]),
  ],
  'day-06': [
    pond + sun(90, 75) + vessel(310, 358) + at(130, 380, 0.58, mouse({ l: 60, r: 120 })) + bank,
    pond + sun(90, 75) + vessel(550, 340, sailors.mouse({ l: 40, r: 120 })) + water + at(150, 380, 0.67, cat({ l: 20, r: 60 })) + bank,
    pond + sun(90, 75) + vessel(450, 340, sailors.cat({ l: 40, r: 120 }) + sailors.mouse({ l: 40, r: 120 })) + water + bank,
    pond + sun(90, 75) + vessel(580, 340, sailors.cat({ l: 30, r: 30 }) + sailors.mouse({ l: 30, r: 30 })) + water + at(150, 384, 1.02, elephant({ l: 20, r: 130 })) + bank,
    pond + sun(90, 75) + vessel(560, 340, at(0, 8, 0.64, elephant({ l: 60, r: 60 })) + sailors.cat({ l: 60, r: 60 }, 36) + sailors.mouse({ l: 60, r: 60 })) + water + bank,
    pond + sun(90, 75) + at(630, 414, 1.02, elephant({ l: 120, r: 120, up: 1 })) + at(375, 376, 0.58, mouse({ l: 140, r: 140 })) + at(485, 388, 0.67, cat({ l: 140, r: 140 })) + water + bank,
  ],
};
