// ಯಾರ ಬಾಲ?: the animation notes in stories/kn/day-01.json, turned into movement.
import { characters } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import type { Scene } from '../../scene';

const { uma, monkey, elephant } = characters;

/** The tail swings from where it is fixed. */
const wag = (s: Scene, times = 2, delay = 0) =>
  s.move('tail', [...Array.from({ length: times }, () => [{ turn: -16 }, { turn: 14 }]).flat(), {}], times * 450, {
    delay,
  });
const rustle = (s: Scene, what: string, delay = 0) =>
  s.move(
    what,
    [3, -3, 2, 0].map((skew) => ({ skew })),
    800,
    { delay },
  );
/** Small, high steps. */
const tiptoe = (s: Scene, x: number) => {
  s.draw('uma-1', uma({ l: 100, r: 100, m: '' }));
  s.walk('uma-1', x, 1100);
};
/** She leans back on the long tail, and it gives a little each time. */
const tug = (s: Scene, delay: number) => {
  s.later(delay, () => s.draw('uma-1', uma({ l: 98, r: 85, m: 'shut' })));
  const pulls = [-10, 2, -14, -6];
  s.move(
    'uma-1',
    pulls.map((turn) => ({ turn, x: turn * 1.5 })),
    1400,
    { delay },
  );
  s.move(
    'long-tail',
    pulls.map((x) => ({ x: x * 3 })),
    1400,
    { delay },
  );
  rustle(s, 'bush-1', delay + 200);
};

export const day01: Choreography = [
  {
    setup: (s) => s.set('uma-1', { x: -900 }),
    beats: [
      (s) => {
        rustle(s, 'tree-1');
        s.set('uma-1', { x: -520 });
        s.walk('uma-1', 0, 1300, 300);
        [0, 1, 2, 3].forEach((i) =>
          s.later(1600 + i * 200, () => s.draw('uma-1', uma({ l: 20, r: i % 2 ? 110 : 145 }))),
        );
        return 2500;
      },
    ],
  },
  {
    setup: (s) => {
      s.draw('uma-1', uma({ l: 20, r: 20, m: '' }));
      s.set('tail', { size: 0 });
    },
    beats: [
      (s) => {
        s.draw('uma-1', uma({ l: 20, r: 95 }));
        s.hop('uma-1', 1, 26, 400);
        rustle(s, 'tree-1', 300);
        return 1100;
      },
      (s) => {
        s.pop('tail');
        wag(s, 2, 650);
        return 1700;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('uma-1', { x: -60 });
      s.draw('uma-1', uma({ l: 20, r: 20, m: '' }));
      s.set('monkey-1', { x: -90 });
      s.hide('monkey-1');
    },
    beats: [
      (s) => {
        tiptoe(s, 60);
        wag(s, 3);
        return 1500;
      },
      (s) => {
        s.fade('tail', 200);
        s.set('monkey-1', { x: -90, o: 1 });
        s.move(
          'monkey-1',
          [
            { x: 15, turn: 12 },
            { x: 25, turn: 0 },
          ],
          600,
        );
        s.hop('monkey-1', 2, 22, 350, 700);
        s.later(250, () => s.draw('uma-1', uma({ l: 130, r: 130 })));
        s.move('uma-1', [{ x: 30 }], 400, { delay: 250 });
        return 1900;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('uma-1', { x: -60 });
      s.draw('uma-1', uma({ l: 20, r: 20, m: '' }));
      // He crouches behind the bush.
      s.set('elephant-1', { sy: 0.28 });
      s.draw('elephant-1', elephant({ l: 20, r: 20 }));
    },
    beats: [
      (s) => {
        tiptoe(s, 10);
        wag(s, 3);
        return 1500;
      },
      (s) => {
        rustle(s, 'bush-1');
        s.later(200, () => s.draw('elephant-1', elephant({ l: 130, r: 130 })));
        s.move('elephant-1', [{ sy: 1.12 }, { sy: 0.96 }, {}], 800, { delay: 200 });
        s.later(450, () => s.draw('uma-1', uma({ l: 140, r: 140 })));
        s.hop('uma-1', 2, 24, 350, 500);
        return 2000;
      },
    ],
  },
  {
    setup: (s) => s.draw('uma-1', uma({ l: 30, r: 85, m: '' })),
    beats: [
      (s) => {
        s.hop('monkey-1', 2, 14, 350, 100);
        tug(s, 300);
        return 2100;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide('string');
      s.set('flying', { size: 0 });
      s.draw('uma-1', uma({ l: 40, r: 40, m: '' }));
      s.draw('monkey-1', monkey({ l: 30, r: 30 }));
      s.draw('elephant-1', elephant({ l: 30, r: 30 }));
    },
    beats: [
      (s) => {
        s.draw('monkey-1', monkey({ l: 120, r: 120, m: 'sing' }));
        s.draw('elephant-1', elephant({ l: 120, r: 120, m: 'sing' }));
        s.hop('monkey-1', 3, 18, 300);
        s.hop('elephant-1', 3, 14, 300, 100);
        return 1300;
      },
      (s) => {
        s.draw('uma-1', uma({ l: 30, r: 150 }));
        s.show('string', 250);
        s.move('string', [{ skew: 5 }, { skew: -5 }, {}], 900);
        return 1200;
      },
      (s) => {
        s.fade('string', 250);
        s.pop('flying');
        s.move('flying', [{ turn: -7 }, { turn: 5 }, {}], 1500, { delay: 650 });
        s.draw('uma-1', uma({ l: 110, r: 150 }));
        s.dance('monkey-1', monkey, 2000, 300);
        s.dance('elephant-1', elephant, 2000, 300);
        return 2500;
      },
    ],
  },
];
