// जूता किसका?: the animation notes in stories/hi/day-08.json, turned into movement.
import { at, characters, things } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import { away, chew, fromMiddle, heartsRise, LINES, moveAll, poses, setAll, shake, speak, toss } from '../../effects';

const { uma, mouse } = characters;
const TRAIL = ':scope > path[stroke-dasharray]';

export const day08: Choreography = [
  {
    setup: (s) => {
      fromMiddle(s, 'sun-1');
      s.set('sun-1', { y: 170, size: 0.7, o: 0 });
      s.add('light', '<rect x="-2400" y="-2400" width="5600" height="2810" fill="#fff3b0"/>');
      s.set('light', { o: 0 });
      // It is still a little dark.
      s.add('dawn', '<rect x="-2400" y="-2400" width="5600" height="2810" fill="#4a5a8f"/>');
      s.set('dawn', { o: 0.25 });
    },
    beats: [
      (s) => {
        s.move('sun-1', [{ y: 60, size: 0.85, o: 1 }, { o: 1 }], 1700, { easing: 'ease-out' });
        s.move('dawn', [{ o: 0.1 }], 1700);
        return 1800;
      },
      (s) => {
        s.move(
          'sun-1',
          [
            { size: 1.25, turn: 30, o: 1 },
            { turn: 60, o: 1 },
          ],
          1500,
        );
        s.move('dawn', [{ o: 0 }], 700);
        s.move('light', [{ o: 0.45 }, { o: 0.08 }], 1500);
        return 1600;
      },
      (s) => {
        s.sway('swing-1', 20, 2800, -250);
        return 2900;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide('shoe-1');
      setAll(s, TRAIL, { o: 0 });
      s.add('throw', at(230, 372, 1, `<g id="flying">${things.shoe()}</g>`));
      s.hide('flying');
      s.draw('uma-1', uma({ l: 150, r: 150, k: 1 }));
    },
    beats: [
      (s) => {
        s.sway('swing-1', 24, 3200, -250);
        toss(s, 'flying', { size: 0.3 }, { x: 430, y: 0, size: 0.95, turn: 360 }, 260, 1500, 500);
        s.later(2050, () => s.hop('flying', 1, 30, 350));
        s.move(TRAIL, [{ o: 1 }, { o: 1 }, { o: 0 }], 1800, { delay: 800 });
        s.later(900, () => s.draw('uma-1', uma({ l: 150, r: 120, k: 1, m: 'scared' })));
        return 3400;
      },
    ],
  },
  {
    setup: (s) => {
      away(s, -1, 'mouse-1');
      s.draw('mouse-1', mouse({ l: 60, r: 60, m: '' }));
    },
    beats: [
      (s) => {
        s.set('mouse-1', { x: -430 });
        s.walk('mouse-1', 0, 1100);
        return 1300;
      },
      (s) => {
        // He looks into the shoe, then throws up his arms.
        s.move('mouse-1', [{ x: 75, y: -70, turn: 14 }, { x: 75, y: -70, turn: 14 }, {}], 1100);
        speak(s, 'mouse-1', mouse, { l: 130, r: 130 }, 1300, 1000);
        s.later(1100, () => s.hop('mouse-1', 3, 30, 380));
        return 2600;
      },
    ],
  },
  {
    setup: (s) => {
      setAll(s, LINES, { o: 0 });
      s.draw('mouse-1', mouse({ l: 60, r: 60 }));
    },
    beats: [
      (s) => {
        poses(s, 'mouse-1', mouse, [
          [0, { l: 150, r: 150 }],
          [600, { l: 100, r: 100 }],
          [900, { l: 150, r: 150 }],
        ]);
        s.hop('mouse-1', 4, 42, 420);
        return 1900;
      },
      (s) => {
        s.hop('mouse-1', 4, 62, 480);
        s.hop('shoe-1', 4, 50, 480);
        moveAll(s, LINES, [{ o: 1 }, { o: 0.2 }, { o: 1 }, { o: 0.2 }, { o: 1 }, { o: 0 }], 1900);
        return 2100;
      },
    ],
  },
  {
    setup: (s) => {
      setAll(s, LINES, { o: 0 });
      s.set('shoe-1', { y: 62 });
      s.draw('uma-1', uma({ l: 20, r: 60 }));
    },
    beats: [
      (s) => {
        shake(s, 'shoe-1', 700, 6, 0, { y: 62 });
        s.later(450, () => s.draw('uma-1', uma({ l: 120, r: 120, m: 'scared', k: 1 })));
        s.move('uma-1', [{ x: -25, y: -34 }, { x: -50 }], 500, { delay: 450 });
        s.later(1000, () => s.draw('uma-1', uma({ l: 110, r: 110, m: 'scared' })));
        return 1500;
      },
      (s) => {
        s.move(
          'shoe-1',
          [
            { x: -45, y: -20, turn: -8 },
            { x: -80, y: 62 },
            { x: -115, y: -20, turn: -8 },
            { x: -140, y: 62 },
          ],
          1500,
        );
        moveAll(s, LINES, [{ o: 1 }, { o: 0 }], 800);
        s.hop('uma-1', 2, 26, 420, 400);
        speak(s, 'uma-1', uma, { l: 120, r: 120, m: 'scared' }, 1000, 200);
        return 1900;
      },
    ],
  },
  {
    setup: (s) => {
      // He is still inside the shoe.
      s.set('mouse-1', { x: 155, y: -18, size: 0.62 });
      s.draw('mouse-1', mouse({ l: 100, r: 100, m: '' }));
      s.hide('milk-1');
      s.draw('uma-1', uma({ l: 60, r: 60, m: 'scared' }));
    },
    beats: [
      (s) => {
        s.move('mouse-1', [{ x: 110, y: -85, size: 0.8, turn: -10 }, {}], 900);
        shake(s, 'shoe-1', 600, 4);
        s.later(700, () => s.draw('uma-1', uma({ l: 30, r: 30 })));
        return 1200;
      },
      (s) => {
        s.draw('mouse-1', mouse({ l: 12, r: 12, m: 'sad' }));
        s.move('mouse-1', [{ turn: -12 }, { turn: -12 }, {}], 1400);
        return 1500;
      },
      (s) => {
        s.draw('uma-1', uma({ l: 20, r: 75 }));
        s.set('milk-1', { x: -30, y: -130, o: 0 });
        s.move('milk-1', [{ x: -30, y: -110, o: 1 }, { o: 1 }], 1000);
        s.later(900, () => s.draw('uma-1', uma({ l: 20, r: 40 })));
        s.later(500, () => s.draw('mouse-1', mouse({ l: 90, r: 40 })));
        return 1500;
      },
      (s) => {
        s.move('mouse-1', [{ x: -50 }, { x: -50, turn: -14 }, { x: -50 }, { x: -50, turn: -14 }, { x: -50 }], 2000);
        chew(s, 'mouse-1', mouse, { l: 70, r: 30 }, 1400, 400);
        s.later(2000, () => s.draw('mouse-1', mouse({ l: 130, r: 130 })));
        s.later(2000, () => s.hop('mouse-1', 2, 24, 380));
        heartsRise(s, 'hearts', 430, 200, 3, 1500);
        return 3000;
      },
    ],
  },
];
