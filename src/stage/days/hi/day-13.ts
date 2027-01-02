// मेले की रेल: the animation notes in stories/hi/day-13.json, turned into movement.
import { characters, el, ln, pa } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import { away, chew, enter, fromMiddle, heartsRise, poses, setAll, speak } from '../../effects';
import type { Scene } from '../../scene';

const { uma, papa, goat } = characters;
const SKINS = ':scope > g[transform*="scale(.55)"] > path';
const TRAIN = ['uma-1', 'papa-1', 'goat-1', 'train-1'];

/** The wheel turns on its legs, and the flags flutter. */
const fairMoves = (s: Scene) => {
  // Wide windows show a second, mirrored fair, so there can be more than one wheel.
  s.findAll('[data-name="wheel"]').forEach((wheel) => {
    const turning = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    turning.append(...[...wheel.children].slice(1));
    wheel.append(turning);
    turning.style.transformOrigin = '0px -110px';
    s.move(turning, [{ turn: 360 }], 14000, { easing: 'linear', loop: true });
  });
  s.findAll('[d$="h22l-11 24z"]').forEach((flag, i) => {
    flag.style.transformBox = 'fill-box';
    s.move(flag, [{ sy: 0.75, skew: 8 }, {}], 700 + (i % 4) * 90, { loop: true });
  });
};
const rails = (s: Scene, y: number, behind: string) => s.add('rails', ln(`M-2400 ${y}H3200`, '#6b4425', 7), behind);
const smoke = (s: Scene, id: string, x: number, y: number, times: number, delay = 0) => {
  s.add(id, Array.from({ length: times }, () => `<g>${el(x, y, 15, 12, '#fff')}</g>`).join(''));
  s.findAll(`[id="${id}"] > g`).forEach((puff, i) => {
    s.set(puff, { o: 0 });
    s.move(
      puff,
      [
        { x: -18, y: -24, o: 0.9 },
        { x: -60, y: -62, o: 0 },
      ],
      900,
      { delay: delay + i * 300 },
    );
  });
};
const lookAround = (s: Scene, delay = 0) =>
  s.move('papa-1', [{ x: -14, turn: -4 }, { x: -14, turn: -4 }, { x: 14, turn: 4 }, { x: 14, turn: 4 }, {}], 1700, {
    delay,
  });

