// लाल छाता: the animation notes in stories/hi/day-02.json, turned into movement.
import { characters, el, things } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import type { Scene } from '../../scene';

const { uma, donkey, goat, cow } = characters;
const RAINBOW = ':scope > path[stroke-width="14"]';
const holding = { l: 20, r: 92 } as const;

/** Uma waves with her free arm while she holds the umbrella. */
const wave = (s: Scene, ms: number) => {
  for (let i = 0; i * 220 < ms; i++) s.later(i * 220, () => s.draw('uma-1', uma({ ...holding, l: i % 2 ? 105 : 145 })));
  s.later(ms, () => s.draw('uma-1', uma({ ...holding, l: 100 })));
};
const splash = (s: Scene, id: string, x: number, y: number, delay: number) => {
  s.add(id, [-1, -0.4, 0.4, 1].map((k) => `<g data-k="${k}">${el(x + k * 20, y - 6, 5, 7, '#dff3ff')}</g>`).join(''));
  s.findAll(`[id="${id}"] > g`).forEach((drop) => {
    const k = Number(drop.dataset.k);
    s.set(drop, { o: 0 });
    s.move(
      drop,
      [
        { x: k * 22, y: -46 + Math.abs(k) * 16, o: 1 },
        { x: k * 40, y: 0, o: 0 },
      ],
      420,
      { delay },
    );
  });
};

