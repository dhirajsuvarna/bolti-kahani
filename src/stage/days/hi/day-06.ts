// हाथी छिप गया: the animation notes in stories/hi/day-06.json, turned into movement.
import { at, characters, leaf, ln } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import { heartsRise } from '../../effects';
import type { Place, Scene } from '../../scene';

const { uma, deer, elephant, nani } = characters;

const rustle = (s: Scene, what: string, ms = 700, delay = 0) =>
  s.move(
    what,
    [5, -5, 4, -4, 2, 0].map((skew) => ({ skew })),
    ms,
    { delay },
  );
/** Flies through the places with beating wings, then folds them if it has landed. */
const fly = (s: Scene, places: [number, number][], ms: number, folded = false) => {
  const from = places[0];
  s.set('butterfly-1', { x: from[0], y: from[1] });
  const steps: Place[] = places.slice(1).flatMap(([x, y], i) => {
    const [px, py] = places[i];
    return [0.25, 0.5, 0.75, 1].map((t, j) => ({ x: px + (x - px) * t, y: py + (y - py) * t, sx: j % 2 ? 1 : 0.45 }));
  });
  const [x, y] = places[places.length - 1];
  s.move('butterfly-1', [...steps, { x, y, sx: folded ? 0.3 : 1 }], ms, { easing: 'linear' });
};
/** Brings a part to the front, or behind another. */
const reorder = (s: Scene, what: string, before: string | null) =>
  s.svg.insertBefore(s.find(what).parentElement!, before ? s.find(before).parentElement : null);

