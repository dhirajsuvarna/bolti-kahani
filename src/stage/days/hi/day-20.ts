// अंडा किसका है?: the animation notes in stories/hi/day-20.json, turned into movement.
import { characters, el, ln } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import { away, enter, fromMiddle, glide, heartsRise, poses, shake, speak } from '../../effects';

const { uma, monkey, parrot } = characters;

export const day20: Choreography = [
  {
    setup: (s) => {
      away(s, -1, 'uma-1');
      s.draw('uma-1', uma());
      s.set('tuft-left', { x: 18 });
      s.set('tuft-right', { x: -18 });
      s.set('egg', { y: 8 });
    },
    beats: [
      (s) => {
        enter(s, ['uma-1'], -360, 1800);
        return 1900;
      },
      (s) => {
        s.add('glow', el(400, 362, 58, 58, '#fff6c8', 'opacity=".7"'), 'egg');
        s.find('glow').style.transformOrigin = '400px 362px';
        s.set('glow', { size: 0.2, o: 0 });
        s.move('tuft-left', [{ x: -22, turn: -28 }], 700);
        s.move('tuft-right', [{ x: 22, turn: 28 }], 700);
        s.move(
          'glow',
          [
            { size: 1.2, o: 1 },
            { size: 0.9, o: 0.6 },
            { size: 1.1, o: 0.9 },
          ],
          1900,
          { delay: 500 },
        );
        s.move('egg', [{ y: -12, turn: 6 }, { y: 0, turn: -6 }, { y: 0 }], 1000, { delay: 600 });
        s.later(700, () => s.draw('uma-1', uma({ l: 20, r: 75 })));
        s.move('uma-1', [{ x: 70, turn: 8 }], 900, { delay: 900 });
        return 2700;
      },
    ],
  },
  {
    setup: (s) => s.draw('monkey-1', monkey({ l: 30, r: 30, m: '' })),
    beats: [
      (s) => {
        speak(s, 'uma-1', uma, { l: 20, r: 95 }, 1800);
        s.move('egg', [{ x: 10, y: -8 }, {}, { x: 10, y: -8 }, {}], 1800);
        s.later(1000, () => s.draw('monkey-1', monkey({ l: 20, r: 145, m: '' })));
        return 2200;
      },
      (s) => {
        speak(s, 'monkey-1', monkey, { l: 110, r: 110 }, 1400);
        // He rolls about laughing.
        s.move('monkey-1', [{ x: 30, turn: 16 }, { x: -20, turn: -16 }, { x: 30, turn: 16 }, {}], 1400);
        s.later(1450, () => s.draw('monkey-1', monkey({ l: 150, r: 150, k: 1, m: 'sing' })));
        s.move(
          'monkey-1',
          [{ x: 60, y: -70, turn: 90 }, { x: 60, y: -40, turn: 180 }, { x: 30, y: -70, turn: 270 }, { turn: 360 }],
          1300,
          { delay: 1450 },
        );
        s.later(2800, () => s.draw('monkey-1', monkey({ l: 60, r: 60 })));
        return 3100;
      },
    ],
  },
  {
    setup: (s) => {
      fromMiddle(s, 'thought-bubble-1');
      s.hide('thought-bubble-1');
      s.set('crow-1', { x: 60 });
    },
    beats: [
      (s) => {
        speak(s, 'uma-1', uma, { l: 20, r: 95 }, 1300);
        s.move('crow-1', [{ x: 40, y: -26 }, { x: 25 }, { x: 10, y: -26 }, {}], 1000, { delay: 600 });
        s.move('crow-1', [{ turn: -14 }, { turn: -14 }, {}], 700, { delay: 1650 });
        return 2500;
      },
      (s) => {
        s.move('crow-1', [{ turn: 12 }, { turn: -12 }, { turn: 12 }, { turn: -12 }, {}], 1200);
        s.pop('thought-bubble-1', 1100);
        s.move('blue-egg', [{ size: 1.2 }, {}, { size: 1.2 }, {}], 1100, { delay: 1800 });
        s.later(1800, () => s.draw('uma-1', uma({ l: 20, r: 95, m: '' })));
        return 3100;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('low-sun', { y: -40 });
      s.hide('cap');
      s.set('egg', { y: 42 });
      s.add('dusk', '<rect x="-2400" y="-2400" width="5600" height="2810" fill="#5a3a7a"/>');
      s.set('dusk', { o: 0 });
      s.set('monkey-1', { x: 130 });
      s.draw('monkey-1', monkey({ l: 20, r: 20, m: '' }));
    },
    beats: [
      (s) => {
        s.move('low-sun', [{ y: 70 }], 1900);
        s.move('dusk', [{ o: 0.12 }], 1900);
        s.add('wind', ln('M60 120H260q24 0 24 -20t-20 -16M0 210H190M110 275H350q22 0 22 20t-18 14', '#fff', 7));
        s.set('wind', { x: -300, o: 0 });
        s.move(
          'wind',
          [
            { x: 0, o: 1 },
            { x: 260, o: 1 },
            { x: 560, o: 0 },
          ],
          1800,
        );
        s.later(700, () => s.draw('uma-1', uma({ l: 45, r: 45, m: 'scared' })));
        s.later(700, () => shake(s, 'uma-1', 1100, 2));
        return 2100;
      },
      (s) => {
        s.draw('uma-1', uma({ l: 20, r: 75 }));
        // The cap slides in front, and the egg hops inside.
        s.set('cap', { x: -130, y: -60, size: 0.7, o: 0 });
        s.move('cap', [{ x: -60, y: -60, size: 0.9, o: 1 }, { o: 1 }], 800);
        s.move('egg', [{ y: -60 }, { y: 4 }], 800, { delay: 750 });
        s.move('cap', [{ sy: 0.92, o: 1 }, { o: 1 }], 350, { delay: 1550 });
        s.later(1500, () => s.walk('monkey-1', 0, 800));
        s.later(2300, () => s.draw('monkey-1', monkey({ l: 80, r: 20, m: 'shut' })));
        s.move('monkey-1', [{ sy: 0.86, turn: -5 }], 500, { delay: 2350 });
        heartsRise(s, 'hearts', 420, 230, 2, 2200);
        return 3600;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide('crack', 'peek');
      s.set('monkey-1', { sy: 0.9, turn: -4 });
    },
    beats: [
      (s) => {
        s.move('egg', [{ turn: 7 }, { turn: -7 }, {}, {}, { turn: 8 }, { turn: -8 }, { turn: 5 }, {}], 1900);
        s.show('crack', 120, 1100);
        s.later(900, () => s.draw('monkey-1', monkey({ l: 60, r: 60, m: 'scared' })));
        s.move('monkey-1', [{ y: -20 }, {}], 450, { delay: 900 });
        s.later(1300, () => s.draw('uma-1', uma({ l: 70, r: 70, m: 'scared' })));
        return 2300;
      },
      (s) => {
        // The beak comes first, and then two eyes that blink.
        s.set('eyes', { o: 0 });
        s.show('peek', 150);
        s.set('beak', { y: 20, o: 0 });
        s.move('beak', [{ y: -8, o: 1 }, { o: 1 }, { y: -6, o: 1 }, { o: 1 }], 1000);
        s.move('egg', [{ y: -8 }, {}], 400);
        s.move('eyes', [{ o: 1 }, { o: 1 }], 250, { delay: 1200 });
        s.find('eyes').style.transformOrigin = '0px -4px';
        s.move('eyes', [{ sy: 0.1, o: 1 }, { o: 1 }, { o: 1 }, { sy: 0.1, o: 1 }, { o: 1 }], 1000, { delay: 1600 });
        s.later(1400, () => s.draw('uma-1', uma({ l: 120, r: 120 })));
        s.later(1400, () => s.draw('monkey-1', monkey({ l: 110, r: 110 })));
        return 2900;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('parrot-1', { x: 500, y: -330 });
      s.draw('parrot-1', parrot(1));
      s.draw('uma-1', uma({ l: 60, r: 60 }));
      s.draw('monkey-1', monkey({ l: 60, r: 60 }));
      s.set('chick', { x: -25, y: 4, size: 0.5 });
      // He begins behind the broken shell.
      s.svg.insertBefore(s.find('chick').parentElement!, s.find('shells').parentElement);
    },
    beats: [
      (s) => {
        s.move('chick', [{ x: -20, y: -70, size: 1.1 }, {}, { y: -26 }, {}, { y: -26 }, {}], 1700);
        s.move('shells', [{ sy: 0.9 }, {}], 500);
        s.later(500, () => s.draw('uma-1', uma({ l: 130, r: 130 })));
        s.later(700, () => s.draw('monkey-1', monkey({ l: 120, r: 120 })));
        s.hop('monkey-1', 2, 22, 400, 800);
        return 2100;
      },
      (s) => {
        glide(s, 'parrot-1', [{ x: 420, y: -310 }, { x: 180, y: -170 }, { x: 40, y: -40 }, {}], 1700);
        s.later(1750, () => s.draw('parrot-1', parrot()));
        s.later(1800, () => s.svg.append(s.find('chick').parentElement!, s.find('parrot-1').parentElement!));
        // He snuggles in, and only his head is left showing under her wing.
        s.move('chick', [{ x: 30, y: -14 }, { x: 62 }], 700, { delay: 1900 });
        s.move('parrot-1', [{ turn: -5, sy: 0.95 }, { turn: 4 }, { turn: -5, sy: 0.95 }, {}], 1700, { delay: 2500 });
        heartsRise(s, 'hearts', 430, 210, 4, 2400);
        poses(s, 'uma-1', uma, [[2500, { l: 60, r: 60 }]]);
        return 4300;
      },
    ],
  },
];
