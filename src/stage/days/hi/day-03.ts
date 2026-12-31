// बाघ का गाना: the animation notes in stories/hi/day-03.json, turned into movement.
import { characters, note, star } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import type { Scene } from '../../scene';

const { uma, tiger, donkey, goat, cow } = characters;
const TEAR = ':scope > path[fill="#5bb8e8"]';
const COLOURS = ['#d6336c', '#7b3fb5', '#1f6fb2'];

/** Music notes rise from a singer's mouth, one after another. */
const song = (s: Scene, id: string, x: number, y: number, times: number, every = 380, delay = 0) => {
  s.add(id, Array.from({ length: times }, (_, i) => `<g>${note(x, y, COLOURS[i % 3])}</g>`).join(''));
  s.findAll(`[id="${id}"] > g`).forEach((n, i) => {
    const side = i % 2 ? 1 : -1;
    s.set(n, { o: 0 });
    s.move(
      n,
      [
        { x: side * 70, y: -45, o: 1 },
        { x: side * 130, y: -75, o: 1 },
        { x: side * 210, y: -130, o: 0 },
      ],
      1700,
      { delay: delay + i * every, easing: 'ease-out' },
    );
  });
};
const sing = (s: Scene, times: number, every: number) => {
  for (let i = 0; i < times; i++) {
    s.later(i * every, () => s.draw('tiger-1', tiger({ l: 125, r: 125, m: 'sing' })));
    s.later(i * every + every * 0.75, () => s.draw('tiger-1', tiger({ l: 105, r: 105, m: 'shut' })));
  }
  s.later(times * every, () => s.draw('tiger-1', tiger({ l: 115, r: 115, m: 'sing' })));
};
const hideNotes = (s: Scene) =>
  s.findAll('[id^="note-"]').forEach((e) => {
    e.style.opacity = '0';
  });
const runAway = (s: Scene, who: string, draw: typeof donkey) => {
  s.draw(who, draw({ l: 120, r: 120, m: 'scared', k: 1 }));
  s.hop(who, 1, 36, 350);
  s.walk(who, 1000, 1500, 350);
  return 1600;
};

