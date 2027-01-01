// ದೊಡ್ಡ ಮಾವು: the animation notes in stories/kn/day-05.json, turned into movement.
import { characters, leaf } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import type { Scene } from '../../scene';

const { uma, monkey, elephant } = characters;
const friends = { 'uma-1': uma, 'monkey-1': monkey, 'elephant-1': elephant };
type Friend = keyof typeof friends;

/** Uma holds the mango, and everyone else holds the friend in front. */
const hold = (s: Scene, who: Friend, m: 'happy' | 'shut' = 'happy') => s.draw(who, friends[who]({ l: -80, r: 96, m }));
/** The mango turns and grows from its stem, which is where it hangs. */
const hang = (s: Scene) => {
  s.find('mango-1').style.transformOrigin = '0px -30px';
};
/** Everyone leans back twice, and the mango and the tree lean with them. */
const pull = (s: Scene, who: Friend[], lean: number, delay = 0) => {
  s.later(delay, () => who.forEach((w) => hold(s, w, 'shut')));
  const heave = [1, 0.35, 1.15, 1];
  who.forEach((w) =>
    s.move(
      w,
      heave.map((k) => ({ turn: -lean * k })),
      1500,
      { delay },
    ),
  );
  s.move(
    'mango-1',
    heave.map((k) => ({ turn: lean * 1.2 * k, sy: 1 + 0.08 * k })),
    1500,
    { delay },
  );
  s.move(
    'tree-1',
    heave.map((k) => ({ skew: lean * 0.25 * k })),
    1500,
    { delay },
  );
};
/** Puts everyone where `pull` left them. */
const pulled = (s: Scene, who: Friend[], lean: number) => {
  hang(s);
  who.forEach((w) => {
    hold(s, w, 'shut');
    s.set(w, { turn: -lean });
  });
  s.set('mango-1', { turn: lean * 1.2, sy: 1.08 });
  s.set('tree-1', { skew: lean * 0.25 });
};
/** They let go: the mango swings, and everyone takes a small hop back. */
const springBack = (s: Scene, who: Friend[]) => {
  s.move('mango-1', [{ turn: -22 }, { turn: 16 }, { turn: -10 }, { turn: 5 }, {}], 1700);
  s.move('tree-1', [{ skew: -4 }, { skew: 3 }, { skew: -1.5 }, {}], 1300);
  who.forEach((w, i) => {
    s.draw(w, friends[w]({ l: 60, r: 60, m: '' }));
    s.move(w, [{ x: -18 - 12 * i, y: -22, turn: 5 }, { x: -18 - 12 * i }], 550);
  });
  return 1900;
};
const fallingLeaves = (s: Scene) => {
  s.add('falling', leaf(500, 150, 20) + leaf(620, 165, -30) + leaf(730, 140, 50));
  s.set('falling', { o: 0 });
  s.move('falling', [{ o: 1 }, { x: -25, y: 210, o: 0 }], 1400);
};

