// उमा का आम: the animation notes in stories/hi/day-01.json, turned into movement.
import { characters, ln, pa, things } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import type { Scene } from '../../scene';

const { uma, papa } = characters;
const greenMango = things.mango().replace('#ffab1a', '#8fc93a').replace('#f2662b', '#5fa832');
const STEM = -30;
const whiteLines = ':scope > path[stroke="#fff"]';
const hideLines = (s: Scene) =>
  s.findAll(whiteLines).forEach((e) => {
    e.style.opacity = '0';
  });

export const day01: Choreography = [
  {
    setup: (s) => {
      s.add('green', `<g transform="translate(430 145) scale(2)"><g id="green-mango">${greenMango}</g></g>`);
      s.add(
        'rays',
        `<g transform="translate(430 145)"><g id="shine">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<g transform="rotate(${a})">${ln('M0 -78v-20', '#fff', 7)}</g>`).join('')}</g></g>`,
      );
      s.hide('green-mango', 'mango-1', 'shine');
    },
    beats: [
      (s) => {
        s.pop('green-mango');
        return 1300;
      },
      (s) => {
        s.pop('mango-1');
        s.fade('green-mango', 400);
        s.pop('shine');
        s.move('shine', [{ turn: 45, o: 1 }], 1500, { delay: 650 });
        return 1700;
      },
    ],
  },
  {
    setup: (s) => {
      s.draw('uma-1', uma({ l: 25, r: 35 }));
      s.set('uma-1', { x: -900 });
    },
    beats: [
      (s) => {
        s.set('uma-1', { x: -560 });
        s.walk('uma-1', 0);
        return 1600;
      },
      (s) => {
        s.draw('uma-1', uma({ l: 20, r: 150 }));
        s.sway('mango-1', 22, 1200, STEM);
        return 1300;
      },
    ],
  },
  {
    setup: (s) => {
      hideLines(s);
      s.draw('uma-1', uma({ l: 20, r: 150 }));
      s.set('uma-1', { y: 40 });
    },
    beats: [
      (s) => {
        s.draw('uma-1', uma({ l: 165, r: 165, k: 1 }));
        s.hop('uma-1', 3, 66, 700);
        s.later(2100, () => s.draw('uma-1', uma({ l: 20, r: 150 })));
        return 2200;
      },
    ],
  },
  {
    // The picture shows the tree already leaning. Start upright and let the wind bend it.
    setup: (s) => {
      s.draw('tree-1', things.tree());
      s.set('mango-1', { x: 36 });
      s.draw('uma-1', uma({ l: 20, r: 35 }));
      s.findAll(`${whiteLines}, [data-name="leaf"]`).forEach((e) => {
        e.style.opacity = '0';
      });
    },
    beats: [
      (s) => {
        s.draw('uma-1', uma({ l: 70, r: 120, m: 'scared' }));
        for (const line of s.findAll(whiteLines)) {
          s.set(line, { x: 500, o: 0 });
          s.move(
            line,
            [
              { x: 120, o: 1 },
              { x: -120, o: 1 },
              { x: -600, o: 0 },
            ],
            2000,
          );
        }
        s.move(
          'tree-1',
          [9, 4, 11, 0].map((skew) => ({ skew })),
          2000,
        );
        // The mango hangs about 180 above the foot of the tree, so it moves with the leaning branch.
        s.move(
          'mango-1',
          [6, 22, 2, 36].map((x) => ({ x })),
          2000,
        );
        s.findAll('[data-name="leaf"]').forEach((e, i) => {
          s.set(e, { x: 160, y: -30, o: 0 });
          s.move(
            e,
            [
              { x: 0, o: 1 },
              { x: -250, y: 60, o: 1 },
              { x: -600, y: 20, o: 0 },
            ],
            1900,
            { delay: i * 80 },
          );
        });
        return 2300;
      },
    ],
  },
  {
    setup: (s) => {
      hideLines(s);
      s.draw('uma-1', uma({ l: 20, r: 120 }));
      s.set('uma-1', { x: -40 });
      s.set('mango-1', { x: 120, y: 50 });
      s.findAll('[data-name="leaf"]').forEach((e) => {
        e.style.opacity = '0';
      });
    },
    beats: [
      (s) => {
        s.sway('mango-1', 25, 700, STEM);
        s.findAll('[data-name="leaf"]').forEach((e) => {
          s.set(e, { x: 60, o: 1 });
          s.move(e, [{ x: 20, y: 170, o: 0 }], 1500);
        });
        return 1200;
      },
      (s) => {
        s.draw('uma-1', uma({ l: 65, r: 65 }));
        s.walk('uma-1', 120, 500);
        s.move('mango-1', [{ x: 120, y: 168 }], 650, { easing: 'cubic-bezier(.5,0,1,.6)' });
        s.hop('uma-1', 1, 26, 600, 700);
        s.hop('mango-1', 1, 26, 600, 700);
        return 1500;
      },
    ],
  },
  {
    setup: (s) => {
      s.draw('papa-1', papa({ l: 20, r: 20 }));
      s.set('papa-1', { x: 50 });
      s.set('uma-1', { x: -900 });
      s.set('mango-2', { x: -912, y: 12 });
      const heart = pa('M0 18C-34 -8 -18 -30 0 -14C18 -30 34 -8 0 18z', '#e3342f');
      s.add(
        'hearts',
        [
          [420, 110, 1],
          [380, 75, 0.7],
          [590, 60, 0.8],
        ]
          .map(([x, y, z]) => `<g transform="translate(${x} ${y}) scale(${z})">${heart}</g>`)
          .join(''),
      );
      s.hide('hearts');
    },
    beats: [
      (s) => {
        s.set('uma-1', { x: -620 });
        s.walk('uma-1', 0);
        s.set('mango-2', { x: -632, y: 12 });
        s.walk('mango-2', -12);
        return 1600;
      },
      (s) => {
        s.draw('papa-1', papa({ l: 75, r: 20 }));
        s.move(
          'mango-2',
          [
            { x: 35, y: -30 },
            { x: 78, y: -16 },
          ],
          900,
        );
        s.move(
          'mango-2',
          [
            { x: 78, y: -16, size: 0.8 },
            { x: 78, y: -16, size: 0.55 },
          ],
          900,
          { delay: 1100 },
        );
        s.set('hearts', { y: 50, o: 0 });
        s.move(
          'hearts',
          [
            { y: 0, o: 1 },
            { y: -20, o: 1 },
          ],
          1400,
          { delay: 900 },
        );
        return 2300;
      },
    ],
  },
];