export const day02: Choreography = [
  {
    setup: (s) => {
      s.findAll('[id="cloud-1"] ellipse').forEach((e) => {
        e.style.fill = '#9aabba';
        e.style.transition = 'fill 1.4s';
      });
      s.set('cloud-1', { x: -900, y: -20, size: 0.5 });
      s.set('cloud-2', { x: -700 });
      s.set('cloud-3', { x: 700 });
      s.draw('uma-1', uma({ l: 20, r: 20 }));
    },
    beats: [
      (s) => {
        s.set('cloud-1', { x: -560, y: -20, size: 0.5 });
        s.move('cloud-1', [{ y: -20, size: 0.5 }], 1500);
        return 1600;
      },
      (s) => {
        s.findAll('[id="cloud-1"] ellipse').forEach((e) => {
          e.style.fill = '#3c4657';
        });
        s.move('cloud-1', [{ size: 1.06 }, { size: 1 }], 1500);
        s.move('cloud-2', [{}], 1500);
        s.move('cloud-3', [{}], 1500);
        s.later(700, () => s.draw('uma-1', uma({ l: 30, r: 30, m: 'scared' })));
        return 1700;
      },
    ],
  },
  {
    setup: (s) => {
      s.rainfall('rain-1');
      s.hide('rain-1');
      s.set('umbrella-1', { size: 0, o: 0 });
      s.draw('uma-1', uma({ l: 20, r: 20, m: 'scared' }));
      for (const p of ['puddle-1', 'puddle-2']) {
        s.find(p).style.transformBox = 'fill-box';
        s.find(p).style.transformOrigin = 'center';
        s.set(p, { size: 0 });
      }
    },
    beats: [
      (s) => {
        s.find('rain-1').animate([{ opacity: 0.35 }], { duration: 900, fill: 'forwards' });
        return 1300;
      },
      (s) => {
        s.show('rain-1', 400);
        ['puddle-1', 'puddle-2'].forEach((p) =>
          s.move(
            p,
            [0.5, 0.45, 0.8, 0.75, 1].map((size) => ({ size })),
            1400,
          ),
        );
        [0, 450, 900].forEach((delay, i) => {
          splash(s, `splash-a${i}`, 180, 365, delay);
          splash(s, `splash-b${i}`, 620, 372, delay + 100);
        });
        return 1600;
      },
      (s) => {
        s.draw('uma-1', uma({ ...holding }));
        s.set('umbrella-1', { sx: 0.12, sy: 0.8, o: 1 });
        s.move('umbrella-1', [{ sx: 0.12, sy: 1 }, { sx: 1.18, sy: 0.94 }, {}], 900);
        s.hop('uma-1', 1, 14, 500, 900);
        s.hop('umbrella-1', 1, 14, 500, 900);
        return 1700;
      },
    ],
  },
  {
    setup: (s) => {
      s.rainfall('rain-1');
      s.set('donkey-1', { x: 900 });
      s.draw('donkey-1', donkey({ l: 95, r: 40, k: 1, m: 'scared' }));
    },
    beats: [
      (s) => {
        s.set('donkey-1', { x: 460 });
        s.walk('donkey-1', 0, 1300);
        s.later(1300, () => s.draw('donkey-1', donkey({ l: 30, r: 30, m: 'sad' })));
        return 1600;
      },
      (s) => {
        wave(s, 1100);
        s.later(700, () => s.draw('donkey-1', donkey({ l: 60, r: 30, k: 1 })));
        s.walk('donkey-1', -245, 1100, 700);
        s.later(1800, () => s.draw('donkey-1', donkey({ l: 30, r: 30 })));
        return 2100;
      },
    ],
  },
  {
    setup: (s) => {
      s.rainfall('rain-1');
      s.set('goat-1', { x: 900 });
      s.set('cow-1', { x: 900 });
      s.draw('goat-1', goat({ l: 80, r: 80, k: 1 }));
    },
    beats: [
      (s) => {
        s.set('goat-1', { x: 480 });
        s.move(
          'goat-1',
          [
            [360, -60],
            [240, 0],
            [120, -60],
            [0, 0],
          ].map(([x, y]) => ({ x, y })),
          1300,
        );
        s.later(1300, () => s.draw('goat-1', goat({ l: 40, r: 30 })));
        return 1500;
      },
      (s) => {
        s.set('cow-1', { x: 380 });
        s.walk('cow-1', 0, 1500);
        return 1700;
      },
      (s) => {
        wave(s, 1300);
        s.later(600, () => {
          s.draw('goat-1', goat({ l: 90, r: 30 }));
          s.draw('cow-1', cow({ l: 90, r: 30 }));
        });
        s.walk('goat-1', -130, 1000, 600);
        s.walk('cow-1', -165, 1100, 700);
        return 2000;
      },
    ],
  },
  {
    setup: (s) => {
      s.rainfall('rain-1');
      s.set('goat-1', { x: -110 });
      s.set('cow-1', { x: 120 });
      s.set('umbrella-1', { size: 0.9 });
    },
    beats: [
      (s) => {
        s.walk('goat-1', 0, 700);
        s.walk('cow-1', 0, 700);
        s.move('umbrella-1', [{ sx: 1.12, sy: 0.97 }, { sx: 0.97, sy: 1.03 }, { sx: 1.07, sy: 0.99 }, {}], 1300, {
          delay: 600,
        });
        s.later(1100, () => {
          s.draw('goat-1', goat({ l: 10, r: 60 }));
          s.draw('cow-1', cow({ l: 60, r: 10 }));
        });
        ['donkey-1', 'goat-1', 'cow-1'].forEach((a, i) => s.hop(a, 1, 10, 400, 1200 + i * 120));
        return 2100;
      },
    ],
  },
  {
    setup: (s) => {
      s.add(
        'rain-cloud',
        `<g transform="translate(420 90) scale(2)"><g id="cloud-1">${things.cloud('#6f7d8f')}</g></g>`,
      );
      s.set('sun-1', { o: 0 });
      s.draw('donkey-1', donkey());
      s.draw('uma-1', uma());
      s.draw('goat-1', goat());
      s.set('uma-1', { y: 8 });
      s.findAll(RAINBOW).forEach((e) => {
        const p = e as SVGPathElement;
        p.style.strokeDasharray = '1000';
        p.style.strokeDashoffset = '1000';
        p.style.strokeLinecap = 'butt';
      });
    },
    beats: [
      (s) => {
        s.move('cloud-1', [{ x: 1300 }], 1700, { easing: 'ease-in' });
        s.move('sun-1', [{ o: 1 }], 800, { delay: 700 });
        s.findAll(RAINBOW).forEach((e, i) =>
          e.animate([{ strokeDashoffset: 1000 }, { strokeDashoffset: 0 }], {
            duration: 1500,
            delay: 500 + i * 70,
            fill: 'forwards',
            easing: 'ease-in-out',
          }),
        );
        return 2200;
      },
      (s) => {
        s.dance('donkey-1', donkey, 2000);
        return 1900;
      },
      (s) => {
        s.dance('goat-1', goat, 2000);
        return 1900;
      },
      (s) => {
        s.dance('uma-1', uma, 2500);
        s.dance('donkey-1', donkey, 2500);
        s.dance('goat-1', goat, 2500);
        return 2500;
      },
    ],
  },
];
