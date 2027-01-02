// भूखा मृग: the animation notes in stories/hi/day-10.json, turned into movement.
import { at, characters } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import { away, chew, enter, fromMiddle, heartsRise, poses, shake, speak } from '../../effects';

const { uma, amrita, deer } = characters;

export const day10: Choreography = [
  {
    setup: (s) => {
      s.hide('flower-7');
      s.draw('amrita-1', amrita());
      s.add('friend', at(200, 386, 1.05, `<g id="guest">${uma()}</g>`));
      away(s, -1, 'guest');
    },
    beats: [
      (s) => {
        enter(s, ['guest'], -330, 1100);
        for (let i = 0; i < 7; i++)
          s.later(900 + i * 200, () => {
            s.draw('guest', uma({ l: 20, r: i % 2 ? 120 : 155 }));
            s.draw('amrita-1', amrita({ l: i % 2 ? 155 : 120, r: 20 }));
          });
        heartsRise(s, 'hearts', 265, 130, 2, 1100);
        return 2600;
      },
      (s) => {
        // Two flowers leave the ground and come to her hand.
        s.draw('guest', uma());
        s.draw('amrita-1', amrita({ l: 20, r: 60 }));
        s.move('amrita-1', [{ turn: 8 }, {}, { turn: 8 }, {}], 2100);
        s.move(
          'flower-3',
          [
            { x: -20, y: -40 },
            { x: -80, y: -66, turn: -10 },
          ],
          800,
          { delay: 300 },
        );
        s.move(
          'flower-4',
          [
            { x: -70, y: -50 },
            { x: -150, y: -78, turn: 14 },
          ],
          900,
          { delay: 1200 },
        );
        s.later(700, () => s.draw('amrita-1', amrita({ l: 20, r: 92 })));
        return 2500;
      },
    ],
  },
  {
    setup: (s) => {
      fromMiddle(s, 'thought-bubble-1');
      s.hide('thought-bubble-1');
      s.draw('deer-1', deer({ l: 20, r: 20, m: '' }));
      away(s, 1, 'deer-1');
    },
    beats: [
      (s) => {
        enter(s, ['deer-1'], 560, 1900);
        return 2000;
      },
      (s) => {
        poses(s, 'deer-1', deer, [
          [0, { l: 10, r: 30, m: 'sad' }],
          [350, { l: 30, r: 10, m: 'sad' }],
          [700, { l: 10, r: 30, m: 'sad' }],
          [1050, { l: 20, r: 20, m: 'sad' }],
        ]);
        shake(s, 'deer-1', 1100, 2);
        s.pop('thought-bubble-1', 900);
        s.move('grass-1', [{ size: 1.25 }, {}, { size: 1.25 }, {}], 1000, { delay: 1500 });
        return 2700;
      },
    ],
  },
  {
    setup: (s) => {
      s.draw('amrita-1', amrita({ l: 20, r: 92 }));
      s.draw('deer-1', deer({ l: 20, r: 20, m: '' }));
      // The flower is still in her hand.
      s.set('flower-3', { x: -212, y: 64 });
    },
    beats: [
      (s) => {
        s.move('deer-1', [{ x: -110, turn: -6 }, { x: -110, turn: -6 }, { x: -110, turn: -6 }, {}], 2400);
        s.move(
          'flower-3',
          [
            { x: -140, y: 10, turn: 30 },
            { x: -140, y: 0, size: 0.2, o: 0 },
          ],
          900,
          { delay: 500 },
        );
        chew(s, 'deer-1', deer, { l: 30, r: 30 }, 1300, 700);
        s.later(2050, () => s.draw('deer-1', deer({ l: 20, r: 20 })));
        return 2500;
      },
      (s) => {
        speak(s, 'amrita-1', amrita, { l: 120, r: 120, m: 'scared' }, 1200);
        s.hop('amrita-1', 1, 28, 400);
        s.later(800, () => s.draw('deer-1', deer({ l: 20, r: 20, m: 'scared' })));
        return 1700;
      },
    ],
  },
  {
    setup: (s) => {
      s.draw('deer-1', deer({ l: 20, r: 20, m: '' }));
      s.draw('amrita-1', amrita({ l: 50, r: 50, m: 'scared' }));
    },
    beats: [
      (s) => {
        s.later(300, () => s.draw('deer-1', deer({ l: 12, r: 12, m: 'sad' })));
        s.move('deer-1', [{ sy: 0.94, turn: -5 }], 1100);
        return 1400;
      },
      (s) => {
        speak(s, 'deer-1', deer, { l: 40, r: 40, m: 'sad' }, 2200);
        s.move('deer-1', [{ sy: 0.92, turn: -12 }, { turn: -3 }, { sy: 0.92, turn: -12 }, { turn: -3 }], 2200);
        s.later(1300, () => s.draw('amrita-1', amrita({ l: 20, r: 70, m: '' })));
        heartsRise(s, 'hearts', 300, 170, 1, 1900);
        return 2900;
      },
    ],
  },
  {
    setup: (s) => {
      away(s, -1, 'amrita-1', 'grass-1');
      s.draw('deer-1', deer({ l: 20, r: 20, m: '' }));
    },
    beats: [
      (s) => {
        enter(s, ['amrita-1', 'grass-1'], -460, 1800);
        s.later(1300, () => s.draw('deer-1', deer({ l: 90, r: 30 })));
        return 2000;
      },
      (s) => {
        speak(s, 'amrita-1', amrita, { l: 20, r: 90 }, 900);
        s.walk('deer-1', -75, 700, 500);
        chew(s, 'deer-1', deer, { l: 80, r: 30 }, 1600, 1250);
        s.move(
          'grass-1',
          [
            { x: 30, size: 0.8 },
            { x: 40, size: 0.55 },
            { x: 60, size: 0.1, o: 0 },
          ],
          1600,
          { delay: 1250 },
        );
        s.later(2900, () => s.draw('deer-1', deer({ l: 60, r: 60 })));
        return 3200;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('deer-1', { y: 30 });
      s.set('amrita-1', { y: 17 });
      s.set('uma-1', { y: 17 });
      s.draw('deer-1', deer({ l: 20, r: 20, m: '' }));
      s.draw('amrita-1', amrita());
      s.draw('uma-1', uma());
    },
    beats: [
      (s) => {
        s.draw('deer-1', deer({ l: 60, r: 60 }));
        s.move('deer-1', [{ y: 30, turn: 4 }, { y: 30, turn: -4 }, { y: 30 }], 1100);
        heartsRise(s, 'hearts', 400, 130, 2);
        return 1300;
      },
      (s) => {
        s.draw('deer-1', deer({ l: 150, r: 150, k: 1 }));
        s.hop('deer-1', 3, 85, 560);
        return 1800;
      },
      (s) => {
        s.draw('amrita-1', amrita({ l: 150, r: 120, k: 1 }));
        s.hop('amrita-1', 3, 65, 500);
        return 1600;
      },
      (s) => {
        s.draw('uma-1', uma({ l: 120, r: 150, k: 1 }));
        s.hop('uma-1', 4, 65, 500);
        s.hop('deer-1', 4, 70, 500, 120);
        s.hop('amrita-1', 4, 60, 500, 240);
        heartsRise(s, 'hearts-2', 400, 120, 4, 200);
        return 2500;
      },
    ],
  },
];
