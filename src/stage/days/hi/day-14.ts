// मैना का थैला: the animation notes in stories/hi/day-14.json, turned into movement.
import { characters, el, ln, pa } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import {
  away,
  enter,
  fromMiddle,
  glide,
  heartsRise,
  LINES,
  moveAll,
  poses,
  setAll,
  shake,
  speak,
  toss,
} from '../../effects';
import type { Scene } from '../../scene';

const { uma, bull, mynah } = characters;
const SEEDS = ':scope > ellipse[fill="#ffe08a"]';
const dust = (s: Scene, id: string, x: number, y: number) => {
  s.add(id, [-1, -0.5, 0, 0.5, 1].map((k) => `<g>${el(x + k * 50, y, 17, 13, '#c9b08a')}</g>`).join(''));
  s.findAll(`[id="${id}"] > g`).forEach((puff, i) => {
    s.set(puff, { size: 1, o: 0 });
    s.move(
      puff,
      [
        { x: (i - 2) * 16, y: -30, o: 0.85 },
        { x: (i - 2) * 34, y: -80, o: 0 },
      ],
      1000,
      { delay: (i % 3) * 170 },
    );
  });
};
/** The petals tell which colour a flower is. */
const flowersOf = (s: Scene, colours: string[]) =>
  s.findAll('[data-name="flower"]').filter((f) => colours.includes(f.querySelector('ellipse')!.getAttribute('fill')!));
const open = (s: Scene, flowers: SVGElement[], delay: number, every = 60) =>
  flowers.forEach((f, i) =>
    s.move(
      f,
      [
        { size: 1.25, o: 1 },
        { size: 1, o: 1 },
      ],
      500,
      { delay: delay + i * every },
    ),
  );