export const day06: Choreography = [
  {
    setup: (s) => {
      s.draw('elephant-1', elephant({ m: '' }));
      s.draw('deer-1', deer({ m: '' }));
    },
    beats: [
      (s) => {
        s.move(
          'counter',
          [1, 0, 1, 0, 1, 0, 1, 0].map((k) => ({ y: k * 4, turn: k * 3 })),
          2400,
        );
        return 2500;
      },
      (s) => {
        s.move('counter', [{ size: 1.06, turn: -3 }, {}, { size: 1.06, turn: 3 }, {}], 1500);
        s.later(200, () => s.draw('elephant-1', elephant({ l: 110, r: 110 })));
        s.hop('elephant-1', 1, 34, 450, 200);
        s.later(900, () => s.draw('deer-1', deer({ l: 110, r: 110 })));
        s.hop('deer-1', 1, 34, 450, 900);
        return 2000;
      },
    ],
  },
  {
    setup: (s) => {
      s.draw('deer-1', deer({ l: 20, r: 20, m: '' }));
      s.set('deer-1', { x: -150 });
      s.set('butterfly-1', { x: -40, y: -120 });
    },
    beats: [
      (s) => {
        s.draw('deer-1', deer({ l: 130, r: 130, k: 1 }));
        s.move(
          'deer-1',
          [
            { x: -60, y: -90, turn: 10 },
            { x: 0, y: 10 },
            { x: 0, y: 130 },
          ],
          1200,
        );
        rustle(s, 'grass', 900, 700);
        return 1800;
      },
      (s) => {
        fly(
          s,
          [
            [-40, -120],
            [60, -70],
            [-50, -30],
            [0, 0],
          ],
          1500,
          true,
        );
        s.move('flower-1', [{ sy: 0.95 }, {}], 400, { delay: 1400 });
        return 2100;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide('back');
      s.find('walker').style.opacity = '1';
      s.set('walker', { x: -1000 });
    },
    beats: [
      (s) => {
        s.set('walker', { x: -520 });
        s.walk('walker', 30, 1700);
        s.fade('walker', 150, 1750);
        s.set('back', { x: -40, o: 0 });
        s.move('back', [{ x: -40, turn: -4, o: 1 }, { x: 8, turn: 4, o: 1 }, { o: 1 }], 800, { delay: 1700 });
        rustle(s, 'bush-1', 700, 2200);
        return 3000;
      },
      (s) => {
        s.move(
          'back',
          [1, -1, 1, -1, 1, -1, 0].map((k) => ({ turn: k * 4, y: k > 0 ? -6 : 0 })),
          1900,
        );
        rustle(s, 'bush-1', 1700);
        return 2100;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide('found');
      s.draw('uma-1', uma({ l: 40, r: 40, m: '' }));
      s.set('uma-1', { x: -900 });
    },
    beats: [
      (s) => {
        s.set('uma-1', { x: -330 });
        s.walk('uma-1', 0, 1900);
        s.move('back', [{ turn: 2 }, { turn: -2 }, {}], 1500);
        return 2000;
      },
      (s) => {
        s.draw('uma-1', uma({ l: 20, r: 95 }));
        s.hop('uma-1', 2, 26, 380);
        s.fade('back', 200, 1000);
        s.set('found', { y: 20, size: 0.8, o: 0 });
        s.move('found', [{ y: -55, size: 1.05, o: 1 }, { o: 1 }], 750, { delay: 950 });
        s.add('leaves', `${leaf(540, 250, 20)}${leaf(590, 240, -30)}${leaf(640, 255, 50)}`);
        s.set('leaves', { o: 0 });
        s.move(
          'leaves',
          [
            { y: -90, o: 1 },
            { y: 90, o: 0 },
          ],
          1400,
          { delay: 1000 },
        );
        s.later(1500, () => s.draw('uma-1', uma({ l: 140, r: 140 })));
        return 2700;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide('deer-1');
      s.set('deer-1', { y: 140, o: 0 });
      s.set('butterfly-1', { x: 900, y: -80 });
      s.draw('uma-1', uma({ l: 20, r: 20, m: '' }));
      s.set('uma-1', { x: -120 });
    },
    beats: [
      (s) => {
        s.walk('uma-1', 60, 1300);
        s.later(1350, () => s.draw('uma-1', uma({ l: 75, r: 75, m: '' })));
        s.move('uma-1', [{ x: 60, turn: -4 }, { x: 60, turn: 4 }, { x: 60 }], 700, { delay: 1350 });
        return 2200;
      },
      (s) => {
        fly(
          s,
          [
            [330, -120],
            [180, -40],
            [70, -90],
            [0, 0],
          ],
          1900,
          true,
        );
        s.move('nose', [{ size: 1.1 }, {}, { size: 1.1 }, {}], 700, { delay: 1800 });
        return 2600;
      },
      (s) => {
        s.add(
          'puff',
          at(
            545,
            250,
            1,
            '<g id="burst">' + ln('M-44 -8L-84 -26M44 -8L84 -26M-40 14L-78 26M40 14L78 26', '#fff', 7) + '</g>',
          ),
        );
        s.set('burst', { size: 0.4, o: 0 });
        [0, 900].forEach((delay) => {
          s.move('nose', [{ y: -14 }, { y: 12, size: 1.25 }, {}], 500, { delay });
          s.move(
            'burst',
            [
              { size: 1.1, o: 1 },
              { size: 1.4, o: 0 },
            ],
            450,
            { delay: delay + 250 },
          );
          rustle(s, 'grass', 550, delay + 250);
        });
        s.move(
          'butterfly-1',
          [
            { x: 60, y: -90, sx: 0.5, turn: 30 },
            { x: 120, y: -130, sx: 1 },
            { x: 190, y: -110, sx: 0.5 },
            { x: 230, y: -140, sx: 1 },
          ],
          1300,
          { delay: 280 },
        );
        s.later(400, () => s.draw('uma-1', uma({ l: 30, r: 120 })));
        return 2300;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('deer-1', { y: 130 });
      s.draw('elephant-1', elephant({ l: 30, r: 30 }));
      s.draw('nani-1', nani({ l: 88, r: 25 }));
      s.set('nani-1', { x: 1000 });
      s.set('sweet-1', { x: 1000 });
      s.draw('uma-1', uma({ l: 20, r: 95 }));
    },
    beats: [
      (s) => {
        s.draw('deer-1', deer({ l: 140, r: 140, k: 1 }));
        s.move('deer-1', [{ y: -95 }], 500);
        rustle(s, 'grass', 800);
        // At the top of his jump he passes in front of the grass.
        s.later(480, () => reorder(s, 'deer-1', null));
        s.move('deer-1', [{}], 400, { delay: 520 });
        s.later(950, () => s.draw('deer-1', deer({ l: 60, r: 60 })));
        s.later(600, () => s.draw('uma-1', uma({ l: 140, r: 140 })));
        s.hop('uma-1', 2, 24, 360, 600);
        return 1700;
      },
      (s) => {
        reorder(s, 'elephant-1', null);
        for (const w of ['nani-1', 'sweet-1']) {
          s.set(w, { x: 480 });
          s.walk(w, 0, 2000);
        }
        return 2200;
      },
      (s) => {
        s.add(
          'bites',
          [0, 1, 2].map(() => `<g><ellipse cx="400" cy="236" rx="13" ry="12" fill="#ff9a1f"/></g>`).join(''),
        );
        const mouths: Place[] = [
          { x: -100, y: 10 },
          { x: 290, y: -5 },
          { x: -285, y: 10 },
        ];
        s.findAll('[id="bites"] > g').forEach((bite, i) => {
          const { x = 0, y } = mouths[i];
          s.set(bite, { o: 0 });
          s.move(
            bite,
            [
              { x: x / 2, y: -90, o: 1 },
              { x, y, o: 1 },
              { x, y, o: 0 },
            ],
            800,
            { delay: 200 + i * 450 },
          );
        });
        const eaters = [
          ['deer-1', deer],
          ['elephant-1', elephant],
          ['uma-1', uma],
        ] as const;
        eaters.forEach(([who, draw], i) => {
          s.later(400 + i * 450, () => s.draw(who, draw({ l: 60, r: 60, m: 'sing' })));
          s.later(900 + i * 450, () => s.draw(who, draw({ l: 40, r: 40, m: 'shut' })));
          s.later(2000, () => s.draw(who, draw({ l: 130, r: 130 })));
          s.hop(who, 2, 22, 380, 2000);
        });
        heartsRise(s, 'hearts', 500, 120, 3, 1700);
        return 3600;
      },
    ],
  },
];
