// ಇಲಿಯ ದೋಣಿ: the animation notes in stories/kn/day-06.json, turned into movement.
// The passengers are inside the "vessel" group, so they move with the boat. Their own places are measured from it.
import { characters, el } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import type { Scene } from '../../scene';
import { splash } from '../../splash';

const { mouse, cat, elephant } = characters;

/** The boat rocks gently where it is. */
const rock = (s: Scene, degrees: number, ms: number, delay = 0, x = 0) =>
  s.move('vessel', [{ x, y: 5, turn: degrees }, { x, turn: -degrees }, { x, y: 4, turn: degrees * 0.6 }, { x }], ms, {
    delay,
  });
/** Jumps in one arc from where it was put, to its own place. */
const jumpIn = (s: Scene, who: string, from: number, height: number, ms: number, delay = 0) =>
  s.move(
    who,
    [{ x: from * 0.75, y: -height * 0.75 }, { x: from * 0.5, y: -height }, { x: from * 0.25, y: -height * 0.75 }, {}],
    ms,
    { delay, easing: 'linear' },
  );
const bubbles = (s: Scene, delay: number) =>
  Array.from({ length: 9 }, (_, i) => {
    const id = `bubble-${i}`;
    s.add(
      id,
      el(480 + ((i * 67) % 170), 372, 6 + (i % 3) * 3, 6 + (i % 3) * 3, '#dff3ff', 'stroke="#fff" stroke-width="2"'),
    );
    s.set(id, { o: 0 });
    s.move(
      id,
      [
        { y: -20, o: 1 },
        { x: i % 2 ? 8 : -8, y: -60, o: 1 },
        { y: -85, o: 0 },
      ],
      900,
      { delay: delay + i * 130 },
    );
  });

