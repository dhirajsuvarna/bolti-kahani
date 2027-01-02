// हिरन गिर गया: the animation notes in stories/hi/day-04.json, turned into movement.
import { at, characters, el, things } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import { fromMiddle, heartsRise, notesRise } from '../../effects';

const { uma, deer } = characters;
const TEAR = ':scope > path[fill="#5bb8e8"]';
const SUN = ':scope > ellipse[fill="#ff7a3d"]';
const STARS = ['star-1', 'star-2', 'star-3'];
const NOTES = ['note-1', 'note-2'];

export const day04: Choreography = [
  {
    setup: (s) => {
      s.set('uma-1', { x: -900 });
      s.draw('uma-1', uma());
      // He crouches behind a bush until she has come.
      s.add('hiding', at(690, 406, 1.9, things.bush('#3b8a3b')));
      s.draw('deer-1', deer({ m: '' }));
      s.set('deer-1', { x: 160, y: 75, size: 0.8 });
    },
    beats: [
      (s) => {
        s.set('uma-1', { x: -440 });
        s.walk('uma-1', 0, 1800);
        return 1900;
      },
      (s) => {
        s.move(
          'deer-1',
          [
            { x: 160, y: 20, size: 0.8 },
            { x: 160, y: 20, size: 0.8 },
            { x: 160, y: 60, size: 0.8 },
            { x: 150, y: -30, size: 0.85, turn: -6 },
          ],
          1700,
        );
        s.later(1500, () => s.draw('deer-1', deer()));
        s.later(900, () => s.draw('uma-1', uma({ l: 20, r: 95 })));
        return 2100;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide('deer-1', ...STARS);
      fromMiddle(s, ...STARS);
      // The picture shows him lying down. This deer stands at the same spot, and falls there.
      s.add('runner', at(450, 380, 1, `<g id="running">${deer({ l: 120, r: 120, m: '', k: 1 })}</g>`));
      s.set('running', { x: -1000 });
      s.draw('uma-1', uma({ l: 30, r: 60 }));
    },
    beats: [
      (s) => {
        s.set('running', { x: -640 });
        s.move(
          'running',
          [
            [-540, -45],
            [-440, 0],
            [-340, -45],
            [-240, 0],
            [-170, -30],
            [-120, 0],
          ].map(([x, y]) => ({ x, y })),
          1400,
          { easing: 'linear' },
        );
        s.later(700, () => s.draw('uma-1', uma({ l: 20, r: 95 })));
        return 1400;
      },
      (s) => {
        s.draw('running', deer({ l: 130, r: 130, m: 'scared', k: 1 }));
        s.move(
          'running',
          [
            { x: -70, y: -70, turn: 25 },
            { x: 0, y: -35, turn: 88 },
            { x: 10, y: -45, turn: 78 },
            { x: 0, y: -35, turn: 82 },
          ],
          1100,
        );
        s.later(500, () => s.draw('uma-1', uma({ l: 60, r: 120, m: 'scared' })));
        STARS.forEach((star, i) => {
          s.set(star, { o: 0 });
          s.move(
            star,
            [0, 1, 2, 3, 4, 5, 6].map((k) => {
              const a = ((k + i * 2) * Math.PI) / 3;
              return { x: 26 * Math.cos(a), y: 14 * Math.sin(a), turn: k * 40, o: 1 };
            }),
            1700,
            { delay: 800, easing: 'linear' },
          );
        });
        return 2600;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide(TEAR);
      s.draw('deer-1', deer({ l: 25, r: 25, m: '' }));
      s.draw('uma-1', uma({ l: 20, r: 20, m: '' }));
      s.set('uma-1', { x: -130 });
    },
    beats: [
      (s) => {
        s.draw('deer-1', deer({ l: 10, r: 10, m: 'sad' }));
        s.move('deer-1', [{ sy: 0.94 }], 900);
        s.set(TEAR, { y: 10, o: 0 });
        s.move(
          TEAR,
          [
            { y: 14, o: 1 },
            { y: 34, o: 1 },
            { y: 140, o: 0 },
          ],
          1500,
          { delay: 600, easing: 'ease-in' },
        );
        return 2200;
      },
      (s) => {
        s.walk('uma-1', 0, 900);
        // She strokes his arm.
        [0, 1, 2, 3, 4].forEach((i) =>
          s.later(900 + i * 220, () => s.draw('uma-1', uma({ l: 20, r: i % 2 ? 66 : 84 }))),
        );
        s.later(1500, () => s.draw('deer-1', deer({ l: 15, r: 15, m: '' })));
        s.move('deer-1', [{}], 500, { delay: 1500 });
        heartsRise(s, 'hearts', 415, 190, 2, 1500);
        return 2900;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('uma-1', { x: -900 });
      s.set('sweet-1', { x: -900 });
      s.draw('deer-1', deer({ l: 20, r: 20, m: '' }));
    },
    beats: [
      (s) => {
        for (const w of ['uma-1', 'sweet-1']) {
          s.set(w, { x: -470 });
          s.walk(w, 0, 1700);
        }
        s.later(1500, () => s.draw('deer-1', deer({ l: 80, r: 20 })));
        return 2000;
      },
      (s) => {
        // Two sweets fly from the plate into his mouth.
        s.add('bites', [0, 1].map(() => `<g>${el(345, 245, 13, 12, '#ff9a1f')}</g>`).join(''));
        s.findAll('[id="bites"] > g').forEach((bite, i) => {
          s.set(bite, { o: 0 });
          s.move(
            bite,
            [
              { x: 30, y: -45, o: 1 },
              { x: 110, y: -50, o: 1 },
              { x: 172, y: 0, o: 1 },
              { x: 175, y: 2, o: 0 },
            ],
            700,
            { delay: 150 + i * 1000 },
          );
          s.later(450 + i * 1000, () => s.draw('deer-1', deer({ l: 80, r: 20, m: 'sing' })));
          s.later(850 + i * 1000, () => s.draw('deer-1', deer({ l: 30, r: 30, m: 'shut' })));
          s.move('deer-1', [{ sy: 0.96 }, {}, { sy: 0.96 }, {}], 500, { delay: 850 + i * 1000 });
        });
        s.later(2350, () => s.draw('deer-1', deer({ l: 110, r: 110 })));
        heartsRise(s, 'hearts', 520, 130, 2, 1900);
        return 3100;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide(...NOTES);
      s.draw('deer-1', deer({ l: 20, r: 20, m: '' }));
      s.set('deer-1', { sy: 0.72 });
      s.draw('uma-1', uma({ l: 20, r: 60 }));
    },
    beats: [
      (s) => {
        s.move('deer-1', [{ sy: 1.1 }, { sy: 0.97 }, {}], 900);
        s.later(350, () => s.draw('deer-1', deer({ l: 130, r: 130 })));
        return 1100;
      },
      (s) => {
        s.draw('deer-1', deer({ l: 70, r: 70 }));
        s.move(
          'deer-1',
          [1, -1, 1, -1, 1, 0].map((k) => ({ x: k * 16, turn: k * 6, skew: k * -5 })),
          1500,
        );
        return 1600;
      },
      (s) => {
        s.dance('deer-1', deer, 2600);
        s.dance('uma-1', uma, 2600, 150);
        notesRise(s, 'song', 400, 130, 5, 380);
        return 2900;
      },
    ],
  },
  {
    setup: (s) => {
      s.set(SUN, { y: -170 });
      s.add('dusk', '<rect x="-2400" y="-2400" width="5600" height="2810" fill="#8a2f4a"/>');
      s.set('dusk', { o: 0 });
      s.draw('uma-1', uma());
      s.draw('deer-1', deer());
      s.set('deer-1', { x: -130, y: 30, size: 1.35 });
    },
    beats: [
      (s) => {
        s.move(SUN, [{ y: 8 }], 2000);
        s.move('dusk', [{ o: 0.15 }], 2000);
        return 2100;
      },
      (s) => {
        s.move(
          'deer-1',
          Array.from({ length: 10 }, (_, i) => {
            const t = (i + 1) / 10;
            return { x: -130 + 230 * t, y: 30 - 105 * t - (i % 2 ? 0 : 8), size: 1.35 - 0.75 * t };
          }),
          2100,
          { easing: 'linear' },
        );
        return 2200;
      },
      (s) => {
        for (let i = 0; i < 7; i++)
          s.later(i * 240, () => {
            s.draw('uma-1', uma({ l: 20, r: i % 2 ? 125 : 160 }));
            s.draw('deer-1', deer({ l: i % 2 ? 160 : 125, r: 20 }));
          });
        return 1900;
      },
    ],
  },
];
