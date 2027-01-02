// बादल की आकृति: the animation notes in stories/hi/day-12.json, turned into movement.
import { characters, ln } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import { away, enter, poses, shake, speak } from '../../effects';
import type { Scene } from '../../scene';
import { splash } from '../../splash';

const { uma, amrita } = characters;

/** One cloud melts into the next. */
const become = (s: Scene, from: string, to: string, delay = 0) => {
  s.move(
    from,
    [
      { size: 1.08, o: 1 },
      { size: 0.8, o: 0 },
    ],
    800,
    { delay },
  );
  s.set(to, { size: 0.7, o: 0 });
  s.move(to, [{ size: 1.1, o: 1 }, { o: 1 }], 900, { delay: delay + 350 });
};
const wind = (s: Scene, id: string) => {
  s.add(id, ln('M40 90H240q24 0 24 -20t-20 -16M-20 180H170M90 245H330q22 0 22 20t-18 14', '#fff', 7));
  s.set(id, { x: -350, o: 0 });
  s.move(
    id,
    [
      { x: -60, o: 1 },
      { x: 240, o: 1 },
      { x: 560, o: 0 },
    ],
    1500,
  );
};
const point = (s: Scene, happy = true) => {
  s.draw('uma-1', uma({ l: 20, r: 130, m: happy ? 'happy' : 'scared' }));
  s.draw('amrita-1', amrita({ l: 20, r: 130, m: happy ? 'happy' : 'scared' }));
};

