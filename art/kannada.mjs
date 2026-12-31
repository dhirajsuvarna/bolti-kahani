// The scenes for the Kannada stories, drawn with the characters in art.mjs.
// After a change, run: node tools/make-kannada-scenes.mjs
import { at, backgrounds, characters, flowers, pa, sun, things } from './art.mjs';
const { uma, cat, monkey, cow } = characters;
const { tree, house, box, bush } = things;
const { day } = backgrounds;
const heart = (x, y, s) => at(x, y, s, pa('M0 18C-34 -8 -18 -30 0 -14C18 -30 34 -8 0 18z', '#e3342f'));
export const scenes = {
  'day-01': [
    day + sun(110, 80) + at(330, 380, 1.15, uma({ l: 20, r: 60 })) + at(500, 380, 0.72, cat({ l: 40, r: 30 })) + flowers([[90, 365, '#fff'], [180, 378, '#ff7bac'], [690, 366, '#fff']]),
    day + sun(110, 80) + at(700, 340, 0.8, tree()) + at(300, 382, 1.1, uma({ l: 90, r: 90, m: 'scared' })) + at(520, 382, 0.7, cat({ l: 110, r: 110, k: 1 })),
    day + sun(90, 75) + at(600, 368, 0.95, monkey({ l: 60, r: 140 })) + at(520, 362, 1.5, tree()) + at(230, 384, 1.05, uma({ l: 20, r: 80 })),
    day + sun(90, 75) + at(655, 372, 0.95, cow({ l: 40, r: 120 })) + at(520, 362, 1.35, house) + at(230, 384, 1.05, uma({ l: 20, r: 80 })),
    day + at(690, 335, 0.9, tree()) + at(90, 350, 0.9, bush()) + at(500, 382, 1.25, box()) + at(230, 384, 1.05, uma({ l: 20, r: 60, m: '' })),
    day + sun(690, 80) + at(90, 350, 0.9, bush()) + at(500, 330, 0.85, cat({ l: 150, r: 150 })) + at(500, 382, 1.25, box()) + at(270, 384, 1.1, uma({ l: 140, r: 140 })) + `<g id="hearts">${heart(390, 120, 1)}${heart(345, 80, 0.7)}${heart(590, 90, 0.8)}</g>`,
  ],
};