export const day13: Choreography = [
  {
    setup: (s) => away(s, -1, 'uma-1', 'papa-1'),
    beats: [
      (s) => {
        fairMoves(s);
        return 2000;
      },
      (s) => {
        s.draw('papa-1', papa({ l: 30, r: 20 }));
        enter(s, ['uma-1', 'papa-1'], -430, 2000);
        s.later(2050, () => s.draw('uma-1', uma({ l: 120, r: 60 })));
        return 2300;
      },
    ],
  },
  {
    setup: (s) => {
      rails(s, 372, 'train-1');
      s.set('train-1', { x: -1100 });
      s.draw('uma-1', uma({ l: 20, r: 20, m: '' }));
    },
    beats: [
      (s) => {
        s.set('train-1', { x: -760 });
        s.move('train-1', [{ x: -560 }, { x: -380, y: -3 }, { x: -230 }, { x: -110, y: -3 }, { x: -30 }, {}], 2400, {
          easing: 'ease-out',
        });
        smoke(s, 'puffs', 690, 215, 4, 1300);
        s.later(900, () => s.draw('uma-1', uma({ l: 20, r: 95 })));
        return 2700;
      },
      (s) => {
        speak(s, 'uma-1', uma, { l: 20, r: 120 }, 1400);
        s.hop('uma-1', 4, 30, 380);
        smoke(s, 'puffs-2', 690, 215, 3);
        return 2000;
      },
    ],
  },
  {
    setup: (s) => {
      away(s, 1, 'cart-1');
      ['bananas-1', 'bananas-2', 'bananas-3'].forEach((b) => s.set(b, { o: 0 }));
      s.hide('bananas-4');
      s.draw('papa-1', papa({ l: 25, r: 20 }));
    },
    beats: [
      (s) => {
        enter(s, ['cart-1'], 420, 1700);
        return 1800;
      },
      (s) => {
        ['bananas-1', 'bananas-2', 'bananas-3'].forEach((b, i) => {
          s.set(b, { y: -150, o: 0 });
          s.move(b, [{ y: 0, o: 1 }, { y: -14, o: 1 }, { o: 1 }], 650, { delay: i * 420 });
        });
        return 1800;
      },
      (s) => {
        s.draw('papa-1', papa({ l: 25, r: 75 }));
        s.set('bananas-4', { x: 150, y: -25, o: 0 });
        s.move('bananas-4', [{ x: 130, y: -50, o: 1 }, { x: 50, y: -50, o: 1 }, { o: 1 }], 1000);
        s.later(900, () => s.draw('uma-1', uma({ l: 120, r: 120 })));
        s.later(900, () => s.hop('uma-1', 2, 22, 360));
        return 1900;
      },
    ],
  },
  {
    setup: (s) => {
      fromMiddle(s, 'thought-bubble-1');
      s.hide('thought-bubble-1');
      s.draw('papa-1', papa({ l: 25, r: 75 }));
      s.draw('uma-1', uma());
    },
    beats: [
      (s) => {
        s.draw('papa-1', papa({ l: 75, r: 75 }));
        s.hop('papa-1', 1, 26, 380);
        s.later(200, () => s.draw('uma-1', uma({ l: 60, r: 60, m: 'scared' })));
        return 1000;
      },
      (s) => {
        s.pop('thought-bubble-1');
        s.move('bananas-1', [{ o: 1 }, { o: 0.15 }, { o: 1 }, { o: 0.15 }], 1400, { delay: 600 });
        return 2100;
      },
      (s) => {
        s.draw('papa-1', papa({ l: 115, r: 115 }));
        lookAround(s);
        s.later(600, () => s.draw('uma-1', uma({ l: 110, r: 110, m: 'scared' })));
        return 2000;
      },
    ],
  },
  {
    setup: (s) => {
      setAll(s, SKINS, { o: 0 });
      // A cloth on the cart hides him until he stands up.
      s.add('cloth', pa('M216 318H444V392q-19 12 -38 0t-38 0t-38 0t-38 0t-38 0t-38 0z', '#ffd23e'), 'cart-1');
      s.set('goat-1', { x: -225, y: 150, size: 0.9, o: 1 });
      s.draw('goat-1', goat({ l: 20, r: 20, m: '' }));
      s.draw('uma-1', uma({ l: 20, r: 60, m: '' }));
    },
    beats: [
      (s) => {
        s.move(
          'goat-1',
          [
            { x: -225, y: 95, size: 0.9, o: 1 },
            { x: -225, y: 95, size: 0.9, o: 1 },
            { x: -225, y: 15, size: 0.9, o: 1 },
          ],
          1500,
        );
        s.later(900, () => s.draw('uma-1', uma({ l: 20, r: 110, m: 'scared' })));
        return 1700;
      },
      (s) => {
        s.move('goat-1', [{ x: -60, y: -20, size: 0.95, o: 1 }, { o: 1 }], 1000);
        chew(s, 'goat-1', goat, { l: 60, r: 60 }, 1400, 800);
        s.findAll(SKINS).forEach((skin, i) => {
          s.set(skin, { size: 0.3, turn: -120, o: 0 });
          s.move(skin, [{ size: 1.2, turn: 20, o: 1 }, { o: 1 }], 500, { delay: 1000 + i * 350 });
        });
        // A small burp.
        s.later(2300, () => s.draw('goat-1', goat({ l: 30, r: 80, m: 'sing' })));
        s.move('goat-1', [{ sy: 1.07, o: 1 }, { o: 1 }], 400, { delay: 2300 });
        s.later(2700, () => s.draw('goat-1', goat({ l: 60, r: 60 })));
        s.later(1500, () => s.draw('uma-1', uma({ l: 130, r: 130 })));
        return 3100;
      },
    ],
  },
  {
    setup: (s) => {
      fairMoves(s);
      rails(s, 384, 'train-1');
      s.hide('jalebi-1');
    },
    beats: [
      (s) => {
        s.draw('papa-1', papa({ l: 25, r: 90 }));
        s.set('jalebi-1', { x: -300, y: -40, o: 0 });
        s.move(
          'jalebi-1',
          [
            { x: -400, y: 0, size: 1.5, o: 1 },
            { x: -515, y: 72, o: 1 },
          ],
          1200,
        );
        return 1600;
      },
      (s) => {
        s.move(
          'jalebi-1',
          [
            { x: -450, y: 10, o: 1 },
            { x: -385, y: 95, o: 1 },
            { x: -385, y: 95, size: 0.2, o: 0 },
          ],
          900,
        );
        chew(s, 'goat-1', goat, { l: 60, r: 60 }, 1200, 700);
        s.later(1900, () => s.draw('goat-1', goat({ l: 120, r: 120 })));
        return 2200;
      },
      (s) => {
        TRAIN.forEach((w) =>
          s.move(
            w,
            [1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ x: i * 34, y: i % 2 ? -4 : 0 })),
            3000,
            { easing: 'ease-in' },
          ),
        );
        poses(
          s,
          'uma-1',
          uma,
          Array.from({ length: 12 }, (_, i) => [i * 250, { l: i % 2 ? 110 : 155, r: 60 }]),
        );
        heartsRise(s, 'hearts', 230, 150, 4, 300);
        return 3300;
      },
    ],
  },
];
