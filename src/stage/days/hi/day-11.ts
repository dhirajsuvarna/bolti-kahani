// कृषक और मृग: the animation notes in stories/hi/day-11.json, turned into movement.
import { characters, el } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import { away, chew, enter, heartsRise, poses, shake, speak } from '../../effects';

const { farmer, deer } = characters;
const ROW = [1, 2, 3, 4, 5].map((i) => `radish-${i}`);
const ALL = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => `radish-${i}`);

export const day11: Choreography = [
  {
    setup: (s) => {
      away(s, -1, 'farmer-1', 'hoe');
      s.hide(...ROW);
    },
    beats: [
      (s) => {
        enter(s, ['farmer-1', 'hoe'], -420, 1700);
        return 1800;
      },
      (s) => {
        // He digs, and the radishes come up in a row.
        poses(
          s,
          'farmer-1',
          farmer,
          Array.from({ length: 9 }, (_, i) => [i * 260, { l: 20, r: i % 2 ? 60 : 110 }]),
        );
        s.move(
          'hoe',
          [0, 1, 2, 3].flatMap(() => [{ y: -46, turn: -28 }, {}]),
          2080,
        );
        ROW.forEach((r, i) => s.pop(r, 350 + i * 380));
        return 2900;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('moonrise', { y: 230 });
      s.add('evening', '<rect x="-2400" y="-2400" width="5600" height="2810" fill="#ffb070"/>');
      s.set('evening', { o: 0.45 });
      s.draw('deer-1', deer({ l: 30, r: 30, m: '' }));
      away(s, -1, 'deer-1');
    },
    beats: [
      (s) => {
        s.move('evening', [{ o: 0 }], 1500);
        s.move('moonrise', [{}], 1800, { easing: 'ease-out' });
        return 1900;
      },
      (s) => {
        // He stops half way to look around.
        s.set('deer-1', { x: -460 });
        s.walk('deer-1', -200, 1000);
        s.move('deer-1', [{ x: -200, turn: -5 }, { x: -200, turn: 5 }, { x: -200 }], 500, { delay: 1000 });
        s.later(1500, () => s.walk('deer-1', 20, 900));
        return 2500;
      },
      (s) => {
        ROW.forEach((r, i) => {
          s.move('deer-1', [{ x: 60 + i * 74 }], 260, { delay: i * 520 });
          s.move(
            r,
            [
              { y: -70, o: 1 },
              { y: -110, size: 0.2, o: 0 },
            ],
            400,
            { delay: 160 + i * 520 },
          );
        });
        chew(s, 'deer-1', deer, { l: 60, r: 60 }, 2700);
        s.later(2750, () => s.draw('deer-1', deer({ l: 40, r: 40, m: 'shut' })));
        s.move(
          'deer-1',
          [
            { x: 356, sx: 1.25 },
            { x: 356, sx: 1.15 },
            { x: 356, sx: 1.2 },
          ],
          700,
          { delay: 2750 },
        );
        return 3600;
      },
    ],
  },
  {
    setup: (s) => {
      away(s, -1, 'farmer-1');
      s.draw('farmer-1', farmer({ l: 25, r: 25 }));
    },
    beats: [
      (s) => {
        enter(s, ['farmer-1'], -420, 1800);
        return 1900;
      },
      (s) => {
        poses(s, 'farmer-1', farmer, [
          [0, { l: 20, r: 95 }],
          [600, { l: 125, r: 125 }],
          [900, { l: 105, r: 105 }],
          [1200, { l: 125, r: 125 }],
        ]);
        s.hop('farmer-1', 2, 24, 380, 550);
        return 1900;
      },
    ],
  },
  {
    setup: (s) => {
      // Only the tips of his antlers would show above the hay.
      s.set('deer-1', { x: 30, y: 4, size: 0.85 });
      s.draw('farmer-1', farmer({ l: 25, r: 25 }));
    },
    beats: [
      (s) => {
        s.move(
          'deer-1',
          [
            { x: 20, y: 5, turn: -8 },
            { x: 20, y: 5, turn: -8 },
            { x: 30, y: 25 },
            { x: 15, y: 5, turn: -8 },
          ],
          1700,
        );
        s.later(700, () => s.draw('farmer-1', farmer({ l: 20, r: 95 })));
        return 1900;
      },
      (s) => {
        s.move('deer-1', [{ x: -90, y: -20 }, { x: -140 }], 800);
        s.later(820, () => shake(s, 'deer-1', 1100, 2.5, 0, { x: -140 }));
        return 2000;
      },
      (s) => {
        speak(s, 'deer-1', deer, { l: 40, r: 40, m: 'sad' }, 1600);
        s.move(
          'deer-1',
          [
            { x: -140, turn: -14, sy: 0.94 },
            { x: -140, turn: -14, sy: 0.94 },
            { x: -140, turn: -5 },
          ],
          1700,
        );
        s.later(900, () => s.draw('farmer-1', farmer({ l: 20, r: 40 })));
        return 2000;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('farmer-1', { x: -110 });
      s.draw('farmer-1', farmer({ l: 25, r: 25 }));
      s.draw('deer-1', deer({ l: 15, r: 15, m: 'sad' }));
    },
    beats: [
      (s) => {
        s.walk('farmer-1', 0, 1000);
        heartsRise(s, 'hearts', 330, 130, 3, 700);
        return 2200;
      },
      (s) => {
        poses(
          s,
          'farmer-1',
          farmer,
          Array.from({ length: 9 }, (_, i) => [i * 220, { l: 20, r: i % 2 ? 112 : 132 }]),
        );
        s.later(700, () => s.draw('deer-1', deer({ l: 15, r: 15, m: '' })));
        s.later(1500, () => s.draw('deer-1', deer({ l: 40, r: 40 })));
        s.move('deer-1', [{ turn: -4 }, { turn: 2 }, { turn: -4 }, {}], 1900, { delay: 200 });
        heartsRise(s, 'hearts-2', 470, 130, 2, 1300);
        return 2600;
      },
    ],
  },
  {
    setup: (s) => {
      away(s, -1, 'farmer-1', 'deer-1', 'pot');
      s.hide(...ALL);
      s.draw('farmer-1', farmer({ l: 20, r: 25 }));
    },
    beats: [
      (s) => {
        enter(s, ['farmer-1', 'deer-1'], -420, 1900);
        return 2000;
      },
      (s) => {
        s.set('pot', { x: 0, y: -14, size: 0, o: 0 });
        s.move('pot', [{ size: 1.1, o: 1 }, { o: 1 }], 400);
        s.move('pot', [{ turn: 65, o: 1 }, { turn: 65, o: 1 }, { o: 1 }], 1900, { delay: 500 });
        s.add(
          'drops',
          Array.from({ length: 12 }, (_, i) => `<g>${el(430 + (i % 4) * 12, 275, 5, 8, '#5bb8e8')}</g>`).join(''),
        );
        s.findAll('[id="drops"] > g').forEach((d, i) => {
          s.set(d, { o: 0 });
          s.move(
            d,
            [
              { x: 8 + (i % 5) * 20, y: 20, o: 1 },
              { x: 20 + (i % 5) * 46, y: 100, o: 0 },
            ],
            520,
            { delay: 900 + i * 85 },
          );
        });
        return 2600;
      },
      (s) => {
        ALL.forEach((r, i) => s.pop(r, i * 190));
        s.fade('pot', 200, 1000);
        s.dance('deer-1', deer, 2600, 1100);
        poses(
          s,
          'farmer-1',
          farmer,
          Array.from({ length: 11 }, (_, i) => [1100 + i * 250, i % 2 ? { l: 150, r: 110 } : { l: 110, r: 150 }]),
        );
        s.hop('farmer-1', 5, 20, 520, 1100);
        return 3900;
      },
    ],
  },
];
