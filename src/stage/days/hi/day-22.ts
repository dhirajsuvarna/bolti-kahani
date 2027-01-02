// बिल्ली का बच्चा: the animation notes in stories/hi/day-22.json, turned into movement.
import { characters, el, ln } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import { away, chew, enter, heartsRise, LINES, moveAll, poses, setAll, shake, speak } from '../../effects';
import type { Pose } from '../../../../art/art.mjs';
import type { Scene } from '../../scene';

const { uma, ma, papa, cat } = characters;
const SHIVER = ':scope > path[stroke="#9fd4f0"]';
const HEARTS = ':scope > path[fill="#ff5a7a"]';
const CLOTH = '[id="box-1"] rect[fill="#8fd3ea"]';
const SHADOW = ':scope > ellipse[fill="#4c9a35"]';
const mother = (pose?: Pose) => cat(pose, '#e08a35');

const shiver = (s: Scene, who: string, ms: number, delay = 0) => shake(s, who, ms, 3, delay);

export const day22: Choreography = [
  {
    setup: (s) => {
      setAll(s, LINES, { o: 0 });
      s.draw('uma-1', uma({ l: 20, r: 20, m: '' }));
      s.add(
        'gusts',
        [80, 112, 146].map((y, i) => `<g>${ln(`M${130 + i * 6} ${y}h44q8 0 8 -7`, '#9fb0ea', 4)}</g>`).join(''),
        'uma-1',
      );
      s.findAll('[id="gusts"] > g').forEach((g) => s.set(g, { o: 0 }));
    },
    beats: [
      (s) => {
        s.findAll('[id="gusts"] > g').forEach((g, i) => {
          for (const again of [0, 1000])
            s.move(
              g,
              [
                { x: 0, o: 0 },
                { x: 20, o: 1 },
                { x: 58, o: 0 },
              ],
              900,
              { delay: again + i * 220 },
            );
        });
        s.later(700, () => s.draw('uma-1', uma({ l: 45, r: 45, m: '' })));
        shiver(s, 'uma-1', 900, 800);
        return 2600;
      },
      (s) => {
        [200, 1100].forEach((delay) => moveAll(s, LINES, [{ x: -10, o: 0 }, { o: 1 }, { x: 14, o: 0 }], 750, delay));
        s.later(450, () => s.draw('uma-1', uma({ l: 20, r: 60, m: 'scared' })));
        s.hop('uma-1', 1, 22, 380, 450);
        s.later(1500, () => s.draw('uma-1', uma({ l: 20, r: 95, m: '' })));
        s.later(1500, () => s.walk('uma-1', 60, 700));
        return 2500;
      },
    ],
  },
  {
    setup: (s) => {
      s.add(
        'door',
        `<rect x="414" y="64" width="212" height="256" rx="3" fill="#b06a38"/>${el(606, 200, 7, 7, '#ffd23e')}`,
        'uma-1',
      );
      s.find('door').style.transformOrigin = '414px 0px';
      setAll(s, SHIVER, { o: 0 });
      s.draw('cat-1', cat({ l: 10, r: 10, m: 'sad' }));
      s.hide('cat-1');
      s.draw('uma-1', uma({ l: 20, r: 100, m: '' }));
    },
    beats: [
      (s) => {
        s.show('cat-1', 1, 150);
        s.move('door', [{ sx: 0.8 }, { sx: 0.08 }], 1200);
        s.later(800, () => s.draw('uma-1', uma({ l: 60, r: 100 })));
        return 1500;
      },
      (s) => {
        s.move('cat-1', [{ size: 1.12 }, {}], 500);
        s.move('cat-1', [{ turn: 8 }, { turn: 8 }, {}], 1000, { delay: 600 });
        s.later(300, () => s.draw('uma-1', uma({ l: 110, r: 110 })));
        s.later(1100, () => s.draw('uma-1', uma({ l: 60, r: 100, m: '' })));
        return 1900;
      },
      (s) => {
        shiver(s, 'cat-1', 1900);
        moveAll(s, SHIVER, [{ o: 1 }, { x: 3, o: 0.3 }, { x: -3, o: 1 }, { x: 3, o: 0.3 }, { o: 1 }], 1900);
        s.later(500, () => s.draw('uma-1', uma({ l: 60, r: 100, m: 'sad' })));
        return 2200;
      },
    ],
  },
  {
    setup: (s) => s.draw('ma-1', ma({ l: 20, r: 25 })),
    beats: [
      (s) => {
        speak(s, 'uma-1', uma, { l: 20, r: 95 }, 1400);
        speak(s, 'uma-1', uma, { l: 20, r: 50, m: '' }, 1400, 1450);
        shiver(s, 'cat-1', 2800);
        return 3100;
      },
      (s) => {
        speak(s, 'ma-1', ma, { l: 85, r: 30 }, 1500);
        s.move('ma-1', [{ y: 5 }, {}, { y: 5 }, {}], 900);
        poses(s, 'ma-1', ma, [
          [1550, { l: 120, r: 30 }],
          [1800, { l: 80, r: 30 }],
          [2050, { l: 120, r: 30 }],
        ]);
        s.later(900, () => s.draw('cat-1', cat({ l: 40, r: 40 })));
        s.later(900, () => s.draw('uma-1', uma({ l: 130, r: 60 })));
        s.hop('uma-1', 2, 24, 380, 900);
        return 2600;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide('milk-1');
      s.draw('cat-1', cat({ l: 15, r: 15, m: '' }));
      away(s, 1, 'papa-1', 'box-1');
      s.set(CLOTH, { o: 0 });
    },
    beats: [
      (s) => {
        s.set('milk-1', { x: -40, y: -130, o: 0 });
        s.move('milk-1', [{ x: -40, y: -110, o: 1 }, { o: 1 }], 900);
        s.later(900, () => s.draw('uma-1', uma({ l: 20, r: 30 })));
        s.move('cat-1', [{ x: -35 }, { x: -35, turn: -14 }, { x: -35 }, { x: -35, turn: -14 }, { x: -35 }], 1700, {
          delay: 1000,
        });
        chew(s, 'cat-1', cat, { l: 50, r: 20 }, 1500, 1200);
        s.later(2800, () => s.draw('cat-1', cat({ l: 60, r: 60 })));
        return 3100;
      },
      (s) => {
        enter(s, ['papa-1', 'box-1'], 420, 1400);
        s.later(1500, () => s.draw('papa-1', papa({ l: 20, r: 95 })));
        s.find(CLOTH).style.transformOrigin = '0px -58px';
        s.move(CLOTH, [{ y: -90, o: 1 }, { y: -60, sx: 1.1, o: 1 }, { o: 1 }], 900, { delay: 1500 });
        s.later(2200, () => s.draw('papa-1', papa({ l: 20, r: 60 })));
        // The kitten tries its new bed.
        s.later(2400, () => s.draw('cat-1', cat({ l: 130, r: 130, k: 1 })));
        s.move(
          'cat-1',
          [
            { x: 110, y: -130 },
            { x: 250, y: -62 },
          ],
          800,
          { delay: 2400 },
        );
        s.later(3250, () => s.draw('cat-1', cat({ l: 40, r: 40, m: 'shut' })));
        heartsRise(s, 'hearts', 630, 190, 2, 3000);
        return 4300;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('sun-1', { y: 170, o: 0 });
      away(s, 1, 'cat-1');
      s.draw('cat-1', mother({ l: 25, r: 25, m: '' }));
      s.hide('cat-2', SHADOW);
    },
    beats: [
      (s) => {
        s.move('sun-1', [{ y: 60, o: 1 }, { o: 1 }], 1500, { easing: 'ease-out' });
        enter(s, ['cat-1'], 460, 1700, 700);
        return 2600;
      },
      (s) => {
        poses(s, 'cat-1', mother, [
          [0, { l: 130, r: 25, m: 'sad' }],
          [900, { l: 25, r: 130, m: 'sad' }],
          [1800, { l: 60, r: 60, m: 'sad' }],
        ]);
        s.move('cat-1', [{ x: -20, turn: -6 }, { x: -20, turn: -6 }, { x: 20, turn: 6 }, { x: 20, turn: 6 }, {}], 1900);
        return 2100;
      },
      (s) => {
        s.set('cat-2', { x: -230, y: 20, size: 0.6, o: 0 });
        s.move(
          'cat-2',
          [
            { x: -225, y: 15, size: 0.7, o: 1 },
            { x: -170, y: -50, size: 0.85, o: 1 },
            { x: -110, y: 30, o: 1 },
            { x: -50, y: -60, o: 1 },
            { y: 30, o: 1 },
          ],
          1500,
        );
        s.later(900, () => s.draw('cat-1', mother({ l: 120, r: 120 })));
        s.later(1550, () => {
          s.show(SHADOW, 200);
          s.move('cat-2', [{ y: -45 }, { y: 30 }, { y: -45 }, { y: 30 }, { y: -45 }, { y: 0 }], 1500);
          s.hop('cat-1', 2, 22, 420);
        });
        heartsRise(s, 'hearts', 480, 170, 3, 1400);
        return 3400;
      },
    ],
  },
  {
    setup: (s) => {
      setAll(s, HEARTS, { o: 0 });
      s.set('cat-1', { x: -85 });
      s.draw('cat-1', cat({ l: 30, r: 30 }));
      s.draw('cat-2', mother({ l: 90, r: 30 }));
      s.draw('uma-1', uma({ l: 20, r: 60 }));
    },
    beats: [
      (s) => {
        // She strokes the kitten, and it goes to its mother.
        speak(s, 'uma-1', uma, { l: 20, r: 62 }, 1300);
        poses(
          s,
          'uma-1',
          uma,
          [0, 1, 2, 3, 4].map((i): [number, Pose] => [1400 + i * 200, { l: 20, r: i % 2 ? 58 : 76 }]),
        );
        s.move('cat-1', [{ x: -85, turn: -6 }, { x: -85 }, { x: -85, turn: -6 }, { x: -85 }], 1000, { delay: 1400 });
        s.later(2400, () => s.walk('cat-1', 20, 800));
        s.later(2900, () => s.draw('cat-2', mother({ l: 70, r: 30, m: 'shut' })));
        return 3500;
      },
      (s) => {
        s.draw('cat-1', cat({ l: 120, r: 120 }));
        s.draw('cat-2', mother({ l: 60, r: 140 }));
        s.draw('uma-1', uma({ l: 130, r: 90 }));
        moveAll(s, HEARTS, [{ y: -12, o: 1 }, { y: 4, o: 1 }, { y: -10, o: 1 }, { o: 1 }], 2000, 200);
        s.hop('cat-1', 3, 30, 480, 200);
        s.hop('uma-1', 3, 20, 480, 320);
        s.hop('cat-2', 3, 20, 480, 440);
        return 2700;
      },
    ],
  },
];
