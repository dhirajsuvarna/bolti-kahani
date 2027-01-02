// ढोल कौन बजा रहा है?: the animation notes in stories/hi/day-18.json, turned into movement.
import { characters, el, ln, star } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import { away, enter, glide, notesRise, poses, shake, speak } from '../../effects';
import type { Scene } from '../../scene';

const { uma, amrita, crow } = characters;

/** One beat of the drum: it jumps, and its lines flash. */
const thump = (s: Scene, delay: number) => {
  s.move('dhol', [{ y: -16, size: 1.07, turn: -4 }, { size: 0.97 }, {}], 360, { delay });
  s.move(
    'beats',
    [
      { size: 1.1, o: 1 },
      { size: 1.25, o: 0 },
    ],
    420,
    { delay },
  );
};
const tailShake = (s: Scene, ms = 900, delay = 0) =>
  s.move('peacock-1', [{ sx: 1.15 }, { sx: 0.95 }, { sx: 1.15 }, { sx: 0.95 }, {}], ms, { delay });
/** The crow sits on a flipped branch of the picture, so only his drawing changes here. */
const pecking = (s: Scene, times: number, delay = 0) => {
  for (let i = 0; i < times; i++) {
    s.move('crow-1', [{ turn: 22, y: 6 }, {}], 300, { delay: delay + i * 380 });
    s.move('dhol', [{ y: 6, sy: 0.96 }, { y: -8 }, {}], 320, { delay: delay + i * 380 + 120 });
  }
};

