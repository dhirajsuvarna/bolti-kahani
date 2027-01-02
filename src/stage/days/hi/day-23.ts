// लड्डू और मक्खी: the animation notes in stories/hi/day-23.json, turned into movement.
import { characters } from '../../../../art/art.mjs';
import type { Pose } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import { away, chew, enter, heartsRise, poses, shake, speak } from '../../effects';
import type { Place, Scene } from '../../scene';

const { uma, nani, deer, donkey, cat, crow } = characters;
const LADDUS = Array.from({ length: 10 }, (_, i) => `laddu-${i + 1}`);
const puss = (pose?: Pose) => cat(pose, '#e08a35');
/** Where each laddu sits in the pile, counted from the middle of the bottom row. */
const SPOTS = [
  [-51, 0],
  [-17, 0],
  [17, 0],
  [51, 0],
  [-34, -28],
  [0, -28],
  [34, -28],
  [-17, -56],
  [17, -56],
  [0, -88],
];

/** Flies through the places in small zigzags, with wings that never stop. */
const buzz = (s: Scene, places: [number, number][], ms: number, delay = 0) => {
  s.move('wings', [{ sx: 0.6 }, {}], 110, { loop: true });
  const steps: Place[] = places.slice(1).flatMap(([x, y], i) => {
    const [px, py] = places[i];
    const last = i === places.length - 2;
    return [1, 2, 3, 4].map((k) => ({
      x: px + ((x - px) * k) / 4,
      y: py + ((y - py) * k) / 4 + (last && k === 4 ? 0 : k % 2 ? -12 : 12),
      turn: last && k === 4 ? 0 : k % 2 ? 10 : -10,
    }));
  });
  s.later(delay, () => {
    s.set('fly', { x: places[0][0], y: places[0][1] });
    s.move('fly', steps, ms, { easing: 'linear' });
  });
};
const rubHands = (s: Scene, delay: number) =>
  s.move('fly', [{ sy: 0.9 }, {}, { sy: 0.9 }, {}, { sy: 0.9 }, {}], 900, { delay });