export const day14: Choreography = [
  {
    setup: (s) => {
      away(s, -1, 'mynah-1');
      away(s, 1, 'bag-1');
    },
    beats: [
      (s) => {
        s.set('mynah-1', { x: -470 });
        s.move(
          'mynah-1',
          [1, 2, 3, 4, 5].flatMap((i) => [{ x: -470 + i * 94 - 47, y: -45 }, { x: -470 + i * 94 }]),
          2100,
        );
        return 2200;
      },
      (s) => {
        s.set('bag-1', { x: 420 });
        s.move('bag-1', [{ x: 300 }, { x: 290 }, { x: 170 }, { x: 160 }, {}], 1700);
        s.move('mynah-1', [{ turn: 6 }, {}, { turn: 6 }, {}], 1700);
        return 1900;
      },
      (s) => {
        shake(s, 'bag-1', 900, 5);
        dust(s, 'dust', 540, 300);
        dust(s, 'dust-2', 540, 250);
        s.move('mynah-1', [{ x: -40, y: -20 }, { x: -30 }], 500, { delay: 500 });
        return 1700;
      },
    ],
  },
  {
    setup: (s) => s.draw('uma-1', uma()),
    beats: [
      (s) => {
        speak(s, 'uma-1', uma, { l: 20, r: 95 }, 2200);
        s.move('uma-1', [{ turn: 7 }, { turn: 7 }, { turn: 3 }], 2000);
        return 2500;
      },
      (s) => {
        s.move('mynah-1', [{ x: 60, y: -50 }, { x: 95 }], 600);
        s.move('bag-1', [{ sx: 0.92, sy: 1.05 }, {}, { sx: 0.92, sy: 1.05 }, {}], 1000, { delay: 600 });
        heartsRise(s, 'hearts', 600, 220, 2, 600);
        return 2000;
      },
    ],
  },
  {
    setup: (s) => {
      fromMiddle(s, 'thought-bubble-1');
      s.hide('thought-bubble-1');
      s.draw('bull-1', bull({ l: 20, r: 30 }));
      away(s, -1, 'bull-1');
    },
    beats: [
      (s) => {
        enter(s, ['bull-1'], -440, 1400);
        speak(s, 'bull-1', bull, { l: 20, r: 100 }, 1400, 1450);
        s.pop('thought-bubble-1', 1700);
        s.move('coin-1', [{ sx: 0.1 }, {}, { sx: 0.1 }, {}], 900, { delay: 2300 });
        return 3300;
      },
      (s) => {
        // One shake of the head for each "no".
        [0, 1, 2].forEach((i) =>
          s.move('mynah-1', [{ turn: 12, x: 8 }, { turn: -12, x: -8 }, {}], 480, { delay: 250 + i * 540 }),
        );
        s.later(900, () => s.draw('bull-1', bull({ l: 40, r: 40, m: '' })));
        s.fade('thought-bubble-1', 400, 1300);
        return 2100;
      },
    ],
  },
  {
    setup: (s) => {
      setAll(s, LINES, { o: 0 });
      s.set('mynah-1', { x: 190, y: 238, size: 1.3 });
      s.set('bag-1', { x: 130, y: 72, size: 1.4 });
      s.draw('bull-1', bull({ l: 20, r: 20 }));
    },
    beats: [
      (s) => {
        s.draw('mynah-1', mynah(1));
        glide(
          s,
          'mynah-1',
          [{ x: 190, y: 238, size: 1.3 }, { x: 190, y: 30, size: 1.15 }, { x: 60, y: -50 }, {}],
          1700,
        );
        s.later(1750, () => s.draw('mynah-1', mynah()));
        s.move('bull-1', [{ sy: 0.95 }, {}], 400, { delay: 1750 });
        toss(s, 'bag-1', { x: 130, y: 72, size: 1.4 }, {}, 60, 600, 1900);
        return 2700;
      },
      (s) => {
        speak(s, 'bull-1', bull, { l: 60, r: 60 }, 700);
        const trot = Array.from({ length: 12 }, (_, i) => ({ x: (i + 1) * 62, y: i % 2 ? 0 : -16 }));
        for (const w of ['bull-1', 'mynah-1', 'bag-1']) s.move(w, trot, 2400, { delay: 500, easing: 'ease-in' });
        moveAll(s, LINES, [{ o: 1 }, { x: 200, o: 1 }, { x: 420, o: 0 }], 1700, 1000);
        return 2900;
      },
    ],
  },
  {
    setup: (s) => {
      setAll(s, SEEDS, { o: 0 });
      // The same field again, for both sides of a wide window.
      const earth =
        pa('M0 260Q400 200 800 260V400H0z', '#b07a45') +
        ln('M0 310Q400 260 800 310M0 355Q400 310 800 355', '#94632f', 6);
      s.add(
        'sides',
        [-1600, -800, 800, 1600].map((x) => `<g transform="translate(${x} 0)">${earth}</g>`).join(''),
        'sun-1',
      );
    },
    beats: [
      (s) => {
        glide(s, 'mynah-1', [{ x: -40, y: 20 }, { x: 30, y: -10 }, { x: -30, y: 10 }, {}], 1700);
        shake(s, 'bag-1', 1700, 14);
        return 1800;
      },
      (s) => {
        shake(s, 'bag-1', 1700, 10);
        s.findAll(SEEDS).forEach((seed, i) => {
          const up = Number(seed.getAttribute('cy')) - 250;
          const side = 400 - Number(seed.getAttribute('cx'));
          s.set(seed, { x: side * 0.9, y: -up, o: 0 });
          s.move(seed, [{ x: side * 0.6, y: -up * 0.6, o: 1 }, { o: 1 }], 750, { delay: i * 55, easing: 'ease-in' });
        });
        return 2300;
      },
      (s) => {
        // More seeds, all over the field.
        s.add(
          'more',
          Array.from(
            { length: 40 },
            (_, i) => `<g>${el(30 + ((i * 97) % 740), 285 + ((i * 41) % 105), 5, 7, '#ffe08a')}</g>`,
          ).join(''),
        );
        s.findAll('[id="more"] > g').forEach((seed, i) => {
          s.set(seed, { y: -170, o: 0 });
          s.move(seed, [{ y: -60, o: 1 }, { o: 1 }], 700, { delay: i * 35, easing: 'ease-in' });
        });
        glide(s, 'mynah-1', [{}, { x: -220, y: 10 }, { x: 180, y: -10 }, {}], 2300);
        return 2500;
      },
    ],
  },
  {
    setup: (s) => {
      s.add(
        'earth',
        '<path d="M-1600 300Q-1000 250 -400 290T400 300T1200 280T2400 300V420H-1600z" fill="#b07a45"/>',
        'sun-1',
      );
      s.add('night', '<rect x="-2400" y="-2400" width="5600" height="2810" fill="#1d2550"/>');
      s.set('night', { o: 0 });
      s.findAll('[data-name="flower"]').forEach((f) => s.set(f, { size: 0, o: 0 }));
      s.draw('bull-1', bull({ l: 30, r: 30, m: '' }));
      s.draw('uma-1', uma({ l: 20, r: 20, m: '' }));
    },
    beats: [
      (s) => {
        // Three short nights go by while the soil turns green.
        s.move('night', [{ o: 0.5 }, { o: 0 }, { o: 0.5 }, { o: 0 }, { o: 0.5 }, { o: 0 }], 2400);
        s.move('sun-1', [{ x: 60, y: -40 }, { x: -60, y: 60 }, { x: 60, y: -40 }, { x: -60, y: 60 }, {}], 2400);
        s.fade('earth', 2000, 400);
        return 2600;
      },
      (s) => {
        open(s, flowersOf(s, ['#e3342f', '#ff5a8a']), 0);
        open(s, flowersOf(s, ['#ffd23e']), 900);
        open(s, flowersOf(s, ['#5b8def']), 1700);
        s.later(600, () => s.draw('uma-1', uma({ l: 110, r: 110 })));
        s.later(900, () => s.draw('bull-1', bull({ l: 90, r: 90 })));
        return 2800;
      },
      (s) => {
        open(s, flowersOf(s, ['#ff9a1f']), 0);
        s.dance('bull-1', bull, 2600, 200);
        s.dance('uma-1', uma, 2600, 300);
        s.move(
          'mynah-1',
          [1, 2, 3, 4, 5].flatMap((i) => [{ x: i % 2 ? 14 : -14, y: -44 }, { y: 0 }]),
          2600,
          { delay: 200 },
        );
        poses(s, 'uma-1', uma, [[3000, { l: 150, r: 120 }]]);
        return 3100;
      },
    ],
  },
];
