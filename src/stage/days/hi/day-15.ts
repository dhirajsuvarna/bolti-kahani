// मैले पैर: the animation notes in stories/hi/day-15.json, turned into movement.
import { characters } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import { heartsRise, poses, shake, speak } from '../../effects';
import type { Scene } from '../../scene';

const { uma, nani, deer, bull, mynah } = characters;

const sparkle = (s: Scene, delay = 0) => {
  s.set('sparks', { size: 0.4, o: 0 });
  s.move('sparks', [{ size: 1.3, o: 1 }, { size: 0.8, o: 0.4 }, { size: 1.2, o: 1 }, { o: 0 }], 1700, { delay });
};
/** Footprints appear one at a time, as if someone were walking. */
const walkOn = (s: Scene, count: number, every = 330) =>
  Array.from({ length: count }, (_, i) => `print-${i + 1}`).forEach((p, i) => {
    s.set(p, { o: 0 });
    s.move(p, [{ o: 1 }], 160, { delay: i * every });
  });
const look = (s: Scene, delay = 0) => {
  s.move('glass', [{ x: 30, y: 40 }, { x: 46, y: 62 }, { x: 20, y: 62 }, {}], 1700, { delay });
  s.move('uma-1', [{ turn: 7 }, { turn: 7 }, {}], 1700, { delay });
};
/** Someone shows one foot, then the other. */
const showFeet = (s: Scene, who: string, delay = 0) =>
  s.move(who, [{ turn: -9, x: -6 }, { turn: -9, x: -6 }, {}, { turn: 9, x: 6 }, { turn: 9, x: 6 }, {}], 1800, {
    delay,
  });

export const day15: Choreography = [
  {
    setup: (s) => s.hide('sparks'),
    beats: [
      (s) => {
        s.findAll('[id="drops"] > ellipse').forEach((d, i) =>
          s.move(
            d,
            [
              { y: 10, o: 1 },
              { y: 36, o: 0 },
            ],
            1200,
            { delay: i * 160 },
          ),
        );
        return 2000;
      },
      (s) => {
        poses(
          s,
          'nani-1',
          nani,
          Array.from({ length: 9 }, (_, i) => [i * 260, { l: 20, r: i % 2 ? 58 : 80 }]),
        );
        s.move(
          'broom',
          [1, 0, 1, 0, 1, 0, 1, 0].map((k) => ({ x: k * 26, turn: k * -16 })),
          2200,
        );
        sparkle(s, 1300);
        return 3000;
      },
    ],
  },
  {
    setup: (s) => {
      for (let i = 1; i <= 5; i++) s.hide(`print-${i}`);
      s.draw('nani-1', nani({ l: 20, r: 20 }));
      s.draw('uma-1', uma());
    },
    beats: [
      (s) => {
        walkOn(s, 5);
        s.later(1000, () => s.draw('nani-1', nani({ l: 100, r: 100, m: 'scared' })));
        s.later(1000, () => s.hop('nani-1', 1, 20, 380));
        return 2000;
      },
      (s) => {
        speak(s, 'nani-1', nani, { l: 50, r: 50, m: '' }, 2000);
        s.later(1100, () => s.draw('uma-1', uma({ l: 20, r: 130, m: '' })));
        s.move('uma-1', [{ turn: -5 }, { turn: 5 }, {}], 1100, { delay: 1100 });
        return 2500;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide('sparks');
      s.draw('deer-1', deer({ l: 30, r: 30, m: '' }));
    },
    beats: [
      (s) => {
        look(s);
        showFeet(s, 'deer-1', 200);
        return 2200;
      },
      (s) => {
        sparkle(s);
        s.draw('deer-1', deer({ l: 110, r: 110 }));
        s.hop('deer-1', 2, 24, 400);
        s.later(600, () => s.draw('uma-1', uma({ l: 20, r: 90, m: '' })));
        return 1900;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide('sparks');
      s.draw('bull-1', bull({ l: 30, r: 30, m: '' }));
    },
    beats: [
      (s) => {
        look(s);
        showFeet(s, 'bull-1', 200);
        return 2200;
      },
      (s) => {
        sparkle(s);
        s.draw('bull-1', bull({ l: 110, r: 110 }));
        s.hop('bull-1', 2, 22, 400);
        return 1900;
      },
      (s) => {
        s.fade('glass', 200);
        speak(s, 'uma-1', uma, { l: 20, r: 150, m: '' }, 1500);
        s.move('uma-1', [{ turn: -5 }, { turn: 5 }, { turn: -5 }, {}], 1700);
        s.later(500, () => s.draw('bull-1', bull({ l: 75, r: 75, m: '' })));
        return 2000;
      },
    ],
  },
  {
    setup: (s) => {
      s.draw('uma-1', uma({ l: 20, r: 60, m: '' }));
      s.set('mynah-1', { x: 130, y: -215, size: 0.7 });
    },
    beats: [
      (s) => {
        s.draw('mynah-1', mynah(1));
        s.move('mynah-1', [{ x: 90, y: -120, size: 0.85 }, { x: 20, y: -50 }, {}], 1200);
        s.later(1250, () => s.draw('mynah-1', mynah()));
        // She pecks towards Uma's feet.
        s.move('mynah-1', [{ x: -20, turn: -14 }, {}, { x: -20, turn: -14 }, {}], 1200, { delay: 1400 });
        return 2800;
      },
      (s) => {
        s.draw('uma-1', uma({ l: 20, r: 20, m: 'scared' }));
        for (const w of ['uma-1', 'mud']) s.move(w, [{ turn: -8 }, { turn: -8 }, { turn: 8 }, { turn: 8 }, {}], 1600);
        s.later(1600, () => s.draw('uma-1', uma({ l: 120, r: 120, m: 'scared' })));
        for (const w of ['uma-1', 'mud']) s.later(1600, () => s.hop(w, 1, 30, 420));
        return 2500;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide('sparks', 'bananas-1');
      s.draw('nani-1', nani({ l: 50, r: 50, m: '' }));
    },
    beats: [
      (s) => {
        speak(s, 'uma-1', uma, { l: 145, r: 145, m: '' }, 1000);
        for (const w of ['uma-1', 'mud']) s.move(w, [{ turn: 8 }, { turn: 8 }, {}], 1300);
        s.later(900, () => s.draw('nani-1', nani({ l: 25, r: 25 })));
        return 1600;
      },
      (s) => {
        s.draw('uma-1', uma({ l: 20, r: 30, m: '' }));
        shake(s, 'mud', 800, 2);
        s.fade('mud', 500, 500);
        // Then she follows the footprints across the room, and back.
        s.later(1100, () => s.walk('uma-1', 250, 1300));
        ['print-3', 'print-2', 'print-1'].forEach((p, i) => s.fade(p, 250, 1350 + i * 420));
        s.later(2500, () => s.walk('uma-1', 60, 800));
        sparkle(s, 2400);
        return 3700;
      },
      (s) => {
        s.draw('nani-1', nani({ l: 88, r: 25 }));
        s.draw('uma-1', uma({ l: 20, r: 90 }));
        s.set('bananas-1', { o: 0 });
        s.move('bananas-1', [{ o: 1 }, { x: -90, y: -20, o: 1 }, { x: -175, y: 18, o: 1 }], 1300);
        heartsRise(s, 'hearts', 470, 140, 4, 900);
        s.later(1500, () => s.draw('uma-1', uma({ l: 130, r: 90 })));
        return 2900;
      },
    ],
  },
];
