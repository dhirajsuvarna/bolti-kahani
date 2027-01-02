// फूली पूरी: the animation notes in stories/hi/day-09.json, turned into movement.
import { characters, ln } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import { chew, heartsRise, poses, shake, speak, toss } from '../../effects';
import type { Scene } from '../../scene';

const { uma, nani, mouse } = characters;
const steaming = (s: Scene, ms: number) => {
  s.set('steam', { o: 0 });
  s.move('steam', [{ y: -8, o: 1 }, { y: -22, o: 0.2 }, { y: -4, o: 1 }, { y: -26, o: 0.3 }, { o: 0.9 }], ms);
};
const flames = (s: Scene) => s.move('fire', [{ sy: 1.03 }, { sy: 0.99 }, {}], 500, { loop: true });

export const day09: Choreography = [
  {
    setup: (s) => {
      s.set('morning', { y: 42, o: 0 });
      s.set('puri', { sy: 0.25 });
      s.hide('steam');
      s.draw('nani-1', nani({ l: 20, r: 20 }));
    },
    beats: [
      (s) => {
        s.move('morning', [{ y: 0, o: 1 }], 1500);
        return 1600;
      },
      (s) => {
        poses(
          s,
          'nani-1',
          nani,
          Array.from({ length: 9 }, (_, i) => [i * 230, { l: 20, r: i % 2 ? 72 : 92 }]),
        );
        flames(s);
        steaming(s, 2200);
        s.move('puri', [{ x: 9, sy: 0.3 }, { x: -9, sy: 0.25 }, { x: 7, sy: 0.3 }, { sy: 0.25 }], 2000);
        return 2400;
      },
    ],
  },
  {
    setup: (s) => {
      flames(s);
      s.set('puri', { y: 22, sy: 0.25 });
      s.draw('uma-1', uma({ l: 20, r: 20 }));
    },
    beats: [
      (s) => {
        s.move(
          'puri',
          [
            { y: 16, sy: 0.45 },
            { y: 20, sy: 0.35 },
            { y: 12, sy: 0.5 },
          ],
          1400,
        );
        s.later(600, () => s.draw('uma-1', uma({ l: 20, r: 95 })));
        return 1600;
      },
      (s) => {
        // It swells with each of her three words, as she claps.
        [0.65, 0.85, 1].forEach((sy, i) => {
          const y = 12 - i * 14;
          s.move(
            'puri',
            [
              { y: y - 8, sy: sy * 1.12, size: 1 + i * 0.08 },
              { y, sy, size: 1 + i * 0.08 },
            ],
            480,
            { delay: i * 620 },
          );
          s.later(i * 620, () => s.draw('uma-1', uma({ l: 70, r: 70, m: 'sing' })));
          s.later(i * 620 + 300, () => s.draw('uma-1', uma({ l: 130, r: 130 })));
        });
        return 2200;
      },
    ],
  },
  {
    setup: (s) => {
      flames(s);
      s.set('puri', { y: 108, size: 0.62 });
      s.draw('mouse-1', mouse({ l: 30, r: 30, m: '' }));
      s.draw('uma-1', uma({ l: 30, r: 60 }));
    },
    beats: [
      (s) => {
        s.move(
          'puri',
          [
            { y: 88, size: 0.75 },
            { y: 94, size: 0.68 },
            { y: 66, size: 0.9 },
            { y: 70, size: 0.85 },
          ],
          1500,
        );
        s.later(600, () => s.draw('uma-1', uma({ l: 110, r: 110, m: 'scared' })));
        return 1700;
      },
      (s) => {
        s.move(
          'puri',
          [
            { y: 40, size: 0.85, turn: 6 },
            { y: 20, size: 0.85, turn: -5 },
            { y: 30, size: 0.85 },
          ],
          1500,
        );
        s.later(500, () => s.draw('uma-1', uma({ l: 130, r: 130 })));
        s.later(900, () => s.draw('mouse-1', mouse({ l: 60, r: 120 })));
        return 1600;
      },
      (s) => {
        s.draw('mouse-1', mouse({ l: 150, r: 150, k: 1 }));
        toss(s, 'mouse-1', {}, { x: -230, y: -306, size: 0.5 }, 60, 900);
        s.move(
          'puri',
          [
            { y: 46, size: 0.85 },
            { y: 24, size: 0.85 },
            { y: 30, size: 0.85 },
          ],
          700,
          { delay: 850 },
        );
        s.move(
          'mouse-1',
          [
            { x: -230, y: -290, size: 0.5 },
            { x: -230, y: -312, size: 0.5 },
            { x: -230, y: -306, size: 0.5 },
          ],
          700,
          { delay: 920 },
        );
        s.later(950, () => s.draw('mouse-1', mouse({ l: 120, r: 120 })));
        return 1900;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('ride', { x: -120, y: 90, size: 0.8 });
      s.draw('mouse-1', mouse({ l: 60, r: 60, m: 'scared' }));
    },
    beats: [
      (s) => {
        s.move(
          'ride',
          [
            { x: -170, y: 10, size: 0.85, turn: -6 },
            { x: -60, y: -40, size: 0.9, turn: 4 },
            { x: 110, y: -30, size: 0.95, turn: 7 },
            { x: 130, y: 30, turn: 3 },
            {},
          ],
          2800,
        );
        s.move('sky-1', [{ x: 90 }], 3000);
        s.move('sky-2', [{ x: -90 }], 3000);
        s.later(1300, () => s.draw('mouse-1', mouse({ l: 100, r: 100 })));
        return 2900;
      },
      (s) => {
        poses(
          s,
          'mouse-1',
          mouse,
          Array.from({ length: 8 }, (_, i) => [i * 230, { l: i % 2 ? 110 : 155, r: i % 2 ? 155 : 110 }]),
        );
        s.move('ride', [{ y: -16, turn: 5 }, { y: 8, turn: -5 }, { y: -12, turn: 4 }, {}], 1900);
        return 2000;
      },
    ],
  },
  {
    setup: (s) => s.draw('mouse-1', mouse({ l: 60, r: 60 })),
    beats: [
      (s) => {
        poses(s, 'mouse-1', mouse, [
          [0, { l: 15, r: 15, m: 'sad' }],
          [350, { l: 28, r: 8, m: 'sad' }],
          [700, { l: 8, r: 28, m: 'sad' }],
          [1050, { l: 20, r: 20, m: 'sad' }],
        ]);
        s.move('ride', [{ y: -8 }, {}], 1400);
        return 1500;
      },
      (s) => {
        s.later(500, () => s.show('bite', 120));
        s.move('balloon', [{ turn: 6 }, {}, { turn: 4 }, {}], 900, { delay: 300 });
        chew(s, 'mouse-1', mouse, { l: 30, r: 70 }, 1300, 100);
        s.later(1400, () => s.draw('mouse-1', mouse({ l: 30, r: 30 })));
        return 1600;
      },
      (s) => {
        s.add('hiss', ln('M505 192l34 -18M512 220l42 -4M500 247l36 12', '#fff', 7));
        s.set('hiss', { o: 0 });
        s.move(
          'hiss',
          [
            { x: 14, o: 1 },
            { x: 40, o: 0 },
          ],
          600,
        );
        s.draw('mouse-1', mouse({ l: 130, r: 130, m: 'scared' }));
        s.move(
          'ride',
          [
            { x: -130, y: -60, turn: -25, size: 0.85 },
            { x: 110, y: 0, turn: 25, size: 0.7 },
            { x: -110, y: 50, turn: -25, size: 0.58 },
            { x: 60, y: 110, turn: 20, size: 0.46 },
            { x: -40, y: 260, turn: 0, size: 0.36 },
          ],
          2400,
        );
        return 2500;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide('mouse-1');
      s.draw('nani-1', nani({ l: 92, r: 25, m: '' }));
    },
    beats: [
      (s) => {
        s.draw('mouse-1', mouse({ l: 140, r: 140, m: 'scared', k: 1 }));
        s.set('mouse-1', { x: 30, y: -420, turn: 30, o: 1 });
        s.move('mouse-1', [{ y: 22, o: 1 }, { y: -50, o: 1 }, { y: 6, o: 1 }, { o: 1 }], 1300);
        s.move('flower-1', [{}, { sy: 0.82 }, { sy: 1.08 }, { sy: 0.96 }, {}], 1500);
        s.later(1000, () => s.draw('mouse-1', mouse({ l: 60, r: 60, m: '' })));
        return 1700;
      },
      (s) => {
        s.draw('mouse-1', mouse({ l: 150, r: 150, m: 'sad' }));
        s.move('mouse-1', [{ turn: 10 }, { turn: 10 }, {}], 1300);
        return 1500;
      },
      (s) => {
        s.draw('nani-1', nani({ l: 92, r: 60 }));
        shake(s, 'nani-1', 900, 2);
        s.later(500, () => s.draw('mouse-1', mouse({ l: 40, r: 60 })));
        heartsRise(s, 'hearts', 500, 120, 2, 200);
        return 1500;
      },
      (s) => {
        speak(s, 'nani-1', nani, { l: 92, r: 60 }, 1300);
        s.move(
          'plate',
          [
            { x: -40, y: -14 },
            { x: -36, y: -10 },
          ],
          900,
        );
        s.later(900, () => s.draw('mouse-1', mouse({ l: 60, r: 95 })));
        chew(s, 'mouse-1', mouse, { l: 60, r: 60 }, 900, 1400);
        s.later(2400, () => s.draw('mouse-1', mouse({ l: 140, r: 140 })));
        s.later(2400, () => s.hop('mouse-1', 2, 20, 380));
        return 3200;
      },
    ],
  },
];
