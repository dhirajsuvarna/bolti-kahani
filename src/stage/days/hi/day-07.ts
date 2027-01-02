// चुप कछुआ: the animation notes in stories/hi/day-07.json, turned into movement.
import { characters, el } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import {
  away,
  enter,
  heartsRise,
  hideAll,
  LINES,
  notesRise,
  poses,
  setAll,
  moveAll,
  shake,
  speak,
} from '../../effects';

const { uma, donkey, turtle } = characters;

export const day07: Choreography = [
  {
    setup: (s) => {
      s.set('sun-1', { y: 190 });
      s.draw('turtle-1', turtle());
      away(s, -1, 'turtle-1');
    },
    beats: [
      (s) => {
        s.move('sun-1', [{ y: -70 }], 1800, { easing: 'ease-out' });
        return 1900;
      },
      (s) => {
        enter(s, ['turtle-1'], -560, 2600);
        return 2700;
      },
      (s) => {
        s.draw('turtle-1', turtle('shy'));
        s.move('turtle-1', [{ sy: 0.93 }, { sy: 0.96 }], 900);
        return 1400;
      },
    ],
  },
  {
    setup: (s) => s.draw('uma-1', uma({ l: 20, r: 20 })),
    beats: [
      (s) => {
        s.move('uma-1', [{ turn: 7 }, { turn: 7 }, { turn: 3 }], 1700);
        for (let i = 0; i < 8; i++)
          s.later(i * 200, () => s.draw('uma-1', uma({ l: 20, r: i % 2 ? 110 : 145, m: i % 3 ? 'sing' : 'happy' })));
        s.later(1700, () => s.draw('uma-1', uma({ l: 20, r: 90 })));
        return 1900;
      },
      (s) => {
        // Three silent dots.
        s.add('dots', [0, 1, 2].map((i) => `<g>${el(610 + i * 24, 215, 7, 7, '#fff')}</g>`).join(''));
        s.findAll('[id="dots"] > g').forEach((dot, i) => {
          s.set(dot, { o: 0 });
          s.move(dot, [{ y: -8, o: 1 }, { o: 1 }], 350, { delay: 250 + i * 380 });
        });
        s.move('turtle-1', [{ x: 5 }, { x: -5 }, { x: 5 }, {}], 1200, { delay: 200 });
        return 1900;
      },
    ],
  },
  {
    setup: (s) => {
      hideAll(s, 'note');
      setAll(s, LINES, { o: 0 });
      s.draw('donkey-1', donkey({ l: 30, r: 30 }));
      s.draw('turtle-1', turtle('shy'));
    },
    beats: [
      (s) => {
        poses(
          s,
          'donkey-1',
          donkey,
          Array.from({ length: 9 }, (_, i) => [
            i * 240,
            { l: i % 2 ? 100 : 130, r: i % 2 ? 130 : 100, m: i % 2 ? 'shut' : 'sing' },
          ]),
        );
        s.hop('donkey-1', 4, 14, 500);
        notesRise(s, 'song', 240, 150, 5, 350);
        return 2400;
      },
      (s) => {
        shake(s, 'turtle-1', 1300, 2);
        notesRise(s, 'song-2', 240, 150, 3, 350);
        return 1400;
      },
      (s) => {
        s.draw('turtle-1', turtle('', 1));
        s.move('turtle-1', [{ y: -26 }, { sy: 0.88 }, {}], 600);
        moveAll(s, LINES, [{ o: 1 }, { o: 1 }, { o: 0 }], 1100);
        s.later(700, () => s.draw('donkey-1', donkey({ l: 40, r: 40, m: '' })));
        return 1500;
      },
    ],
  },
  {
    setup: (s) => away(s, -1, 'uma-1', 'rose-1'),
    beats: [
      (s) => {
        enter(s, ['uma-1', 'rose-1'], -420, 2200);
        return 2400;
      },
      (s) => {
        s.add('glow', el(280, 220, 60, 60, '#ff5a7a', 'opacity=".35"'), 'rose-1');
        s.find('glow').style.transformOrigin = '280px 220px';
        s.set('glow', { size: 0.3, o: 0 });
        s.move(
          'glow',
          [
            { size: 1.2, o: 1 },
            { size: 0.9, o: 0.7 },
            { size: 1.2, o: 1 },
            { size: 1, o: 0.5 },
          ],
          1900,
        );
        s.move('rose-1', [{ size: 1.25 }, { size: 1.05 }, { size: 1.2 }, { size: 1.05 }], 1700);
        return 2000;
      },
    ],
  },
  {
    setup: (s) => {
      setAll(s, LINES, { o: 0 });
      s.draw('uma-1', uma({ l: 20, r: 20, m: '' }));
      s.draw('turtle-1', turtle('', 1));
    },
    beats: [
      (s) => {
        shake(s, 'turtle-1', 1200, 3);
        s.later(500, () => s.draw('uma-1', uma({ l: 40, r: 60 })));
        return 1400;
      },
      (s) => {
        s.draw('turtle-1', turtle('shy'));
        s.move('turtle-1', [{ x: -12, sx: 1.05 }, {}], 600);
        moveAll(s, LINES, [{ o: 1 }, { o: 0 }], 900);
        // He sniffs the rose.
        s.move('turtle-1', [{ x: -14, turn: -3 }, { x: -14, turn: -3 }, {}], 1200, { delay: 800 });
        s.move('rose-1', [{ turn: 8 }, { turn: -4 }, {}], 900, { delay: 1100 });
        s.later(1500, () => s.draw('turtle-1', turtle()));
        s.later(700, () => s.draw('uma-1', uma({ l: 120, r: 120 })));
        return 2300;
      },
    ],
  },
  {
    setup: (s) => {
      hideAll(s, 'note');
      s.draw('turtle-1', turtle());
      s.draw('uma-1', uma({ l: 40, r: 40 }));
      s.draw('donkey-1', donkey({ l: 30, r: 30 }));
    },
    beats: [
      (s) => {
        s.move('turtle-1', [{ turn: 3, y: -8 }, {}, { turn: -3, y: -8 }, {}, { turn: 3, y: -8 }, {}], 2000);
        heartsRise(s, 'hearts', 520, 230, 2, 300);
        return 2100;
      },
      (s) => {
        for (let i = 0; i < 11; i++)
          s.later(i * 250, () => {
            s.draw('turtle-1', turtle(i % 2 ? '' : 'sing'));
            s.draw('donkey-1', donkey({ l: i % 2 ? 90 : 130, r: i % 2 ? 130 : 90, m: i % 2 ? 'sing' : 'shut' }));
          });
        s.later(2750, () => s.draw('turtle-1', turtle('sing')));
        s.move('turtle-1', [{ turn: 3, y: -8 }, {}, { turn: -3, y: -8 }, {}, { turn: 3, y: -8 }, {}], 2700);
        s.dance('uma-1', uma, 2700);
        notesRise(s, 'song', 560, 190, 4, 600);
        notesRise(s, 'song-2', 660, 130, 4, 600, 300);
        speak(s, 'uma-1', uma, { l: 130, r: 130 }, 300, 2750);
        return 3200;
      },
    ],
  },
];