export const day18: Choreography = [
  {
    setup: (s) => {
      s.add(
        'booms',
        [0, 1, 2]
          .map(
            (i) =>
              `<g>${ln(`M${228 + i * 26} ${75 - i * 8}q${22 + i * 6} ${30 + i * 8} 0 ${60 + i * 16}`, '#ffe08a', 8)}</g>`,
          )
          .join(''),
      );
      s.findAll('[id="booms"] > g').forEach((b) => s.set(b, { o: 0 }));
    },
    beats: [
      (s) => {
        s.move('clock', [{ turn: 3 }, { turn: -3 }, { turn: 3 }, { turn: -3 }, {}], 2100);
        s.move('blanket', [{ y: -5, sy: 1.01 }, {}, { y: -5, sy: 1.01 }, {}], 2200);
        s.move('sleeper', [{ y: -2 }, {}, { y: -2 }, {}], 2200);
        return 2300;
      },
      (s) => {
        // Three beats: sound comes through the window and the bed jumps.
        [500, 1100, 1700].forEach((t) => {
          s.findAll('[id="booms"] > g').forEach((b, i) =>
            s.move(b, [{ o: 1 }, { x: 14, o: 0 }], 420, { delay: t + i * 60 }),
          );
          for (const w of ['sleeper', 'blanket']) s.move(w, [{ y: -12 }, {}], 260, { delay: t + 40 });
          s.move('clock', [{ y: -8, turn: 6 }, {}], 260, { delay: t + 40 });
        });
        return 2500;
      },
    ],
  },
  {
    setup: (s) => {
      // Lying down, until she sits up.
      s.set('uma-1', { y: 70, o: 0 });
      s.draw('uma-1', uma({ l: 20, r: 20, m: 'shut' }));
    },
    beats: [
      (s) => {
        s.move('uma-1', [{ y: 40, o: 1 }, { y: -14, o: 1 }, { o: 1 }], 600);
        s.later(200, () => s.draw('uma-1', uma({ l: 60, r: 60, m: 'scared' })));
        speak(s, 'uma-1', uma, { l: 60, r: 60, m: 'scared' }, 1600, 700);
        return 2600;
      },
      (s) => {
        // She climbs over the blanket and goes to the window.
        s.move(
          'uma-1',
          [
            { x: 90, y: -50 },
            { x: 190, y: 10 },
          ],
          900,
        );
        s.later(450, () => s.svg.append(s.find('uma-1').parentElement!));
        s.later(900, () => s.draw('uma-1', uma({ l: 20, r: 110, m: '' })));
        s.move(
          'uma-1',
          [
            { x: 200, y: 10, turn: 6 },
            { x: 200, y: 10, turn: 6 },
            { x: 180, y: 10, turn: -4 },
            { x: 190, y: 10 },
          ],
          1500,
          { delay: 1000 },
        );
        return 2700;
      },
    ],
  },
  {
    setup: (s) => {
      away(s, -1, 'uma-1', 'peacock-1');
      s.draw('uma-1', uma({ l: 40, r: 40, m: '' }));
    },
    beats: [
      (s) => {
        enter(s, ['uma-1'], -430, 2300);
        enter(s, ['peacock-1'], -400, 2300, 500);
        return 3000;
      },
      (s) => {
        tailShake(s, 1500);
        s.hop('peacock-1', 2, 20, 420);
        notesRise(s, 'call', 190, 250, 2, 400);
        s.later(700, () => s.draw('uma-1', uma({ l: 20, r: 130, m: '' })));
        return 2100;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('beats', { o: 0 });
      away(s, -1, 'uma-1', 'peacock-1');
      s.draw('uma-1', uma({ l: 30, r: 60, m: '' }));
    },
    beats: [
      (s) => {
        enter(s, ['uma-1', 'peacock-1'], -420, 1900);
        [1700, 2300].forEach((t) => thump(s, t));
        s.later(1900, () => s.draw('uma-1', uma({ l: 20, r: 95, m: '' })));
        return 2900;
      },
      (s) => {
        [0, 550, 1100, 1650].forEach((t) => thump(s, t));
        s.later(500, () => s.draw('uma-1', uma({ l: 95, r: 60, m: 'scared' })));
        s.move('uma-1', [{ x: -60, y: -14 }, { x: -60 }], 500, { delay: 500 });
        s.later(1050, () => shake(s, 'uma-1', 1100, 2, 0, { x: -60 }));
        s.later(1050, () => shake(s, 'peacock-1', 1100, 2));
        return 2400;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('crow-1', { y: 120, o: 0 });
      s.set('sticks', { y: 120, o: 0 });
      s.draw('uma-1', uma({ l: 95, r: 60, m: 'scared' }));
    },
    beats: [
      (s) => {
        for (const w of ['crow-1', 'sticks']) s.move(w, [{ y: -35, o: 1 }, { o: 1 }], 800, { delay: 300 });
        s.move('sticks', [{ turn: 10, o: 1 }, { turn: -10, o: 1 }, { o: 1 }], 800, { delay: 1100 });
        s.later(700, () => s.draw('uma-1', uma({ l: 110, r: 110 })));
        s.hop('uma-1', 1, 24, 400, 700);
        return 2100;
      },
      (s) => {
        // He hides the sticks behind the drum and bows.
        s.move('sticks', [{ y: 90, o: 0 }], 400);
        s.move('crow-1', [{ turn: 16 }, { turn: 16 }, {}, { turn: 10 }, {}, { turn: 10 }, {}], 2500, { delay: 300 });
        s.later(1500, () => s.draw('uma-1', uma({ l: 20, r: 60 })));
        tailShake(s, 900, 1700);
        return 3000;
      },
    ],
  },
  {
    setup: (s) => {
      s.add('dark', '<rect x="-2400" y="-2400" width="5600" height="2810" fill="#1d2550"/>', 'crow-1');
      s.set('dark', { o: 0.72 });
      s.set('morning', { y: 230, o: 0 });
      away(s, -1, 'amrita-1');
      s.draw('uma-1', uma());
      s.add(
        'idea',
        `${el(430, 90, 62, 46, '#fff')}<g id="idea-moon">${el(430, 90, 24, 24, '#ffe08a')}${el(440, 83, 20, 20, '#fff')}</g><g id="idea-sun">${star(430, 90, 15, '#ff9a1f')}${el(430, 90, 17, 17, '#ffd23e')}</g>`,
      );
      s.hide('idea', 'idea-sun');
    },
    beats: [
      (s) => {
        speak(s, 'uma-1', uma, { l: 20, r: 130 }, 1300);
        s.show('idea', 250, 100);
        s.move('crow-1', [{ turn: 8 }, {}], 500, { delay: 1000 });
        speak(s, 'uma-1', uma, { l: 20, r: 110 }, 1300, 1600);
        s.fade('idea-moon', 250, 1600);
        s.show('idea-sun', 250, 1700);
        s.move('crow-1', [{ turn: 8 }, {}, { turn: 8 }, {}], 900, { delay: 2300 });
        return 3400;
      },
      (s) => {
        s.fade('idea', 300);
        s.draw('crow-1', crow(1));
        glide(s, 'crow-1', [{}, { x: 120, y: -90 }, { x: 420, y: -230 }], 1600);
        poses(
          s,
          'uma-1',
          uma,
          Array.from({ length: 7 }, (_, i) => [200 + i * 220, { l: 20, r: i % 2 ? 120 : 155 }]),
        );
        return 1900;
      },
      (s) => {
        s.move('morning', [{ y: 60, o: 1 }, { o: 1 }], 1500, { easing: 'ease-out' });
        s.move('dark', [{ o: 0 }], 1400);
        glide(s, 'crow-1', [{ x: 420, y: -230 }, { x: 120, y: -80 }, {}], 1300, 300);
        s.later(1650, () => s.draw('crow-1', crow()));
        enter(s, ['amrita-1'], -300, 1100, 400);
        pecking(s, 8, 1700);
        notesRise(s, 'song', 560, 150, 7, 400, 1700);
        s.later(1750, () => {
          s.dance('uma-1', uma, 3000);
          s.dance('amrita-1', amrita, 3000, 120);
          s.hop('peacock-1', 6, 22, 480);
        });
        tailShake(s, 2800, 1800);
        return 5100;
      },
    ],
  },
];