export const day23: Choreography = [
  {
    setup: (s) => {
      LADDUS.forEach((l) => s.hide(l));
      s.draw('uma-1', uma({ l: 20, r: 20, m: '' }));
      s.draw('nani-1', nani({ l: 80, r: 25 }));
      // The plate waits at the front edge of the table.
      s.hide('plate');
    },
    beats: [
      (s) => {
        // One after another, in a row along the table.
        LADDUS.forEach((l, i) => {
          const row = { x: -126 + i * 28 - SPOTS[i][0], y: 4 - SPOTS[i][1] };
          s.set(l, { ...row, size: 0, o: 0 });
          s.move(
            l,
            [
              { ...row, y: row.y - 26, size: 0.9, o: 1 },
              { ...row, size: 0.75, o: 1 },
            ],
            420,
            { delay: i * 190 },
          );
        });
        poses(
          s,
          'nani-1',
          nani,
          Array.from({ length: 9 }, (_, i): [number, Pose] => [i * 230, { l: i % 2 ? 68 : 92, r: 25 }]),
        );
        return 2600;
      },
      (s) => {
        s.set('plate', { y: 30, o: 0 });
        s.move('plate', [{ o: 1 }], 400);
        s.draw('uma-1', uma({ l: 20, r: 95 }));
        LADDUS.forEach((l, i) =>
          s.move(
            l,
            [
              { y: -90, size: 1, o: 1 },
              { y: 0, size: 1, o: 1 },
            ],
            420,
            { delay: 350 + i * 130 },
          ),
        );
        return 2400;
      },
      (s) => {
        poses(
          s,
          'nani-1',
          nani,
          Array.from({ length: 8 }, (_, i): [number, Pose] => [
            i * 210,
            { l: i % 2 ? 115 : 145, r: 25, m: i % 2 ? '' : 'sing' },
          ]),
        );
        s.later(400, () => s.draw('uma-1', uma({ l: 20, r: 30, m: 'scared' })));
        s.move('uma-1', [{ x: -18 }], 400, { delay: 400 });
        s.later(1700, () => s.draw('nani-1', nani({ l: 25, r: 25 })));
        return 2100;
      },
    ],
  },
  {
    setup: (s) => s.set('fly', { x: 800, y: -60 }),
    beats: [
      (s) => {
        buzz(
          s,
          [
            [400, -60],
            [180, 20],
            [60, -90],
            [-120, -40],
            [-60, 40],
            [90, -20],
            [40, -70],
          ],
          2900,
        );
        s.later(900, () => s.draw('uma-1', uma({ l: 20, r: 110, m: '' })));
        return 3000;
      },
      (s) => {
        buzz(
          s,
          [
            [40, -70],
            [-40, -40],
            [0, 0],
          ],
          1100,
        );
        s.move('laddu-10', [{ sy: 0.92 }, {}], 300, { delay: 1100 });
        rubHands(s, 1300);
        s.later(1200, () => s.draw('uma-1', uma({ l: 60, r: 60, m: 'scared' })));
        return 2500;
      },
    ],
  },
  {
    setup: (s) => {
      // The fly is still on the biggest laddu.
      s.set('fly', { x: -250, y: -78 });
      away(s, -1, 'cat-1');
      s.draw('cat-1', puss({ l: 120, r: 120, k: 1 }));
    },
    beats: [
      (s) => {
        s.set('cat-1', { x: -330 });
        s.move(
          'cat-1',
          [{ x: -220, y: -40 }, { x: -130 }, { x: -60, y: -30 }, {}, { x: 90, y: -150, turn: 14 }, { x: 60 }],
          2000,
        );
        buzz(
          s,
          [
            [-250, -78],
            [-320, -130],
            [-380, -60],
            [-300, -150],
            [-170, -130],
          ],
          1500,
          700,
        );
        return 2400;
      },
      (s) => {
        buzz(
          s,
          [
            [-170, -130],
            [-60, -70],
            [0, 0],
          ],
          1000,
        );
        rubHands(s, 1100);
        s.later(1000, () => s.draw('donkey-1', donkey({ l: 30, r: 30, m: 'scared' })));
        s.later(1700, () => s.draw('donkey-1', donkey({ l: 60, r: 60, m: 'sad' })));
        // He stamps his feet, and the fly goes up and down with him.
        for (const w of ['donkey-1', 'fly']) s.later(1900, () => s.hop(w, 3, 14, 330));
        s.move('plate', [{ y: -4 }, {}, { y: -4 }, {}], 900, { delay: 2000 });
        return 3200;
      },
    ],
  },
  {
    setup: (s) => {
      s.draw('donkey-1', donkey({ l: 60, r: 60, m: 'sad' }));
      s.set('donkey-1', { x: 50 });
      s.set('fly', { x: 132, y: 138 });
      s.draw('cat-1', puss({ l: 60, r: 60 }));
    },
    beats: [
      (s) => {
        s.draw('donkey-1', donkey({ l: 130, r: 130, k: 1, m: 'scared' }));
        s.move('donkey-1', [{ x: 20, y: -80 }, { x: -20 }, {}], 900);
        buzz(
          s,
          [
            [132, 138],
            [60, 20],
            [0, 0],
          ],
          900,
        );
        // The cat slides into the table.
        s.later(300, () => s.draw('cat-1', puss({ l: 130, r: 130, k: 1, m: 'scared' })));
        s.move(
          'cat-1',
          [
            { x: 40, turn: -28 },
            { x: 130, y: 6, turn: -62 },
            { x: 110, y: 6, turn: -55 },
          ],
          800,
          { delay: 300 },
        );
        s.move(
          'plate',
          [
            { x: 20, y: -150, turn: 130 },
            { x: 40, y: -180, turn: 220 },
            { x: 60, y: -20, turn: 350 },
            { x: 60, y: 6, turn: 360 },
          ],
          1500,
          { delay: 850 },
        );
        LADDUS.forEach((l, i) =>
          s.move(
            l,
            [
              { x: -60 + i * 16, y: -110 - (i % 4) * 22 },
              { x: -20 + i * 22, y: -90 - (i % 3) * 26 },
              { x: 60 + i * 16, y: 100 - SPOTS[i][1] },
            ],
            1500,
            { delay: 850 + (i % 3) * 50 },
          ),
        );
        return 2700;
      },
      (s) => {
        // They roll out of the door in a line, hopping over the step.
        LADDUS.forEach((l, i) => {
          const x = 300 - SPOTS[i][0];
          const y = 92 - SPOTS[i][1];
          s.move(
            l,
            [
              { x: x - 80, y, turn: 240 },
              { x: x - 20, y: y - 46, turn: 420 },
              { x: x + 60, y: y - 30, turn: 600, size: 0.7 },
              { x: x + 80, y: y - 30, turn: 660, size: 0.5, o: 0 },
            ],
            1100,
            {
              delay: (9 - i) * 130,
            },
          );
        });
        s.later(500, () => s.draw('donkey-1', donkey({ l: 60, r: 110, m: 'scared' })));
        s.move('cat-1', [{ x: 60 }], 600, { delay: 800 });
        s.later(900, () => s.draw('cat-1', puss({ l: 110, r: 110, m: 'scared' })));
        return 2600;
      },
    ],
  },
  {
    setup: (s) => {
      LADDUS.forEach((l) => s.set(l, { x: -900 }));
      s.draw('deer-1', deer({ l: 20, r: 20, m: '' }));
    },
    beats: [
      (s) => {
        LADDUS.forEach((l, i) => {
          s.set(l, { x: -560 - SPOTS[i][0], y: 24 - SPOTS[i][1], turn: -540 });
          s.move(
            l,
            [
              { x: -330 - SPOTS[i][0], y: 24 - SPOTS[i][1], turn: -320 },
              { x: -110, y: -40, turn: -100 },
              { x: 0, y: 0, turn: 0 },
            ],
            1300,
            { delay: i * 170 },
          );
        });
        s.move('leaf', [{ sy: 1.12 }, {}, { sy: 1.1 }, {}], 1500, { delay: 1300 });
        return 3200;
      },
      (s) => {
        s.draw('deer-1', deer({ l: 40, r: 40, m: 'scared' }));
        s.move('deer-1', [{ x: 16, turn: 6 }, { x: 16, turn: 6 }, {}], 1300);
        s.move('crow-1', [{ x: -14, turn: -10 }, { x: -14, turn: -10 }, {}], 1300, { delay: 200 });
        return 1600;
      },
      (s) => {
        speak(s, 'deer-1', deer, { l: 120, r: 120 }, 1500);
        s.hop('deer-1', 4, 28, 420);
        s.later(200, () => s.draw('crow-1', crow(1)));
        s.hop('crow-1', 4, 34, 420, 200);
        s.later(2000, () => s.draw('crow-1', crow()));
        return 2300;
      },
    ],
  },
  {
    setup: (s) => {
      away(s, 1, 'nani-1', 'donkey-1', 'cat-1');
      away(s, -1, 'uma-1');
      s.set('fly', { x: 260, y: -40 });
      s.set('laddu-11', { x: -85, y: 64, o: 0 });
    },
    beats: [
      (s) => {
        enter(s, ['nani-1', 'donkey-1', 'cat-1'], 400, 1500);
        s.set('uma-1', { x: -420 });
        s.walk('uma-1', 0, 1500);
        speak(s, 'nani-1', nani, { l: 80, r: 30 }, 1600, 1500);
        s.move('nani-1', [{ y: -7 }, {}, { y: -7 }, {}], 800, { delay: 1500 });
        // Everyone sits down and eats.
        for (const w of ['uma-1', 'deer-1', 'donkey-1', 'cat-1']) s.move(w, [{ sy: 0.88 }], 450, { delay: 2300 });
        chew(s, 'uma-1', uma, { l: 60, r: 60 }, 1100, 2700);
        chew(s, 'deer-1', deer, { l: 60, r: 60 }, 1100, 2800);
        chew(s, 'donkey-1', donkey, { l: 60, r: 60 }, 1100, 2900);
        ['laddu-10', 'laddu-9', 'laddu-8'].forEach((l, i) =>
          s.move(
            l,
            [
              { y: -40, o: 1 },
              { x: [-170, 210, -250][i], y: -40, size: 0.3, o: 0 },
            ],
            600,
            { delay: 2400 + i * 200 },
          ),
        );
        return 4200;
      },
      (s) => {
        buzz(
          s,
          [
            [260, -40],
            [90, 30],
            [-60, -30],
            [0, 0],
          ],
          1500,
        );
        s.move('laddu-11', [{ x: -40, y: 20, o: 1 }, { o: 1 }], 800, { delay: 900 });
        s.later(1800, () => {
          s.move('fly', [{ y: -8 }, {}, { y: -8 }, {}], 900);
          s.move('laddu-11', [{ y: -8 }, {}, { y: -8 }, {}], 900);
        });
        return 2900;
      },
      (s) => {
        // A loop for joy, with the crumb in her arms.
        const loop = Array.from({ length: 12 }, (_, i) => {
          const a = ((i + 1) / 12) * Math.PI * 2;
          return { x: 90 * Math.sin(a), y: -60 * (1 - Math.cos(a)) };
        });
        s.move('fly', loop, 1900, { easing: 'linear' });
        s.move('laddu-11', loop, 1900, { easing: 'linear' });
        heartsRise(s, 'hearts', 470, 160, 4, 700);
        shake(s, 'crow-1', 900, 5, 600);
        s.later(900, () => {
          s.draw('uma-1', uma({ l: 130, r: 130 }));
          s.draw('deer-1', deer({ l: 130, r: 130 }));
          s.draw('donkey-1', donkey({ l: 130, r: 130 }));
          s.draw('cat-1', puss({ l: 130, r: 130 }));
          s.draw('nani-1', nani({ l: 110, r: 110 }));
        });
        return 3000;
      },
    ],
  },
];
