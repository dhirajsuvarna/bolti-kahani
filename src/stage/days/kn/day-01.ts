// ಬೆಕ್ಕು ಎಲ್ಲಿ?: the animation notes in stories/kn/day-01.json, turned into movement.
import { characters, leaf } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import type { Scene } from '../../scene';

const { uma, cat, monkey, cow } = characters;
const walkIn = (s: Scene, x: number) => {
  s.walk('uma-1', x, 1300);
};
/** Someone who was hidden leans out to the right, with a small hop. */
const peek = (s: Scene, who: string, x: number) => {
  s.move(
    who,
    [
      { x: x * 0.8, turn: 12 },
      { x, turn: 6 },
    ],
    700,
    { delay: 350 },
  );
  s.hop(who, 2, 18, 350, 1100);
  s.later(300, () => s.draw('uma-1', uma({ l: 100, r: 100 })));
};
const shake = (s: Scene, delay = 0) =>
  s.move('box-1', [{ turn: -5 }, { turn: 5 }, { turn: -4, y: -8 }, { turn: 4 }, {}], 800, { delay });

export const day01: Choreography = [
  {
    setup: (s) => {
      s.set('uma-1', { x: -900 });
      s.set('cat-1', { x: 900 });
      s.draw('uma-1', uma({ l: 20, r: 20 }));
    },
    beats: [
      (s) => {
        s.set('uma-1', { x: -560 });
        s.walk('uma-1', 0, 1300);
        [0, 1, 2, 3, 4].forEach((i) =>
          s.later(1300 + i * 200, () => s.draw('uma-1', uma({ l: 20, r: i % 2 ? 110 : 145 }))),
        );
        return 2300;
      },
      (s) => {
        s.set('cat-1', { x: 520 });
        s.move(
          'cat-1',
          [
            [390, -55],
            [260, 0],
            [130, -55],
            [0, 0],
          ].map(([x, y]) => ({ x, y })),
          1300,
        );
        s.later(1200, () => s.draw('uma-1', uma({ l: 20, r: 75 })));
        return 1700;
      },
    ],
  },
  {
    setup: (s) => {
      s.draw('uma-1', uma({ l: 20, r: 30 }));
      s.draw('cat-1', cat({ l: 30, r: 30 }));
    },
    beats: [
      (s) => {
        s.draw('cat-1', cat({ l: 110, r: 110, k: 1 }));
        s.hop('cat-1', 1, 40, 350);
        s.walk('cat-1', 1000, 1300, 350);
        s.later(700, () => s.draw('uma-1', uma({ l: 100, r: 100, m: 'scared' })));
        return 1800;
      },
      (s) => {
        s.move('uma-1', [{ x: -30, turn: -5 }, { x: -30, turn: -5 }, { x: 30, turn: 5 }, { x: 30, turn: 5 }, {}], 2000);
        s.later(100, () => s.draw('uma-1', uma({ l: 150, r: 20, m: 'scared' })));
        s.later(900, () => s.draw('uma-1', uma({ l: 20, r: 150, m: 'scared' })));
        return 2000;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('uma-1', { x: -800 });
      s.set('monkey-1', { x: -80 });
      s.draw('monkey-1', monkey({ l: 20, r: 20 }));
      s.hide('monkey-1');
    },
    beats: [
      (s) => {
        s.set('uma-1', { x: -420 });
        walkIn(s, 80);
        s.move(
          'tree-1',
          [2, -2, 2, 0].map((skew) => ({ skew })),
          800,
          { delay: 1200 },
        );
        s.add('falling', leaf(470, 150, 20) + leaf(590, 170, -30));
        s.set('falling', { o: 0 });
        s.move(
          'falling',
          [
            { y: 0, o: 1 },
            { x: -20, y: 170, o: 0 },
          ],
          1100,
          { delay: 1200 },
        );
        return 2100;
      },
      (s) => {
        s.set('monkey-1', { x: -80, o: 1 });
        s.draw('monkey-1', monkey({ l: 60, r: 140 }));
        peek(s, 'monkey-1', 30);
        return 2000;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('uma-1', { x: -800 });
      s.set('cow-1', { x: -130 });
      s.hide('cow-1');
    },
    beats: [
      (s) => {
        s.set('uma-1', { x: -420 });
        walkIn(s, 60);
        return 1600;
      },
      (s) => {
        s.set('cow-1', { x: -130, o: 1 });
        s.draw('cow-1', cow({ l: 40, r: 120 }));
        peek(s, 'cow-1', 25);
        return 2000;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('uma-1', { x: -40 });
    },
    beats: [
      (s) => {
        shake(s);
        s.later(300, () => s.draw('uma-1', uma({ l: 80, r: 80, m: 'scared' })));
        return 1300;
      },
      (s) => {
        s.draw('uma-1', uma({ l: 20, r: 95, m: '' }));
        s.walk('uma-1', 90, 1100);
        shake(s, 1000);
        return 1900;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('cat-1', { y: 150 });
      s.hide('cat-1', 'hearts');
      s.draw('uma-1', uma({ l: 20, r: 90, m: '' }));
    },
    beats: [
      (s) => {
        s.set('cat-1', { y: 60, o: 1 });
        s.draw('cat-1', cat({ l: 150, r: 150 }));
        s.move('cat-1', [{ y: -45, o: 1 }, { o: 1 }], 700);
        shake(s);
        s.later(350, () => s.draw('uma-1', uma({ l: 110, r: 110 })));
        return 1500;
      },
      (s) => {
        s.draw('uma-1', uma({ l: 145, r: 145, k: 1 }));
        s.hop('uma-1', 3, 34, 480);
        s.later(1440, () => s.draw('uma-1', uma({ l: 140, r: 140 })));
        s.set('hearts', { y: 50, o: 0 });
        s.move('hearts', [{ o: 1 }, { y: -20, o: 1 }], 1500, { delay: 300 });
        return 2200;
      },
    ],
  },
];