export const day03: Choreography = [
  {
    setup: (s) => {
      // Behind the tree on the left, until he comes out to his rock.
      const place = s.find('tiger-1').parentElement!;
      s.svg.insertBefore(place, s.find('tree-1').parentElement);
      s.set('tiger-1', { x: -215, y: 0, size: 0.75 });
      s.draw('tiger-1', tiger({ m: '' }));
      s.add(
        'sparkles',
        [
          [362, 88, 7],
          [440, 92, 7],
          [400, 66, 9],
        ]
          .map(([x, y, r]) => `<g>${star(x, y, r, '#fff')}</g>`)
          .join(''),
      );
      s.findAll('[id="sparkles"] > g').forEach((e) => {
        e.style.transformBox = 'fill-box';
        e.style.transformOrigin = 'center';
        s.set(e, { size: 0 });
      });
    },
    beats: [
      (s) => {
        s.move(
          'tiger-1',
          [
            { x: -110, size: 0.75, turn: 8 },
            { x: -110, size: 0.75, turn: 8 },
            { x: -150, size: 0.75, turn: 4 },
          ],
          1600,
        );
        return 1600;
      },
      (s) => {
        s.svg.insertBefore(s.find('tiger-1').parentElement!, s.find('flowers-1'));
        s.draw('tiger-1', tiger({ l: 60, r: 60, k: 1 }));
        s.move('tiger-1', [{ x: -70, y: -70, size: 0.9 }, {}], 900);
        s.later(900, () => s.draw('tiger-1', tiger({ l: 40, r: 40 })));
        s.findAll('[id="sparkles"] > g').forEach((e, i) =>
          s.move(
            e,
            [
              { size: 1.3, turn: 45 },
              { size: 0.5, turn: 90 },
              { size: 1, turn: 135 },
            ],
            1100,
            { delay: 950 + i * 130 },
          ),
        );
        return 2300;
      },
    ],
  },
  {
    setup: (s) => {
      hideNotes(s);
      s.draw('tiger-1', tiger({ l: 25, r: 25, m: '' }));
    },
    beats: [
      (s) => {
        s.move('tiger-1', [{ sx: 1.05, sy: 1.04 }, { sx: 1.05, sy: 1.04 }, {}], 1400);
        s.later(1000, () => s.draw('tiger-1', tiger({ l: 115, r: 115, m: 'sing' })));
        song(s, 'song-start', 400, 190, 1, 0, 1000);
        return 1600;
      },
      (s) => {
        sing(s, 4, 420);
        song(s, 'song', 400, 190, 4, 420);
        return 2500;
      },
    ],
  },
  {
    setup: (s) => {
      hideNotes(s);
      s.findAll(':scope > path[stroke="#fff"]').forEach((e) => {
        e.style.opacity = '0';
      });
      s.draw('donkey-1', donkey({ m: 'scared' }));
      s.draw('goat-1', goat({ m: 'scared' }));
      s.draw('cow-1', cow({ m: 'scared' }));
      song(s, 'song', 130, 270, 3, 500, 300);
    },
    beats: [(s) => runAway(s, 'donkey-1', donkey), (s) => runAway(s, 'goat-1', goat), (s) => runAway(s, 'cow-1', cow)],
  },
  {
    setup: (s) => {
      s.draw('tiger-1', tiger({ l: 30, r: 30, m: '' }));
      s.hide(TEAR);
      s.findAll('[data-name="leaf"]').forEach((e) => s.set(e, { x: 60, y: -330 }));
    },
    beats: [
      (s) => {
        s.draw('tiger-1', tiger({ l: 12, r: 12, m: 'sad' }));
        s.findAll('[id="tiger-1"] ellipse[cy="-192"]').forEach((ear) =>
          ear.animate(
            [{ transform: 'none' }, { transform: `translate(${Number(ear.getAttribute('cx')) < 0 ? -9 : 9}px, 16px)` }],
            { duration: 900, fill: 'forwards', easing: 'ease-in-out' },
          ),
        );
        s.move('tiger-1', [{ sy: 0.96 }], 900);
        s.findAll('[data-name="leaf"]').forEach((e, i) =>
          s.move(e, [{ x: -20, y: -200 }, { x: 30, y: -90 }, {}], 2100, { delay: i * 250 }),
        );
        s.set(TEAR, { y: 6, o: 0 });
        s.move(
          TEAR,
          [
            { y: 10, o: 1 },
            { y: 30, o: 1 },
            { y: 130, o: 0 },
          ],
          1500,
          { delay: 900, easing: 'ease-in' },
        );
        return 2500;
      },
    ],
  },
  {
    setup: (s) => {
      s.draw('uma-1', uma());
      s.set('uma-1', { x: -900 });
      s.hide('harmonium-1');
      s.draw('tiger-1', tiger({ l: 12, r: 12, m: 'sad' }));
    },
    beats: [
      (s) => {
        s.set('uma-1', { x: -520 });
        s.walk('uma-1', 0);
        return 1600;
      },
      (s) => {
        s.set('harmonium-1', { y: -150, o: 0 });
        s.move('harmonium-1', [{ y: 0, o: 1 }, { y: -14, o: 1 }, { o: 1 }], 800);
        s.later(500, () => s.draw('uma-1', uma({ l: 60, r: 60 })));
        s.later(1000, () => s.draw('uma-1', uma({ l: 50, r: 70 })));
        s.later(1250, () => s.draw('uma-1', uma({ l: 60, r: 60 })));
        song(s, 'tune', 250, 290, 2, 300, 1000);
        return 2200;
      },
      (s) => {
        s.later(300, () => s.draw('tiger-1', tiger({ l: 60, r: 90 })));
        s.hop('tiger-1', 2, 30, 420, 400);
        return 1500;
      },
    ],
  },
  {
    setup: (s) => {
      hideNotes(s);
      s.draw('tiger-1', tiger({ l: 25, r: 25 }));
      s.set('donkey-1', { x: 900 });
      s.set('cow-1', { x: 900 });
      s.set('goat-1', { x: -900 });
    },
    beats: [
      (s) => {
        sing(s, 4, 420);
        song(s, 'song', 400, 170, 4, 420);
        return 2000;
      },
      (s) => {
        s.set('donkey-1', { x: 380 });
        s.walk('donkey-1', 0, 900);
        s.dance('donkey-1', donkey, 1500, 900);
        return 2300;
      },
      (s) => {
        s.set('cow-1', { x: 300 });
        s.move(
          'cow-1',
          [
            [200, 5],
            [100, -5],
            [0, 5],
            [0, -5],
            [0, 0],
          ].map(([x, turn]) => ({ x, turn })),
          2000,
        );
        s.set('goat-1', { x: -300 });
        s.walk('goat-1', 0, 1300, 400);
        return 2100;
      },
      (s) => {
        const band = [
          ['uma-1', uma],
          ['tiger-1', tiger],
          ['donkey-1', donkey],
          ['goat-1', goat],
          ['cow-1', cow],
        ] as const;
        for (const [who, draw] of band) {
          for (let i = 0; i < 9; i++)
            s.later(i * 230, () => s.draw(who, i % 2 ? draw({ l: 60, r: 60 }) : draw({ l: 110, r: 110 })));
          s.hop(who, 4, 16, 460);
        }
        song(s, 'cheer', 400, 170, 5, 300);
        return 2600;
      },
    ],
  },
];
