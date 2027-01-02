// चाँद और पतंग: the animation notes in stories/hi/day-19.json, turned into movement.
import { at, characters, ln, star } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import { away, enter, fromMiddle, glide, heartsRise, LINES, moveAll, poses, setAll, speak } from '../../effects';
import type { Place, Scene } from '../../scene';

const { uma, ma, crow } = characters;
const WIND = ':scope > path[stroke="#9fb0ea"]';
const TEAR = ':scope > path[fill="#8ecbf0"]';

/** A taut string from her hand to the kite. It turns and stretches as the kite moves. */
const tie = (s: Scene, hand: [number, number], kite: [number, number], kiteSize: number) => {
  if (!s.findAll('[id="string"]').length) {
    s.add('tied', at(hand[0], hand[1], 1, `<g id="string">${ln('M0 0H100', '#fff', 2.5)}</g>`), 'uma-1');
    s.find('string').querySelector('path')!.setAttribute('vector-effect', 'non-scaling-stroke');
  }
  const stringFor = ({ x = 0, y = 0, size = 1 }: Place): Place => {
    const [dx, dy] = [kite[0] + x - 10 * kiteSize * size - hand[0], kite[1] + y + 52 * kiteSize * size - hand[1]];
    return { turn: (Math.atan2(dy, dx) * 180) / Math.PI, sx: Math.hypot(dx, dy) / 100 };
  };
  return {
    place: (p: Place) => {
      s.set('kite-1', p);
      s.set('string', stringFor(p));
    },
    fly: (places: Place[], ms: number, delay = 0) => {
      s.move('kite-1', places, ms, { delay });
      s.move('string', places.map(stringFor), ms, { delay });
    },
  };
};

