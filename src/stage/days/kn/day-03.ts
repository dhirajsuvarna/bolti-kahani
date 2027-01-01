// ಉಮಾಳ ಪಟ: the animation notes in stories/kn/day-03.json, turned into movement.
import { characters, leaf } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import type { Scene } from '../../scene';

const { uma, monkey, elephant } = characters;

const leavesFall = (s: Scene, x: number, delay = 0) => {
  s.add('falling', leaf(x, 150, 20) + leaf(x + 90, 170, -30) + leaf(x + 160, 155, 60));
  s.set('falling', { o: 0 });
  s.move(
    'falling',
    [
      { y: 0, o: 1 },
      { x: -20, y: 190, o: 0 },
    ],
    1300,
    { delay },
  );
};
const shakeTree = (s: Scene, ms: number, delay = 0) =>
  s.move(
    'tree-1',
    [2, -2, 2, -2, 1, 0].map((skew) => ({ skew })),
    ms,
    { delay },
  );
const beckon = (s: Scene) =>
  [0, 1, 2, 3].forEach((i) => s.later(i * 220, () => s.draw('uma-1', uma({ l: 20, r: i % 2 ? 90 : 135 }))));

export const day03: Choreography = [
  {
    setup: (s) => {
      s.set('uma-1', { x: -900 });
      s.set('flying', { x: -900 });
    },
    beats: [
      (s) => {
        ['uma-1', 'flying'].forEach((w) => {
          s.set(w, { x: -520 });
          s.walk(w, 0, 1700);
        });
        s.later(1750, () => s.draw('uma-1', uma({ l: 30, r: 150 })));
        return 2000;
      },
      (s) => {
        s.move(
          'flying',
          [-9, 6, -9, 6, -6, 0].map((turn) => ({ turn })),
          1500,
        );
        s.move(
          'kite-1',
          [0.7, 1, 0.7, 1, 0.7, 1].map((sx) => ({ sx })),
          1200,
        );
        return 1700;
      },
    ],
  },
  {
    setup: (s) => {
      s.draw('uma-1', uma({ l: 20, r: 130 }));
      s.set('kite-1', { x: -330, y: 40 });
    },
    beats: [
      (s) => {
        s.move(
          'kite-1',
          [
            { x: -260, y: -30, turn: 25 },
            { x: -190, y: 20, turn: -20 },
            { x: -130, y: -40, turn: 15 },
          ],
          1300,
        );
        s.later(300, () => s.draw('uma-1', uma({ l: 110, r: 130, m: 'scared' })));
        s.walk('uma-1', 60, 900, 400);
        return 1500;
      },
      (s) => {
        s.move('kite-1', [{ x: -60, y: 10, turn: -10 }, {}], 500);
        shakeTree(s, 900, 450);
        leavesFall(s, 540, 500);
        return 2000;
      },
    ],
  },
  {
    setup: (s) => {
      s.draw('uma-1', uma({ l: 20, r: 20, m: 'sad' }));
      s.set('monkey-1', { x: -900 });
    },
    beats: [
      (s) => {
        beckon(s);
        s.set('monkey-1', { x: -560 });
        s.move(
          'monkey-1',
          [
            [-420, -50],
            [-280, 0],
            [-140, -50],
            [0, 0],
          ].map(([x, y]) => ({ x, y })),
          1400,
          { delay: 400 },
        );
        return 2100;
      },
      (s) => {
        s.draw('monkey-1', monkey({ l: 20, r: 145, m: '' }));
        s.hop('monkey-1', 2, 24, 380, 200);
        s.move('kite-1', [{ turn: 8 }, { turn: -8 }, {}], 900, { delay: 300 });
        return 1500;
      },
    ],
  },
  {
    setup: (s) => {
      s.draw('monkey-1', monkey({ l: 100, r: 100 }));
      s.draw('uma-1', uma({ l: 30, r: 130 }));
    },
    beats: [
      (s) => {
        const shakes = [1, -1, 1, -1, 1, -1, 1, 0];
        s.find('branch').style.transformOrigin = '596px 290px';
        s.move(
          'branch',
          shakes.map((k) => ({ turn: k * 3 })),
          1500,
        );
        s.move(
          'monkey-1',
          shakes.map((k) => ({ x: k * 5, y: -k * 5, turn: k * 7 })),
          1500,
        );
        shakeTree(s, 1500);
        leavesFall(s, 470, 300);
        s.later(200, () => {
          s.draw('monkey-1', monkey({ l: 130, r: 130, m: 'scared' }));
          s.draw('uma-1', uma({ l: 130, r: 130, m: 'scared' }));
        });
        // He hops down safely.
        s.move(
          'monkey-1',
          [
            { x: -50, y: -20 },
            { x: -90, y: 112 },
          ],
          700,
          { delay: 1600 },
        );
        s.later(2300, () => s.draw('monkey-1', monkey({ l: 30, r: 30, m: '' })));
        return 2700;
      },
    ],
  },
  {
    setup: (s) => {
      s.draw('uma-1', uma({ l: 20, r: 20 }));
      s.draw('monkey-1', monkey({ l: 20, r: 20 }));
      s.draw('elephant-1', elephant({ l: 30, r: 30 }));
      s.set('elephant-1', { x: 1200 });
    },
    beats: [
      (s) => {
        beckon(s);
        s.set('elephant-1', { x: 560 });
        s.walk('elephant-1', 0, 1800, 300);
        return 2300;
      },
      (s) => {
        s.draw('elephant-1', elephant({ l: 30, r: 30, up: 'high' }));
        s.move('elephant-1', [{ sy: 1.05 }, {}], 700);
        s.move('kite-1', [{ turn: 8 }, { turn: -8 }, {}], 800, { delay: 300 });
        return 1400;
      },
      (s) => {
        s.draw('uma-1', uma({ l: 130, r: 130 }));
        s.draw('monkey-1', monkey({ l: 130, r: 130 }));
        shakeTree(s, 700);
        leavesFall(s, 560, 100);
        s.move('kite-1', [{ y: -20 }, { x: -24, y: 90 }], 800);
        s.later(450, () => s.draw('elephant-1', elephant({ l: 30, r: 30, up: 1 })));
        s.hop('uma-1', 3, 24, 360, 500);
        s.hop('monkey-1', 3, 24, 360, 600);
        return 2000;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide('hearts');
      s.set('flying', { size: 0 });
      // The kite begins at the end of Gaja's trunk.
      s.set('held', { x: 345, y: -85, o: 1 });
      s.draw('uma-1', uma({ l: 20, r: 95 }));
      s.draw('monkey-1', monkey({ l: 20, r: 20 }));
      s.draw('elephant-1', elephant({ l: 30, r: 30, up: 1 }));
    },
    beats: [
      (s) => {
        s.move(
          'held',
          [
            { x: 230, y: -110 },
            { x: 75, y: -30 },
          ],
          1000,
        );
        s.move('elephant-1', [{ turn: -6 }, {}], 1000);
        return 1300;
      },
      (s) => {
        s.move('held', [{}], 400);
        s.later(250, () => s.draw('uma-1', uma({ l: 45, r: 45, m: 'shut' })));
        s.move('uma-1', [{ turn: -5 }, { turn: 5 }, {}], 1200, { delay: 400 });
        s.set('hearts', { y: 50, o: 0 });
        s.move('hearts', [{ o: 1 }, { y: -20, o: 0 }], 1500, { delay: 400 });
        return 2000;
      },
      (s) => {
        s.fade('held', 200);
        s.draw('uma-1', uma({ l: 110, r: 150 }));
        s.pop('flying');
        s.move(
          'flying',
          [-7, 6, -7, 5, 0].map((turn) => ({ turn })),
          2200,
          { delay: 650 },
        );
        s.dance('monkey-1', monkey, 2500, 300);
        s.dance('elephant-1', (p) => elephant({ ...p, up: 1 }), 2500, 300);
        return 3000;
      },
    ],
  },
];
