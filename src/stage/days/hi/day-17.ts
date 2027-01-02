// मेरी नौका कौन ले गया?: the animation notes in stories/hi/day-17.json, turned into movement.
import { at, characters, things } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import { fromMiddle, glide, heartsRise, poses, shake, speak } from '../../effects';
import type { Place, Scene } from '../../scene';
import { splash } from '../../splash';

const { uma, mouse, crow } = characters;
const TEAR = ':scope > path[fill="#5bb8e8"]';
const PLANTS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `plant-${i}`);
const bob = (s: Scene, who: string[], ms: number, delay = 0) => {
  const places: Place[] = Array.from({ length: Math.round(ms / 450) }, (_, i) => ({
    y: i % 2 ? 0 : -7,
    turn: i % 2 ? 3 : -3,
  }));
  who.forEach((w) => s.move(w, [...places, {}], ms, { delay }));
};

export const day17: Choreography = [
  {
    setup: (s) => {
      // She holds the toy up.
      s.set('boat-1', { x: -165, y: -105, size: 0.45 });
      s.draw('uma-1', uma({ l: 20, r: 110 }));
    },
    beats: [
      (s) => {
        s.hop('uma-1', 2, 20, 420);
        s.move(
          'boat-1',
          [
            { x: -165, y: -125, size: 0.45 },
            { x: -165, y: -105, size: 0.45 },
            { x: -165, y: -125, size: 0.45 },
            { x: -165, y: -105, size: 0.45 },
          ],
          840,
        );
        speak(s, 'uma-1', uma, { l: 20, r: 110 }, 1000);
        return 1500;
      },
      (s) => {
        s.move(
          'boat-1',
          [
            { x: -20, y: -60, size: 1.5 },
            { x: -20, y: -60, size: 1.5, turn: 5 },
            { x: -20, y: -60, size: 1.5, turn: -5 },
            {},
          ],
          2300,
        );
        splash(s, 'plop', 530, 372, 2150, 2);
        s.later(800, () => s.draw('uma-1', uma({ l: 120, r: 85 })));
        return 2500;
      },
      (s) => {
        s.move(
          'boat-1',
          [{ x: 70, turn: 5 }, { x: 70, turn: -3 }, { x: -60, turn: -5 }, { x: -60, turn: 3 }, {}],
          2400,
        );
        poses(s, 'uma-1', uma, [
          [0, { l: 20, r: 95 }],
          [600, { l: 20, r: 60 }],
          [1200, { l: 20, r: 95 }],
          [1800, { l: 120, r: 120 }],
        ]);
        return 2600;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide(TEAR);
      fromMiddle(s, 'thought-bubble-1');
      s.hide('thought-bubble-1');
      s.add('toy', at(560, 372, 1.1, `<g id="lost">${things.boat}</g>`));
      s.draw('uma-1', uma());
    },
    beats: [
      (s) => {
        s.set('lost', { o: 1 });
        s.move('lost', [{ size: 1.06, o: 1 }, { o: 0 }], 1400);
        s.later(900, () => s.draw('uma-1', uma({ l: 60, r: 60, m: 'scared' })));
        return 1700;
      },
      (s) => {
        s.move('uma-1', [{ x: -70, turn: -6 }, { x: -70, turn: -6 }, { x: 90, turn: 6 }, { x: 90, turn: 6 }, {}], 2200);
        speak(s, 'uma-1', uma, { l: 70, r: 70, m: 'scared' }, 2100);
        s.pop('thought-bubble-1', 1600);
        return 2700;
      },
      (s) => {
        s.draw('uma-1', uma({ l: 15, r: 15, m: 'sad' }));
        s.move('uma-1', [{ sy: 0.9 }], 900);
        s.set(TEAR, { y: 20, o: 0 });
        s.move(
          TEAR,
          [
            { y: 24, o: 1 },
            { y: 50, o: 1 },
            { y: 170, o: 0 },
          ],
          1500,
          { delay: 700, easing: 'ease-in' },
        );
        return 2400;
      },
    ],
  },
  {
    setup: (s) => s.set('crow-1', { x: 560, y: -260 }),
    beats: [
      (s) => {
        s.draw('crow-1', crow(1));
        glide(s, 'crow-1', [{ x: 560, y: -260 }, { x: 250, y: -130 }, { x: 60, y: -60 }, {}], 1700);
        s.later(1750, () => s.draw('crow-1', crow()));
        // He talks, and she cheers up little by little.
        s.move('crow-1', [{ turn: 8 }, {}, { turn: 8 }, {}, { turn: -6 }, {}], 2100, { delay: 1800 });
        s.later(2300, () => s.draw('uma-1', uma({ l: 20, r: 20, m: '' })));
        s.later(3400, () => s.draw('uma-1', uma({ l: 20, r: 95 })));
        s.later(3400, () => s.hop('uma-1', 2, 22, 380));
        s.later(4000, () => s.draw('crow-1', crow(1)));
        glide(s, 'crow-1', [{}, { x: 120, y: -90 }, { x: 420, y: -210 }], 1400, 4000);
        return 5300;
      },
    ],
  },
  {
    setup: (s) => s.set('crow-1', { x: -560 }),
    beats: [
      (s) => {
        glide(s, 'crow-1', [{ x: -460 }, { x: -200, y: 20 }, { x: 60, y: -10 }, { x: 290, y: 10 }], 3100);
        PLANTS.forEach((p, i) => s.move(p, [{ size: 1.3, y: -8 }, {}], 480, { delay: 350 + i * 300 }));
        return 3300;
      },
      (s) => {
        const colours = ['#ff5a8a', '#ffd23e', '#5b8def', '#e3342f', '#ff9a1f'];
        s.add(
          'many',
          Array.from({ length: 60 }, (_, i) =>
            at(10 + ((i * 67) % 790), 300 + ((i * 23) % 48), 0.45, `<g>${things.flower(colours[i % 5])}</g>`),
          ).join(''),
          'plant-1',
        );
        s.findAll('[id="many"] > g > g').forEach((f, i) => {
          s.set(f, { size: 0, o: 0 });
          s.move(f, [{ size: 1.3, o: 1 }, { o: 1 }], 400, { delay: i * 32 });
        });
        glide(s, 'crow-1', [{ x: 290, y: 10 }, { x: 60, y: -20 }, { x: -180, y: 20 }, {}], 2600);
        return 2800;
      },
      (s) => {
        s.move('crow-1', [{ turn: 14 }, { turn: -14 }, { turn: 14 }, { turn: -14 }, {}], 1300);
        return 1600;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('crow-1', { x: -500, y: -60 });
      s.hide('mouse-1');
      s.draw('uma-1', uma({ l: 20, r: 20, m: '' }));
    },
    beats: [
      (s) => {
        glide(s, 'crow-1', [{ x: -420, y: -60 }, { x: -200, y: 20 }, {}], 1900);
        bob(s, ['boat-1'], 1900);
        return 2000;
      },
      (s) => {
        glide(s, 'crow-1', [{}, { x: 60, y: -20 }, { x: 150, y: 20 }, { x: 80, y: 0 }], 1900);
        s.later(600, () => s.draw('uma-1', uma({ l: 130, r: 120 })));
        s.later(600, () => s.hop('uma-1', 3, 26, 380));
        bob(s, ['boat-1'], 1900);
        return 2100;
      },
      (s) => {
        s.set('mouse-1', { y: 50, size: 0.6, o: 0 });
        s.move('mouse-1', [{ y: -18, size: 1.05, o: 1 }, { o: 1 }], 650);
        poses(
          s,
          'mouse-1',
          mouse,
          Array.from({ length: 8 }, (_, i) => [500 + i * 210, { l: i % 2 ? 110 : 155, r: 60 }]),
        );
        bob(s, ['boat-1', 'mouse-1'], 1500, 750);
        return 2500;
      },
    ],
  },
  {
    setup: (s) => {
      s.draw('mouse-1', mouse({ l: 20, r: 20, m: 'sad' }));
      s.draw('uma-1', uma({ l: 20, r: 20, m: '' }));
    },
    beats: [
      (s) => {
        speak(s, 'mouse-1', mouse, { l: 20, r: 20, m: 'sad' }, 1300);
        s.move('mouse-1', [{ turn: -12 }, { turn: -12 }, {}], 1400);
        speak(s, 'mouse-1', mouse, { l: 30, r: 110, m: '' }, 1200, 1500);
        bob(s, ['boat-1'], 2700);
        return 3000;
      },
      (s) => {
        speak(s, 'uma-1', uma, { l: 20, r: 90 }, 1100);
        // They push the boat out, and it comes back.
        s.walk('uma-1', 45, 600, 1100);
        s.later(1700, () => s.draw('mouse-1', mouse({ l: 120, r: 120 })));
        s.move('boat-1', [{ x: 90, turn: 6 }, { x: 120, turn: -3 }, { x: 40, turn: 4 }, { x: 20 }], 2400, {
          delay: 1700,
        });
        s.later(1900, () => s.hop('mouse-1', 4, 24, 420));
        s.later(2000, () => s.draw('uma-1', uma({ l: 130, r: 130 })));
        s.later(2000, () => s.draw('crow-1', crow(1)));
        shake(s, 'crow-1', 1500, 4, 2000);
        heartsRise(s, 'hearts', 380, 130, 4, 1900);
        return 4300;
      },
    ],
  },
];