export const day06: Choreography = [
  {
    setup: (s) => {
      s.set('vessel', { x: 40, y: -20, size: 1.7 });
      s.draw('mouse-1', mouse({ l: 20, r: 20 }));
    },
    beats: [
      (s) => {
        s.draw('mouse-1', mouse({ l: 60, r: 130 }));
        s.hop('mouse-1', 3, 24, 450);
        return 1600;
      },
      (s) => {
        s.move('vessel', [{ x: 40, y: -24, size: 1.8 }, { size: 0.85 }, { size: 1.08 }, {}], 1300);
        s.later(600, () => s.draw('mouse-1', mouse({ l: 40, r: 40, m: '' })));
        s.later(1400, () => s.draw('mouse-1', mouse({ l: 60, r: 120 })));
        return 1900;
      },
    ],
  },
  {
    setup: (s) => {
      // On the bank there is no water in front of the boat.
      s.hide('water');
      s.set('vessel', { x: -240, y: 18 });
      s.set('mouse-1', { x: -95, y: 12 });
      s.set('cat-1', { x: -900 });
      s.draw('mouse-1', mouse({ l: 20, r: 90 }));
    },
    beats: [
      (s) => {
        s.draw('mouse-1', mouse({ l: -80, r: 95, m: 'shut' }));
        s.move(
          'vessel',
          [{ x: -205, y: 14 }, { x: -200, y: 14 }, { x: -150, y: 6 }, { x: -145, y: 6 }, { x: -110 }],
          1200,
        );
        s.show('water', 300, 950);
        s.later(1250, () => s.draw('mouse-1', mouse({ l: 130, r: 130, k: 1 })));
        jumpIn(s, 'mouse-1', -95, 70, 600, 1250);
        s.move('vessel', [{ x: -95, y: 8, turn: 4 }, { x: -50, turn: -3 }, { x: -15, y: 3, turn: 2 }, {}], 1300, {
          delay: 1800,
        });
        s.later(1850, () => s.draw('mouse-1', mouse({ l: 40, r: 130 })));
        return 3200;
      },
      (s) => {
        s.set('cat-1', { x: -330 });
        s.draw('cat-1', cat({ l: 30, r: 30 }));
        s.walk('cat-1', 0, 1400);
        rock(s, 2, 1600);
        s.later(1400, () => s.draw('cat-1', cat({ l: 20, r: 100 })));
        return 1800;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('cat-1', { x: -335, y: 24 });
      s.draw('cat-1', cat({ l: 20, r: 30 }));
      s.draw('mouse-1', mouse({ l: 30, r: 30 }));
    },
    beats: [
      (s) => {
        s.draw('cat-1', cat({ l: 20, r: 150 }));
        s.hop('cat-1', 2, 16, 450, 200);
        return 1500;
      },
      (s) => {
        for (let i = 0; i < 5; i++) s.later(i * 200, () => s.draw('mouse-1', mouse({ l: i % 2 ? 105 : 150, r: 30 })));
        s.later(950, () => s.draw('cat-1', cat({ l: 130, r: 130, k: 1 })));
        jumpIn(s, 'cat-1', -335, 130, 900, 1000);
        s.later(1900, () => {
          s.draw('cat-1', cat({ l: 40, r: 120 }));
          s.draw('mouse-1', mouse({ l: 120, r: 40 }));
        });
        s.move('vessel', [{ y: 14, turn: 4 }, { y: -3, turn: -3 }, { y: 5, turn: 2 }, {}], 1000, { delay: 1850 });
        splash(s, 'splash-1', 450, 355, 1850, 1.5);
        return 2900;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('elephant-1', { x: -900 });
      s.draw('elephant-1', elephant({ l: 30, r: 30 }));
    },
    beats: [
      (s) => {
        s.set('elephant-1', { x: -290 });
        s.walk('elephant-1', 0, 1700);
        rock(s, 3, 1700);
        return 2000;
      },
      (s) => {
        s.draw('elephant-1', elephant({ l: 20, r: 150 }));
        s.hop('elephant-1', 2, 12, 500, 200);
        s.later(800, () => {
          s.draw('cat-1', cat({ l: 70, r: 20, m: 'scared' }));
          s.draw('mouse-1', mouse({ l: 20, r: 70, m: 'scared' }));
        });
        rock(s, 2, 1200, 800);
        return 2100;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('elephant-1', { x: -410, y: 30 });
      s.draw('elephant-1', elephant({ l: 30, r: 30 }));
      s.draw('cat-1', cat({ l: 70, r: 20, m: 'scared' }));
      s.draw('mouse-1', mouse({ l: 20, r: 70, m: 'scared' }));
    },
    beats: [
      (s) => {
        s.walk('elephant-1', -260, 700);
        s.later(750, () => s.draw('elephant-1', elephant({ l: 120, r: 120, k: 1 })));
        s.move('elephant-1', [{ x: -195, y: -45 }, { x: -130, y: -65 }, { x: -60, y: -45 }, {}], 800, {
          delay: 750,
          easing: 'linear',
        });
        s.later(1550, () => s.draw('elephant-1', elephant({ l: 60, r: 60 })));
        s.move('vessel', [{ y: 24, turn: -5 }, { y: 8, turn: 4 }, { y: 18, turn: -2 }, { y: 14 }], 1000, {
          delay: 1500,
        });
        splash(s, 'splash-1', 470, 355, 1500, 2);
        splash(s, 'splash-2', 650, 355, 1550, 2);
        return 2700;
      },
      (s) => {
        s.move('vessel', [{ y: 24, turn: 4 }, { y: 42, turn: -4 }, { y: 62, turn: 3 }, { y: 82 }], 2200);
        bubbles(s, 300);
        s.later(500, () => {
          s.draw('elephant-1', elephant({ l: 120, r: 120, m: 'scared' }));
          s.draw('cat-1', cat({ l: 150, r: 150, m: 'scared' }));
          s.draw('mouse-1', mouse({ l: 150, r: 150, m: 'scared' }));
        });
        return 2500;
      },
    ],
  },
  {
    setup: (s) => {
      s.draw('elephant-1', elephant({ l: 120, r: 120, m: 'scared' }));
      s.draw('cat-1', cat({ l: 150, r: 150, m: 'scared' }));
      s.draw('mouse-1', mouse({ l: 150, r: 150, m: 'scared' }));
      // Only their heads show above the water.
      s.set('mouse-1', { y: 62 });
      s.set('cat-1', { y: 74 });
      s.set('elephant-1', { y: 112 });
    },
    beats: [
      (s) => {
        (
          [
            ['mouse-1', 375, 1.3],
            ['cat-1', 485, 1.6],
            ['elephant-1', 630, 2.6],
          ] as const
        ).forEach(([who, x, big], i) => {
          s.move(who, [{ y: -130 }, { y: -140 }, { y: 24 }, { y: -8 }, {}], 1100, { delay: i * 250 });
          splash(s, `splash-${i}`, x, 355, 560 + i * 250, big);
        });
        s.later(1700, () => {
          s.draw('mouse-1', mouse({ l: 100, r: 100, m: '' }));
          s.draw('cat-1', cat({ l: 100, r: 100, m: '' }));
          s.draw('elephant-1', elephant({ l: 60, r: 60, m: '' }));
        });
        return 2200;
      },
      (s) => {
        s.draw('mouse-1', mouse({ l: 140, r: 140, m: 'sing' }));
        s.draw('cat-1', cat({ l: 140, r: 140, m: 'sing' }));
        s.draw('elephant-1', elephant({ l: 120, r: 120, up: 1 }));
        s.hop('mouse-1', 5, 16, 440);
        s.hop('cat-1', 5, 14, 440, 100);
        // Water from the end of the raised trunk falls over the other two.
        Array.from({ length: 24 }, (_, i) => {
          const id = `spray-${i}`;
          const far = -60 - ((i * 53) % 260);
          s.add(id, el(693, 250, 5, 7, '#eaf8ff'));
          s.set(id, { o: 0 });
          s.move(
            id,
            [
              { x: far * 0.3, y: -75, o: 1 },
              { x: far * 0.6, y: -90, o: 1 },
              { x: far * 0.85, y: -20, o: 1 },
              { x: far, y: 100, o: 0 },
            ],
            1000,
            { delay: 200 + i * 60, easing: 'linear' },
          );
        });
        s.later(2300, () => {
          s.draw('mouse-1', mouse({ l: 140, r: 140 }));
          s.draw('cat-1', cat({ l: 140, r: 140 }));
        });
        return 2800;
      },
    ],
  },
];
