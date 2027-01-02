// साँप या पूँछ?: the animation notes in stories/hi/day-21.json, turned into movement.
import { at, characters, ln } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import { away, enter, heartsRise, poses, shake, speak } from '../../effects';
import type { Scene } from '../../scene';

const { uma, amrita, monkey, tiger } = characters;

const wriggle = (s: Scene, ms: number, delay = 0) =>
  s.move('tail', [{ sy: 1.3, x: -8 }, { sy: 0.7 }, { sy: 1.3, x: -8 }, { sy: 0.7 }, {}], ms, { delay });
const rustle = (s: Scene, ms = 700, delay = 0) =>
  s.move(
    'grass',
    [5, -5, 4, -4, 2, 0].map((skew) => ({ skew })),
    ms,
    { delay },
  );
const scared = (s: Scene, delay = 0) => {
  poses(s, 'amrita-1', amrita, [[delay, { l: 100, r: 100, m: 'scared' }]]);
  poses(s, 'uma-1', uma, [[delay, { l: 60, r: 60, m: 'scared' }]]);
};

export const day21: Choreography = [
  {
    setup: (s) => {
      away(s, -1, 'uma-1', 'amrita-1');
      s.hide('breeze');
    },
    beats: [
      (s) => {
        enter(s, ['uma-1', 'amrita-1'], -460, 2200);
        return 2300;
      },
      (s) => {
        s.show('breeze', 300);
        s.findAll('[id="breeze"] > g').forEach((leaf, i) => {
          s.set(leaf, { y: -40 });
          s.move(
            leaf,
            [
              { x: -30, y: 40, turn: 10 },
              { x: 20, y: 110, turn: -10 },
              { x: -20, y: 190 + i * 10, turn: 12 },
            ],
            2300,
            { delay: i * 150 },
          );
        });
        s.move('shade', [{ x: 14 }, { x: -14 }, {}], 2300);
        poses(s, 'uma-1', uma, [
          [400, { l: 60, r: 60, m: 'shut' }],
          [1900, { l: 30, r: 60 }],
        ]);
        poses(s, 'amrita-1', amrita, [
          [500, { l: 60, r: 60, m: 'shut' }],
          [2000, { l: 60, r: 30 }],
        ]);
        return 2600;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('tail', { x: 100, o: 0 });
      s.draw('uma-1', uma());
      s.draw('amrita-1', amrita());
    },
    beats: [
      (s) => {
        rustle(s, 900);
        s.move(
          'tail',
          [{ x: 90, sy: 1.2, o: 1 }, { x: 110, sy: 0.8, o: 1 }, { x: 20, sy: 1.2, o: 1 }, { o: 1 }],
          1500,
          { delay: 500 },
        );
        s.later(1300, () => s.draw('uma-1', uma({ l: 20, r: 95, m: 'scared' })));
        return 2200;
      },
      (s) => {
        speak(s, 'amrita-1', amrita, { l: 100, r: 100, m: 'scared' }, 1500);
        s.hop('amrita-1', 1, 34, 420);
        s.later(450, () => shake(s, 'amrita-1', 1500, 2.5));
        wriggle(s, 1900);
        s.later(600, () => s.draw('uma-1', uma({ l: 90, r: 60, m: 'scared' })));
        return 2200;
      },
    ],
  },
  {
    setup: (s) => {
      // A branch for him to swing from.
      s.add('bough', ln('M-40 72Q200 42 470 62', '#7a4a2a', 17), 'monkey-1');
      s.set('monkey-1', { y: -190, size: 0.8 });
      s.draw('monkey-1', monkey({ l: 165, r: 165 }));
      scared(s);
    },
    beats: [
      (s) => {
        s.find('monkey-1').style.transformOrigin = '0px 0px';
        s.move(
          'monkey-1',
          [
            { x: 20, y: -188, size: 0.8, turn: 8 },
            { x: -20, y: -188, size: 0.8, turn: -8 },
            { y: -188, size: 0.8 },
            { y: -120 },
            { sy: 0.88 },
            {},
          ],
          1700,
        );
        s.later(1400, () => s.draw('monkey-1', monkey({ l: 60, r: 60 })));
        return 1900;
      },
      (s) => {
        speak(s, 'monkey-1', monkey, { l: 60, r: 60 }, 1100);
        s.move('monkey-1', [{ sx: 1.15, sy: 1.04 }, { sx: 1.15, sy: 1.04 }, {}], 1200);
        speak(s, 'monkey-1', monkey, { l: 20, r: 92 }, 1400, 1250);
        s.later(1500, () => s.draw('uma-1', uma({ l: 20, r: 40, m: '' })));
        wriggle(s, 1200, 1400);
        return 3000;
      },
    ],
  },
  {
    setup: (s) => s.draw('monkey-1', monkey({ l: 30, r: 88, m: '' })),
    beats: [
      (s) => {
        // He pulls, slips, and pulls again.
        const pull = [
          { x: -26, turn: -10 },
          { x: -34, turn: -14 },
          { x: 10, turn: 8 },
          { x: -30, turn: -12 },
          { x: -44, turn: -16 },
          {},
        ];
        s.draw('monkey-1', monkey({ l: 75, r: 88, m: 'shut', k: 1 }));
        s.move('monkey-1', pull, 2300);
        s.move(
          'tail',
          pull.map(({ x = 0 }) => ({ x, sx: 1 - x / 400 })),
          2300,
        );
        rustle(s, 2200, 200);
        return 2400;
      },
      (s) => {
        s.add('cry', at(650, 250, 1, `<g id="burst">${ln('M-70 -60l-34 -28M0 -92v-42M70 -60l34 -28', '#fff', 9)}</g>`));
        s.set('burst', { size: 0.5, o: 0 });
        s.move('burst', [{ size: 1.15, o: 1 }, { o: 1 }, { size: 1.2, o: 0 }], 1200);
        rustle(s, 1000);
        s.move('tail', [{ y: -14, sy: 1.5 }, { sy: 0.7 }, { sy: 1.2 }, {}], 900);
        s.draw('monkey-1', monkey({ l: 75, r: 88, m: 'scared' }));
        s.hop('monkey-1', 1, 26, 380);
        s.hop('uma-1', 1, 22, 380, 100);
        s.hop('amrita-1', 1, 22, 380, 150);
        return 2200;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('tiger-1', { y: 250 });
      // The grass hides all of him at first.
      s.set('grass', { x: -40, size: 1.45 });
      s.draw('tiger-1', tiger({ l: 100, r: 30, m: 'shut' }));
    },
    beats: [
      (s) => {
        rustle(s, 500);
        s.move('tiger-1', [{ y: 120 }, { y: 120 }, { y: -16 }, {}], 1700, { delay: 200 });
        s.move('grass', [{ x: 0, size: 1.1 }, {}], 900, { delay: 900 });
        s.later(1500, () => s.draw('tiger-1', tiger({ l: 100, r: 30, m: '' })));
        wriggle(s, 900, 1900);
        return 2900;
      },
      (s) => {
        s.draw('monkey-1', monkey({ l: 75, r: 88, m: 'sing' }));
        s.move(
          'monkey-1',
          [3, -3, 3, -3, 3, -3, 3, 0].map((turn) => ({ turn })),
          1500,
          { delay: 300 },
        );
        s.move('tail', [{ x: -4, y: 30 }], 400, { delay: 1500 });
        s.later(1500, () => s.draw('monkey-1', monkey({ l: 30, r: 30, m: 'scared' })));
        s.later(700, () => s.draw('uma-1', uma({ l: 60, r: 60 })));
        s.later(900, () => s.draw('amrita-1', amrita({ l: 40, r: 40, m: '' })));
        return 2400;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('low-sun', { y: -50 });
      s.add('dusk', '<rect x="-2400" y="-2400" width="5600" height="2810" fill="#8a2f4a"/>');
      s.set('dusk', { o: 0 });
      s.draw('monkey-1', monkey({ l: 30, r: 30, m: 'scared' }));
    },
    beats: [
      (s) => {
        speak(s, 'tiger-1', tiger, { l: 60, r: 60 }, 1100);
        // A long stretch.
        s.later(1200, () => s.draw('tiger-1', tiger({ l: 155, r: 155, m: 'sing' })));
        s.move('tiger-1', [{ sy: 1.1 }, { sy: 1.1 }, {}], 900, { delay: 1200 });
        speak(s, 'tiger-1', tiger, { l: 110, r: 110 }, 1000, 2200);
        s.later(1500, () => s.draw('monkey-1', monkey({ l: 60, r: 60 })));
        s.later(2600, () => {
          s.draw('uma-1', uma({ l: 130, r: 130 }));
          s.draw('amrita-1', amrita({ l: 130, r: 130 }));
          s.draw('monkey-1', monkey({ l: 130, r: 130 }));
        });
        return 3500;
      },
      (s) => {
        s.move('low-sun', [{ y: 90 }], 4200);
        s.move('dusk', [{ o: 0.14 }], 4200);
        // The tiger covers his eyes while the others hide behind the bushes, then they pop up.
        s.draw('tiger-1', tiger({ l: 150, r: 150, m: 'shut' }));
        s.move(
          'amrita-1',
          [
            { x: -30, y: -30 },
            { x: -40, y: 70 },
            { x: -40, y: 70 },
            { x: -40, y: 70 },
            { x: -40, y: -20 },
            { x: -40, y: 6 },
          ],
          3000,
        );
        s.move(
          'uma-1',
          [
            { x: 120, y: -30 },
            { x: 390, y: 0 },
            { x: 430, y: 70 },
            { x: 430, y: 70 },
            { x: 430, y: 70 },
            { x: 430, y: -10 },
            { x: 430, y: 6 },
          ],
          3300,
        );
        s.move(
          'monkey-1',
          [
            { x: 110, y: -160 },
            { x: 130, y: -150 },
            { x: 130, y: -150 },
            { x: 130, y: -150 },
            { x: 110, y: -140 },
          ],
          3300,
        );
        s.later(900, () => s.svg.insertBefore(s.find('uma-1').parentElement!, s.find('bush-1').parentElement));
        s.move('tiger-1', [{ x: -10 }, { x: 10 }, { x: -10 }, {}], 1900, { delay: 200 });
        s.later(2400, () => s.draw('tiger-1', tiger({ l: 110, r: 110 })));
        s.later(2500, () => s.hop('tiger-1', 3, 26, 420));
        heartsRise(s, 'hearts', 410, 120, 4, 2500);
        return 4400;
      },
    ],
  },
];