export const day19: Choreography = [
  {
    setup: (s) => {
      fromMiddle(s, 'moon-1');
      s.set('moon-1', { y: 60, size: 0.8, o: 0.25 });
      s.add('sunset', '<rect x="-2400" y="-2400" width="5600" height="2700" fill="#ff9d5c"/>', 'moon-1');
      s.set('sunset', { o: 0.8 });
      away(s, -1, 'ma-1', 'uma-1');
    },
    beats: [
      (s) => {
        s.move('sunset', [{ o: 0 }], 2000);
        s.move('moon-1', [{ y: 10, size: 0.85, o: 0.7 }], 2000);
        return 2100;
      },
      (s) => {
        enter(s, ['ma-1', 'uma-1'], -450, 1900);
        s.later(1900, () => s.draw('uma-1', uma({ l: 30, r: 110 })));
        return 2200;
      },
      (s) => {
        s.move('moon-1', [{ size: 1.3, o: 1 }, { size: 1, o: 1 }, { size: 1.15, o: 1 }, { o: 1 }], 2000);
        s.later(600, () => s.draw('uma-1', uma({ l: 30, r: 150 })));
        s.later(900, () => s.draw('ma-1', ma({ l: 20, r: 120 })));
        return 2200;
      },
    ],
  },
  {
    setup: (s) => {
      fromMiddle(s, 'moon-1');
      s.draw('uma-1', uma({ l: 30, r: 60 }));
      s.draw('ma-1', ma({ l: 20, r: 25 }));
    },
    beats: [
      (s) => {
        speak(s, 'uma-1', uma, { l: 30, r: 155 }, 1900);
        s.move(
          'uma-1',
          [
            { x: 20, y: -10, sy: 1.05 },
            { x: 20, y: -10, sy: 1.05 },
            { x: 20, y: -32, sy: 1.05 },
            { x: 20, y: -4 },
            { x: 20, y: -32, sy: 1.05 },
            {},
          ],
          2300,
        );
        return 2500;
      },
      (s) => {
        speak(s, 'ma-1', ma, { l: 60, r: 60 }, 1900);
        s.move('ma-1', [{ y: -5 }, {}, { y: -5 }, {}], 900);
        s.move('moon-1', [{ x: 110, y: -45, size: 0.55 }], 1700, { delay: 500 });
        s.later(1000, () => s.draw('uma-1', uma({ l: 30, r: 120, m: '' })));
        return 2500;
      },
    ],
  },
  {
    setup: (s) => {
      setAll(s, WIND, { x: -300, o: 0 });
      away(s, -1, 'uma-1', 'kite-1');
      // The kite is pale until its colours are named.
      s.findAll('[id="kite-1"] path[fill]:not([fill="none"])').forEach((p) => s.set(p, { o: 0.25 }));
    },
    beats: [
      (s) => {
        enter(s, ['uma-1', 'kite-1'], -560, 1700);
        return 1900;
      },
      (s) => {
        s.findAll('[id="kite-1"] path[fill]:not([fill="none"])').forEach((p, i) =>
          s.move(p, [{ o: 1 }], 250, { delay: i * 380 }),
        );
        s.move(
          'kite-1',
          [0, 1, 2, 3, 4].flatMap(() => [{ size: 1.07 }, {}]),
          1900,
        );
        return 2200;
      },
      (s) => {
        moveAll(
          s,
          WIND,
          [
            { x: -60, o: 1 },
            { x: 60, o: 1 },
            { x: 300, o: 0 },
          ],
          1700,
        );
        s.move(
          'kite-1',
          [
            { x: 16, y: -20, turn: 14 },
            { x: 4, y: 4, turn: -8 },
            { x: 20, y: -26, turn: 16 },
            { x: 8, y: -4, turn: 4 },
          ],
          1800,
        );
        s.move('uma-1', [{ x: 8, turn: 3 }, {}, { x: 10, turn: 4 }, {}], 1800);
        return 2000;
      },
    ],
  },
  {
    setup: (s) => {
      setAll(s, LINES, { o: 0 });
      away(s, 1, 'monkey-1');
      s.add('perch', at(600, 302, 1.2, `<g id="visitor"><g transform="scale(-1 1)">${crow()}</g></g>`));
      s.set('visitor', { x: 400, y: -260 });
      tie(s, [272, 290], [520, 120], 1.1).place({ x: -170, y: 110, size: 1.2 });
    },
    beats: [
      (s) => {
        tie(s, [272, 290], [520, 120], 1.1).fly(
          [
            { x: -150, y: 50, size: 1.15, turn: 8 },
            { x: -110, y: 70, size: 1.1 },
            { x: -60, y: 20, turn: -8 },
            { x: -50, y: 40 },
            {},
          ],
          2300,
        );
        poses(
          s,
          'uma-1',
          uma,
          Array.from({ length: 10 }, (_, i) => [i * 220, { l: i % 2 ? 60 : 90, r: i % 2 ? 110 : 92 }]),
        );
        return 2500;
      },
      (s) => {
        s.set('monkey-1', { x: 480 });
        s.move('monkey-1', [{ x: 380, y: -45 }, { x: 260 }, { x: 130, y: -45 }, {}], 1400);
        s.later(200, () => s.draw('visitor', `<g transform="scale(-1 1)">${crow(1)}</g>`));
        glide(s, 'visitor', [{ x: 340, y: -240 }, { x: 140, y: -120 }, {}], 1500, 500);
        s.later(2050, () => s.draw('visitor', `<g transform="scale(-1 1)">${crow()}</g>`));
        return 2500;
      },
      (s) => {
        speak(s, 'uma-1', uma, { l: 30, r: 100 }, 1200);
        tie(s, [272, 290], [520, 120], 1.1).fly(
          [
            { x: 50, y: -10, turn: 10, size: 0.9 },
            { x: 70, y: -25, size: 0.75 },
            { x: 118, y: -40, size: 0.55, turn: 6 },
          ],
          2200,
        );
        s.hop('monkey-1', 3, 24, 420, 500);
        return 2500;
      },
    ],
  },
  {
    setup: (s) => {
      setAll(s, LINES, { o: 0 });
      s.hide(TEAR);
      tie(s, [356, 306], [590, 110], 0.75).place({ x: -70, y: 50, size: 1.3 });
      s.set('cloud-1', { x: 300 });
      s.set('cloud-2', { x: 260 });
      s.draw('uma-1', uma({ l: 20, r: 100 }));
    },
    beats: [
      (s) => {
        s.move('string', [{ turn: 60, sx: 1.2, o: 0 }], 400, { delay: 500 });
        s.move(LINES, [{ o: 1 }, { y: 6, o: 1 }], 500, { delay: 650 });
        s.move(
          'kite-1',
          [
            { x: -74, y: 54, size: 1.3 },
            { x: -50, y: 0, size: 1.25, turn: 40 },
          ],
          800,
          { delay: 400 },
        );
        s.later(600, () => s.draw('uma-1', uma({ l: 110, r: 110, m: 'scared' })));
        s.hop('uma-1', 1, 20, 380, 600);
        return 1700;
      },
      (s) => {
        s.move('cloud-1', [{}], 1900);
        s.move('cloud-2', [{}], 1900);
        s.move(
          'kite-1',
          [
            { x: -20, y: 20, size: 1.1, turn: -20 },
            { x: 10, y: 0, turn: 25 },
            { x: 40, y: 40, size: 0.8, turn: -10 },
            { x: 60, y: 70, size: 0.6, turn: 20, o: 0 },
          ],
          2400,
        );
        s.later(1200, () => s.draw('uma-1', uma({ l: 20, r: 130, m: 'scared' })));
        return 2600;
      },
      (s) => {
        s.draw('uma-1', uma({ l: 15, r: 15, m: 'sad' }));
        s.move('uma-1', [{ sy: 0.95 }], 800);
        s.set(TEAR, { y: 10, o: 0 });
        s.move(
          TEAR,
          [
            { y: 12, o: 1 },
            { y: 36, o: 1 },
            { y: 140, o: 0 },
          ],
          1500,
          { delay: 500, easing: 'ease-in' },
        );
        return 2200;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide('kite-1');
      const own = s.findAll(':scope > [data-name="star"]');
      own.forEach((e) => s.set(e, { o: 0 }));
      s.draw('ma-1', ma({ l: 20, r: 25 }));
      s.draw('uma-1', uma({ l: 15, r: 15, m: 'sad' }));
      s.add('bright', at(490, 75, 1, `<g id="wish">${star(0, 0, 15, '#ffd23e')}</g>`));
      s.hide('wish');
    },
    beats: [
      (s) => {
        speak(s, 'ma-1', ma, { l: 20, r: 145 }, 1200);
        s.later(900, () => s.draw('uma-1', uma({ l: 20, r: 40, m: '' })));
        s.move('uma-1', [{ turn: 5 }, {}], 900, { delay: 800 });
        return 1700;
      },
      (s) => {
        s.pop('wish');
        ['#ffd23e', '#ff7bac', '#7fe0c0', '#8fd3ea', '#ffd23e', '#ff7bac'].forEach((c, i) =>
          s.later(i * 330, () => s.draw('wish', star(0, 0, i % 2 ? 17 : 13, c))),
        );
        s.move(
          'wish',
          [
            { turn: 45, o: 1 },
            { turn: 90, o: 1 },
          ],
          1700,
          { delay: 660 },
        );
        s.later(700, () => s.draw('uma-1', uma({ l: 20, r: 140 })));
        return 2500;
      },
      (s) => {
        s.fade('wish', 250);
        s.set('kite-1', { size: 0.2, o: 0 });
        s.move(
          'kite-1',
          [
            { size: 2.2, o: 1 },
            { size: 1.9, turn: 12, o: 1 },
            { size: 2, turn: -10, o: 1 },
            { size: 1.9, o: 1 },
          ],
          1800,
        );
        moveAll(s, ':scope > [data-name="star"]', [{ o: 1 }, { o: 0.3 }, { o: 1 }, { o: 0.3 }, { o: 1 }], 1900, 300);
        s.draw('uma-1', uma({ l: 140, r: 140 }));
        s.hop('uma-1', 5, 34, 420);
        s.later(600, () => s.draw('ma-1', ma({ l: 120, r: 140 })));
        heartsRise(s, 'hearts', 290, 130, 4, 500);
        return 3000;
      },
    ],
  },
];
