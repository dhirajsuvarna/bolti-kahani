// ಪಾಯಸ!: the animation notes in stories/kn/day-02.json, turned into movement.
import { characters } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import type { Scene } from '../../scene';

const { uma, monkey, elephant } = characters;

const simmer = (s: Scene) =>
  s.move(
    'steam',
    [
      { y: -14, o: 0.5 },
      { y: 0, o: 1 },
    ],
    1600,
    { loop: true },
  );
/** Someone leans in from the right and asks, with a hand up. */
const ask = (s: Scene, who: string, x: number) => {
  s.move(who, [{ x, turn: -10 }, { x: x + 12, turn: -4 }, { x, turn: -10 }, { x }], 1400);
  s.later(300, () => s.draw('uma-1', uma({ l: 20, r: 60 })));
  return 1600;
};
/** Uma waves them in. */
const welcome = (s: Scene) =>
  [0, 1, 2, 3].forEach((i) => s.later(i * 220, () => s.draw('uma-1', uma({ l: 20, r: i % 2 ? 90 : 135 }))));

export const day02: Choreography = [
  {
    setup: (s) => {
      // The lid begins on the pot.
      s.set('lid', { x: 280, y: 68 });
      s.set('steam', { o: 0 });
      s.draw('uma-1', uma({ l: 20, r: 20, m: '' }));
    },
    beats: [
      (s) => {
        s.move(
          'lid',
          [
            { x: 280, y: 60 },
            { x: 280, y: 68 },
            { x: 280, y: 61 },
            { x: 280, y: 68 },
          ],
          900,
        );
        s.move('steam', [{ y: -10, o: 0.8 }], 900);
        s.draw('uma-1', uma({ l: 60, r: 60, m: 'shut' }));
        s.move('uma-1', [{ x: 20, turn: 7 }, { x: 20, turn: 3 }, { x: 20, turn: 7 }, {}], 1500);
        return 1700;
      },
      (s) => {
        s.move('lid', [{ x: 180, y: -70, turn: -12 }, { x: 40, y: -60, turn: -8 }, {}], 900);
        s.later(550, () => s.draw('uma-1', uma({ l: 120, r: 20 })));
        s.later(950, () => simmer(s));
        return 1800;
      },
    ],
  },
  {
    setup: (s) => {
      simmer(s);
      s.draw('uma-1', uma({ l: 20, r: 20 }));
      s.set('monkey-1', { x: 900 });
    },
    beats: [
      (s) => {
        s.set('monkey-1', { x: 400 });
        return ask(s, 'monkey-1', 130);
      },
      (s) => {
        welcome(s);
        s.move(
          'monkey-1',
          [
            { x: 90, y: -50 },
            { x: 50, y: 0 },
            { x: 20, y: -50 },
            { x: 0, y: 0 },
          ],
          1100,
          { delay: 400 },
        );
        return 1900;
      },
    ],
  },
  {
    setup: (s) => {
      simmer(s);
      s.draw('uma-1', uma({ l: 20, r: 20 }));
      s.set('elephant-1', { x: 900 });
    },
    beats: [
      (s) => {
        s.set('elephant-1', { x: 420 });
        return ask(s, 'elephant-1', 130);
      },
      (s) => {
        welcome(s);
        s.walk('elephant-1', 0, 1200, 400);
        s.hop('monkey-1', 3, 22, 350, 500);
        return 2000;
      },
    ],
  },
  {
    setup: (s) => {
      simmer(s);
      ['plate-1', 'plate-2', 'plate-3'].forEach((p) => s.set(p, { size: 0 }));
      s.draw('monkey-1', monkey({ l: 20, r: 20 }));
      s.draw('uma-1', uma({ l: 20, r: 20 }));
      s.draw('elephant-1', elephant({ l: 20, r: 20 }));
    },
    beats: [
      (s) => {
        ['plate-1', 'plate-2', 'plate-3'].forEach((p, i) => s.pop(p, i * 200));
        s.later(700, () => {
          s.draw('monkey-1', monkey({ l: 120, r: 120 }));
          s.draw('uma-1', uma({ l: 120, r: 120 }));
          s.draw('elephant-1', elephant({ l: 120, r: 120 }));
        });
        ['monkey-1', 'uma-1', 'elephant-1'].forEach((w, i) => s.hop(w, 2, 24, 380, 750 + i * 90));
        return 2100;
      },
    ],
  },
  {
    setup: (s) => {
      s.draw('elephant-1', elephant({ l: 30, r: 30 }));
      s.draw('monkey-1', monkey({ l: 20, r: 20 }));
      s.draw('uma-1', uma({ l: 20, r: 20 }));
    },
    beats: [
      (s) => {
        s.draw('elephant-1', elephant({ l: 30, r: 30, m: 'shut', up: 'pot' }));
        // Three gulps, and each one leaves less in the pot.
        s.move(
          'elephant-1',
          [1.05, 0.98, 1.05, 0.98, 1.05, 1].map((sy) => ({ sy })),
          2100,
          { delay: 200 },
        );
        s.move('pot', [{ turn: -3 }, { turn: 3 }, { turn: -3 }, { turn: 3 }, {}], 2000, { delay: 200 });
        s.find('payasa').style.transformOrigin = '0px -60px';
        s.move(
          'payasa',
          [0.8, 0.75, 0.5, 0.45, 0].map((size) => ({ size })),
          2000,
          { delay: 300 },
        );
        s.later(900, () => s.draw('monkey-1', monkey({ l: 60, r: 60, m: 'scared' })));
        s.later(1100, () => s.draw('uma-1', uma({ l: 60, r: 60, m: 'scared' })));
        return 2600;
      },
    ],
  },
  {
    setup: (s) => {
      s.draw('monkey-1', monkey({ l: 20, r: 20, m: 'scared' }));
      s.draw('uma-1', uma({ l: 20, r: 90, m: 'scared' }));
    },
    beats: [
      (s) => {
        s.find('pot').style.transformOrigin = '0px -35px';
        s.move(
          'pot',
          [
            { y: -80, turn: 0 },
            { y: -80, turn: 130 },
            { y: -95, turn: 130 },
            { y: -80, turn: 130 },
            { y: 0, turn: 0 },
          ],
          1900,
        );
        s.later(1500, () => s.draw('elephant-1', elephant({ l: 30, r: 150, m: 'shut' })));
        s.move('gaja', [{ turn: 4 }, { turn: -4 }, {}], 900, { delay: 1500 });
        return 2400;
      },
      (s) => {
        s.draw('monkey-1', monkey({ l: 120, r: 120, m: 'sing' }));
        s.draw('uma-1', uma({ l: 120, r: 120, m: 'sing' }));
        s.draw('elephant-1', elephant({ l: 60, r: 120, m: 'sing' }));
        s.hop('monkey-1', 5, 24, 340);
        s.hop('uma-1', 5, 24, 360, 80);
        s.hop('gaja', 4, 16, 420, 120);
        return 2300;
      },
    ],
  },
];