export const day05: Choreography = [
  {
    setup: (s) => {
      hang(s);
      s.set('mango-1', { size: 0.4 });
      s.draw('uma-1', uma({ l: 20, r: 20 }));
    },
    beats: [
      (s) => {
        s.move(
          'mango-1',
          [{ size: 0.4, turn: 22 }, { size: 0.4, turn: -18 }, { size: 0.4, turn: 10 }, { size: 0.4 }],
          1700,
        );
        s.later(500, () => s.draw('uma-1', uma({ l: 20, r: 120 })));
        return 1800;
      },
      (s) => {
        s.move(
          'mango-1',
          [0.7, 0.62, 0.95, 0.86, 1.1, 1].map((size) => ({ size })),
          1600,
        );
        s.move('tree-1', [{ skew: 1 }, { skew: 0.7 }, { skew: 2.5 }, { skew: 1.6 }], 1600);
        s.later(700, () => s.draw('uma-1', uma({ l: 145, r: 145, k: 1 })));
        s.hop('uma-1', 2, 28, 450, 700);
        s.later(1600, () => s.draw('uma-1', uma({ l: 140, r: 140 })));
        return 2000;
      },
    ],
  },
  {
    setup: (s) => {
      hang(s);
      s.set('uma-1', { x: -140 });
      s.draw('uma-1', uma({ l: 20, r: 60 }));
    },
    beats: [
      (s) => {
        s.walk('uma-1', 0, 800);
        pull(s, ['uma-1'], 13, 850);
        return 2450;
      },
      (s) => springBack(s, ['uma-1']),
    ],
  },
  {
    setup: (s) => {
      hang(s);
      s.set('monkey-1', { x: -900 });
      s.draw('uma-1', uma({ l: 30, r: 30 }));
    },
    beats: [
      (s) => {
        s.set('monkey-1', { x: -390 });
        s.draw('monkey-1', monkey({ l: 120, r: 120, k: 1 }));
        s.move(
          'monkey-1',
          [
            [-290, -60],
            [-195, 0],
            [-95, -60],
            [0, 0],
          ].map(([x, y]) => ({ x, y })),
          1300,
        );
        s.later(600, () => s.draw('uma-1', uma({ l: 130, r: 30 })));
        s.later(1300, () => s.draw('monkey-1', monkey({ l: 30, r: 80 })));
        return 1600;
      },
      (s) => {
        hold(s, 'uma-1');
        hold(s, 'monkey-1');
        pull(s, ['uma-1', 'monkey-1'], 14, 350);
        return 2000;
      },
      (s) => springBack(s, ['uma-1', 'monkey-1']),
    ],
  },
  {
    setup: (s) => {
      hang(s);
      s.set('elephant-1', { x: -900 });
      s.draw('uma-1', uma({ l: 30, r: 30 }));
      s.draw('monkey-1', monkey({ l: 30, r: 30 }));
    },
    beats: [
      (s) => {
        s.set('elephant-1', { x: -290 });
        s.draw('elephant-1', elephant({ l: 30, r: 30 }));
        s.walk('elephant-1', 0, 1700);
        // Every heavy step makes the others jump a little.
        for (const w of ['uma-1', 'monkey-1']) s.hop(w, 4, 9, 380, 200);
        s.move(
          'mango-1',
          [4, -4, 4, -4, 0].map((turn) => ({ turn })),
          1700,
        );
        s.later(900, () => {
          s.draw('uma-1', uma({ l: 130, r: 30 }));
          s.draw('monkey-1', monkey({ l: 130, r: 30 }));
        });
        return 2000;
      },
      (s) => {
        const all: Friend[] = ['uma-1', 'monkey-1', 'elephant-1'];
        all.forEach((w) => hold(s, w));
        pull(s, all, 16, 350);
        return 2000;
      },
    ],
  },
  {
    setup: (s) => pulled(s, ['uma-1', 'monkey-1', 'elephant-1'], 16),
    beats: [
      (s) => {
        s.move(
          'mango-1',
          [
            { turn: 24, sy: 1.14 },
            { turn: 21, sy: 1.1 },
            { turn: 27, sy: 1.18 },
          ],
          600,
        );
        s.move(
          'mango-1',
          [
            { x: 10, y: 84 },
            { x: 25, y: 40, turn: -10 },
            { x: 40, y: 84 },
          ],
          900,
          { delay: 600 },
        );
        s.move('tree-1', [{ skew: -5 }, { skew: 3 }, { skew: -1 }, {}], 1200, { delay: 600 });
        s.later(600, () => {
          fallingLeaves(s);
          for (const w of Object.keys(friends) as Friend[]) s.draw(w, friends[w]({ l: 120, r: 120, m: 'scared' }));
        });
        return 1700;
      },
      (s) => {
        // They slide forward as they tip over, the front one first.
        s.move(
          'mango-1',
          [
            { x: 75, y: 84, turn: 90 },
            { x: 180, y: 84, turn: 360 },
          ],
          1100,
        );
        const places = [
          { x: 165, y: -30, turn: -72 },
          { x: 130, y: -34, turn: -70 },
          { x: 105, y: -48, turn: -58 },
        ];
        (Object.keys(friends) as Friend[]).forEach((w, i) => {
          const { x, y, turn } = places[i];
          s.move(
            w,
            [
              { x: x * 0.7, y, turn: turn * 0.6 },
              { x, y, turn: turn - 4 },
              { x, y: y - 12, turn: turn + 6 },
              { x, y, turn },
            ],
            950,
            { delay: i * 200 },
          );
          s.later(1350 + i * 100, () => s.draw(w, friends[w]({ l: 130, r: 130, k: 1 })));
        });
        return 2600;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide('slice-1', 'slice-2', 'slice-3');
      s.draw('uma-1', uma({ l: 20, r: 60 }));
      s.draw('monkey-1', monkey({ l: 20, r: 60 }));
      s.draw('elephant-1', elephant({ l: 60, r: 20 }));
    },
    beats: [
      (s) => {
        s.move('mango-1', [{ size: 1.15 }, { size: 0, o: 0 }], 500);
        (['monkey-1', 'uma-1', 'elephant-1'] as Friend[]).forEach((w, i) => {
          const slice = `slice-${i + 1}`;
          s.later(350, () => s.draw(w, friends[w]({ l: 20, r: 145 })));
          s.pop(slice, 400);
          // Three bites: the slice goes to the mouth and comes back smaller.
          s.move(
            slice,
            [0.8, 0.55, 0].flatMap((size) => [
              { x: -38, y: 12, size: size + 0.2, o: 1 },
              { size, o: size ? 1 : 0 },
            ]),
            1700,
            { delay: 1150 + i * 90 },
          );
          s.hop(w, 3, 8, 560, 1150 + i * 90);
        });
        return 3100;
      },
      (s) => {
        (Object.keys(friends) as Friend[]).forEach((w, i) => {
          for (let n = 0; n < 7; n++)
            s.later(n * 260, () => s.draw(w, friends[w]({ l: n % 2 ? -25 : -50, r: n % 2 ? -50 : -25, m: 'sing' })));
          s.move(w, [{ turn: 4 }, { turn: -4 }, { turn: 4 }, { turn: -4 }, {}], 1900, { delay: i * 60 });
          s.later(2000, () => s.draw(w, friends[w]({ l: 140, r: 140 })));
        });
        return 2500;
      },
    ],
  },
];