export const day12: Choreography = [
  {
    setup: (s) => {
      away(s, -1, 'puff');
      s.set('uma-1', { x: 1100 });
      s.draw('uma-1', uma());
      s.draw('amrita-1', amrita());
    },
    beats: [
      (s) => {
        enter(s, ['uma-1'], 640, 1900);
        poses(
          s,
          'amrita-1',
          amrita,
          Array.from({ length: 8 }, (_, i) => [300 + i * 200, { l: 20, r: i % 2 ? 120 : 155 }]),
        );
        return 2100;
      },
      (s) => {
        s.add('shine', '<rect x="-2400" y="-2400" width="5600" height="2690" fill="#fff"/>', 'sun-1');
        s.set('shine', { o: 0 });
        s.move('shine', [{ o: 0.35 }, { o: 0 }], 1300);
        point(s);
        return 1400;
      },
      (s) => {
        s.set('puff', { x: -720 });
        s.move('puff', [{ x: -300, y: -8 }, {}], 2100);
        return 2200;
      },
    ],
  },
  {
    setup: (s) => s.hide('elephant'),
    beats: [
      (s) => {
        become(s, 'puff', 'elephant', 200);
        s.move('elephant', [{ y: -6 }, {}], 900, { delay: 1500 });
        return 2500;
      },
      (s) => {
        speak(s, 'uma-1', uma, { l: 20, r: 130 }, 1300);
        s.hop('uma-1', 2, 24, 380);
        s.later(500, () => s.draw('amrita-1', amrita({ l: 130, r: 130 })));
        s.find('trunk').style.transformOrigin = '112px -28px';
        s.move('trunk', [{ turn: -35 }, { turn: 12 }, { turn: -35 }, {}], 1800, { delay: 300 });
        return 2200;
      },
    ],
  },
  {
    setup: (s) => s.hide('fish'),
    beats: [
      (s) => {
        wind(s, 'gust');
        shake(s, 'elephant', 700, 3);
        become(s, 'elephant', 'fish', 700);
        return 2300;
      },
      (s) => {
        s.move(
          'fish',
          [
            { x: 90, y: -30, turn: -12 },
            { x: 150, y: 20, turn: 14 },
            { x: 60, y: 50, sx: -1, turn: 8 },
            { x: -110, y: 20, sx: -1, turn: -8 },
            { x: -120, y: -30, turn: -10 },
            {},
          ],
          2900,
        );
        point(s);
        s.hop('amrita-1', 2, 20, 380, 500);
        return 3000;
      },
    ],
  },
  {
    setup: (s) => s.hide('deer'),
    beats: [
      (s) => {
        wind(s, 'gust');
        shake(s, 'fish', 1000, 4);
        return 1300;
      },
      (s) => {
        become(s, 'fish', 'deer');
        s.move(
          'deer',
          [
            { x: -60, y: -60, turn: -14 },
            { x: -20, turn: 8 },
            { x: 40, y: -60, turn: -14 },
            { x: 80, turn: 8 },
            { x: 40, y: -50, turn: -10 },
            {},
          ],
          2400,
          { delay: 1300 },
        );
        s.later(1500, () => s.draw('uma-1', uma({ l: 140, r: 140 })));
        s.later(1500, () => s.draw('amrita-1', amrita({ l: 140, r: 140 })));
        return 3800;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide('tiger');
      s.set('puff', { x: 720 });
      s.add('gloom', '<rect x="-2400" y="-2400" width="5600" height="2810" fill="#20263a"/>');
      s.set('gloom', { o: 0 });
      point(s);
    },
    beats: [
      (s) => {
        s.move('puff', [{}], 1900);
        s.move('gloom', [{ o: 0.22 }], 1900);
        s.later(1200, () => s.draw('uma-1', uma({ l: 20, r: 60, m: '' })));
        s.later(1200, () => s.draw('amrita-1', amrita({ l: 30, r: 30, m: '' })));
        return 2000;
      },
      (s) => {
        become(s, 'puff', 'tiger');
        s.find('jaws').style.transformOrigin = '0px 36px';
        s.move('jaws', [{ sy: 0.3 }, {}, { sy: 0.3 }, { sy: 1.15 }, {}], 1500, { delay: 1300 });
        shake(s, 'tiger', 1500, 2, 1300);
        return 3000;
      },
      (s) => {
        // She hides behind Uma.
        s.draw('amrita-1', amrita({ l: 120, r: 120, m: 'scared', k: 1 }));
        s.move('amrita-1', [{ y: -30 }, {}, { x: 50 }], 900);
        s.svg.insertBefore(s.find('amrita-1').parentElement!, s.find('uma-1').parentElement);
        s.later(900, () => shake(s, 'amrita-1', 900, 2, 0, { x: 50 }));
        s.later(600, () => s.draw('uma-1', uma({ l: 90, r: 90, m: '' })));
        return 2000;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide('rain-1', 'pools');
      s.draw('uma-1', uma({ l: 30, r: 90, m: '' }));
      s.draw('amrita-1', amrita({ l: 40, r: 40, m: 'scared' }));
    },
    beats: [
      (s) => {
        s.rainfall('rain-1');
        s.show('rain-1', 600, 200);
        [0, 1, 2].forEach((i) => splash(s, `tap-${i}`, 400 + i * 110, 385, i * 450, 2));
        s.move(
          'tiger',
          [
            { sy: 1.15, o: 1 },
            { y: 30, sy: 1.5, sx: 0.8, o: 0.7 },
            { y: 90, sy: 1.8, sx: 0.6, o: 0 },
          ],
          2300,
          { delay: 400 },
        );
        s.later(1700, () => s.draw('amrita-1', amrita({ l: 30, r: 30, m: '' })));
        return 2900;
      },
      (s) => {
        s.set('pools', { o: 0 });
        s.move('pools', [{ o: 1 }], 1000);
        [150, 330, 560, 680].forEach((x, i) => splash(s, `drop-${i}`, x, 388, 200 + i * 250, 2.2));
        point(s);
        return 1700;
      },
      (s) => {
        s.dance('amrita-1', amrita, 2900);
        s.dance('uma-1', uma, 2300, 700);
        [0, 1, 2, 3, 4, 5].forEach((i) => splash(s, `step-${i}`, i % 2 ? 250 : 110, 390, 300 + i * 450, 2.4));
        return 3200;
      },
    ],
  },
];
