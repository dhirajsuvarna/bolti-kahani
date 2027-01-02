// गोल रोटी: the animation notes in stories/hi/day-16.json, turned into movement.
import { at, characters, el, ln, type Pose, things } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import { away, chew, glide, heartsRise, LINES, moveAll, poses, setAll, speak, toss } from '../../effects';
import type { Scene } from '../../scene';

const { uma, nani, donkey } = characters;
const { roti } = things;

const legs = (step: number) =>
  ln(step % 2 ? 'M-12 38L-26 52h-9M12 38L10 58h9' : 'M-12 38L-10 58h-9M12 38L26 52h9', '#8a5a2a', 5);
/** The roti with running legs, standing where the picture has it. */
const runner = (s: Scene, x: number, y: number, size: number) => {
  s.find('roti-1').parentElement!.style.opacity = '0';
  s.add('chased', at(x, y, size, `<g id="runner">${legs(0)}${roti(0, 'happy')}</g>`));
};
const running = (s: Scene, ms: number, delay = 0, mood: Pose['m'] = 'happy') => {
  for (let i = 0; i * 120 < ms; i++) s.later(delay + i * 120, () => s.draw('runner', legs(i) + roti(i * 30, mood)));
};
const hopAlong = (s: Scene, who: string, from: number, ms = 1500) => {
  const hops = 5;
  s.set(who, { x: from });
  s.move(
    who,
    Array.from({ length: hops }, (_, i) => [
      { x: from * (1 - (i + 0.5) / hops), y: -30 },
      { x: from * (1 - (i + 1) / hops), y: 0 },
    ]).flat(),
    ms,
  );
};
const CLOCK = `${el(0, 0, 44, 44, '#fff')}<circle r="44" fill="none" stroke="#d6336c" stroke-width="8"/><g id="hour">${ln('M0 0V-20', '#2b1a12', 6)}</g><g id="minute">${ln('M0 0V-32', '#2b1a12', 5)}</g>`;

export const day16: Choreography = [
  {
    setup: (s) => {
      s.add('clock', at(700, 105, 1, CLOCK));
      s.set('hour', { turn: -60 });
      s.hide('roti-1');
      s.add('dough', at(570, 272, 1, `<g id="lump">${el(0, 0, 36, 24, '#c9a062') + el(0, -2, 32, 20, '#ecca92')}</g>`));
      s.draw('nani-1', nani({ l: 20, r: 20 }));
    },
    beats: [
      (s) => {
        s.move('hour', [{ turn: 30 }], 1700, { easing: 'linear' });
        s.move('minute', [{ turn: 1080 }], 1700, { easing: 'linear' });
        return 1900;
      },
      (s) => {
        poses(
          s,
          'nani-1',
          nani,
          Array.from({ length: 9 }, (_, i) => [i * 220, { l: 20, r: i % 2 ? 68 : 92 }]),
        );
        s.move(
          'lump',
          [
            { sy: 0.5, sx: 1.2 },
            { sy: 0.8, sx: 1.1 },
            { sy: 0.4, sx: 1.4 },
            { sy: 0.7, sx: 1.2 },
            { sy: 0.3, sx: 1.5 },
          ],
          1700,
        );
        s.fade('lump', 150, 1750);
        s.later(1700, () => s.pop('roti-1'));
        return 2500;
      },
      (s) => {
        s.draw('roti-1', roti(0, 'happy'));
        s.move('roti-1', [{ size: 1.35 }, { size: 1.15 }, { size: 1.3 }, { size: 1.2 }], 1400);
        s.later(500, () => s.draw('nani-1', nani({ l: 100, r: 100 })));
        return 1800;
      },
    ],
  },
  {
    setup: (s) => {
      runner(s, 520, 300, 1.3);
      s.set('runner', { x: -350, y: 32, size: 0.55 });
      setAll(s, LINES, { o: 0 });
      s.set('nani-1', { x: -160, o: 0 });
    },
    beats: [
      (s) => {
        // She spins in the doorway, then runs.
        for (let i = 0; i < 10; i++) s.later(i * 100, () => s.draw('runner', roti(i * 72, 'happy')));
        s.move(
          'runner',
          [
            { x: -350, y: 10, size: 0.7 },
            { x: -340, y: 32, size: 0.7 },
          ],
          1000,
        );
        running(s, 3000, 1000);
        s.move('runner', [{ x: -230, y: 0, size: 0.8 }, { x: -110, y: 15, size: 0.9 }, { y: -8 }, {}], 1500, {
          delay: 1000,
        });
        s.move('nani-1', [{ x: -120, o: 1 }, { x: -60, y: -12, o: 1 }, { o: 1 }], 1200, { delay: 1500 });
        poses(s, 'nani-1', nani, [
          [2200, { l: 150, r: 120, m: 'scared' }],
          [2500, { l: 115, r: 150, m: 'scared' }],
          [2800, { l: 150, r: 120, m: 'scared' }],
        ]);
        moveAll(s, LINES, [{ o: 1 }, { o: 1 }, { x: 60, o: 0 }], 1300, 2100);
        s.later(2500, () =>
          s.move('runner', [{ x: 160, y: -12 }, { x: 330 }, { x: 560, y: -12 }], 1300, { easing: 'ease-in' }),
        );
        return 3900;
      },
    ],
  },
  {
    setup: (s) => {
      runner(s, 610, 310, 1.15);
      s.set('runner', { x: -90 });
      s.set('tree-1', { x: 420 });
      s.set('parrot-1', { x: -600, y: -60 });
      setAll(s, LINES, { o: 0 });
    },
    beats: [
      (s) => {
        // The tree goes by as they run.
        s.move('tree-1', [{ x: -60 }], 2600, { easing: 'linear' });
        running(s, 2600);
        s.move(
          'runner',
          [{ x: -60, y: -12 }, { x: -60 }, { x: -40, y: -12 }, { x: -30 }, { x: -20, y: -12 }, {}],
          2500,
        );
        glide(s, 'parrot-1', [{ x: -500, y: -60 }, { x: -160, y: 20 }, { x: -20, y: -10 }, { x: 20, y: 10 }, {}], 2500);
        moveAll(s, LINES, [{ o: 1 }, { o: 0.3 }, { o: 1 }], 2400);
        return 2700;
      },
      (s) => {
        running(s, 2200);
        s.move('tree-1', [{ x: -420 }], 2200, { easing: 'linear' });
        s.move(
          'runner',
          [{ y: -26, turn: -8 }, { turn: 8 }, { y: -26, turn: -8 }, {}, { x: 180, y: -12 }, { x: 560 }],
          2200,
        );
        moveAll(
          s,
          LINES,
          [
            { x: 60, o: 1 },
            { x: 300, o: 0 },
          ],
          900,
          1300,
        );
        glide(s, 'parrot-1', [{}, { x: 30, y: -20 }, { x: 90, y: 10 }], 2000);
        return 2400;
      },
    ],
  },
  {
    setup: (s) => {
      runner(s, 690, 310, 1);
      setAll(s, LINES, { o: 0 });
      away(s, -1, 'peacock-1', 'donkey-1');
      s.set('parrot-1', { x: -500 });
    },
    beats: [
      (s) => {
        running(s, 1900);
        hopAlong(s, 'peacock-1', -700, 1800);
        moveAll(s, LINES, [{ o: 1 }, { o: 0.3 }, { o: 1 }], 1800);
        return 1900;
      },
      (s) => {
        running(s, 1900);
        hopAlong(s, 'donkey-1', -480, 1700);
        s.hop('peacock-1', 4, 24, 430);
        return 1900;
      },
      (s) => {
        running(s, 2200);
        glide(s, 'parrot-1', [{ x: -300, y: -30 }, { y: 10 }, {}], 1200);
        poses(
          s,
          'donkey-1',
          donkey,
          Array.from({ length: 10 }, (_, i) => [
            i * 210,
            { l: i % 2 ? 120 : 150, r: i % 2 ? 150 : 120, k: 1, m: i % 2 ? 'happy' : 'sing' },
          ]),
        );
        s.hop('donkey-1', 5, 28, 420);
        s.hop('peacock-1', 5, 24, 420, 100);
        s.move('runner', [{ y: -16 }, {}, { y: -16 }, {}, { y: -16 }, {}], 2100);
        return 2300;
      },
    ],
  },
  {
    setup: (s) => {
      ['star-1', 'star-2', 'star-3'].forEach((e) => s.hide(e));
      s.set('roti-1', { x: -520 });
      away(s, -1, 'peacock-1');
      s.draw('uma-1', uma({ l: 20, r: 20, m: '' }));
    },
    beats: [
      (s) => {
        for (let i = 0; i < 11; i++) s.later(i * 120, () => s.draw('roti-1', roti(i * 60, 'happy')));
        s.move('roti-1', [{ x: 12 }, { x: -26, y: -14 }, {}], 1700, { easing: 'ease-out' });
        s.later(1150, () => {
          s.draw('roti-1', roti(130, 'scared'));
          s.draw('uma-1', uma({ l: 60, r: 60, m: 'scared' }));
          ['star-1', 'star-2', 'star-3'].forEach((e, i) => {
            s.set(e, { o: 0 });
            s.move(e, [{ o: 1 }, { o: 0.2 }, { o: 1 }, { o: 0 }], 1400, { delay: i * 120 });
          });
        });
        s.move('roti-1', [{ turn: 10 }, { turn: -10 }, { turn: 5 }, {}], 900, { delay: 1800 });
        hopAlong(s, 'peacock-1', -300, 1900);
        return 2900;
      },
      (s) => {
        poses(s, 'uma-1', uma, [
          [0, { l: 30, r: 20 }],
          [500, { l: 75, r: 20 }],
          [1000, { l: 150, r: 110 }],
        ]);
        s.move('uma-1', [{ turn: -8 }, {}], 900);
        s.later(600, () => s.draw('roti-1', roti(130, '')));
        s.move(
          'roti-1',
          [
            { x: -5, y: -60 },
            { x: -20, y: -165 },
          ],
          900,
          { delay: 450 },
        );
        heartsRise(s, 'hearts', 430, 110, 2, 1200);
        return 2400;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide('roti-1', 'roti-3', 'roti-4');
      s.set('roti-2', { size: 1.5 });
      s.draw('nani-1', nani({ l: 25, r: 25 }));
    },
    beats: [
      (s) => {
        toss(s, 'roti-3', { x: 130, y: -8 }, {}, 60, 700, 200);
        toss(s, 'roti-4', { x: -110, y: -92 }, { size: 1.2 }, 40, 700, 900);
        s.move('roti-2', [{ size: 1.2 }, {}], 900, { delay: 200 });
        chew(s, 'donkey-1', donkey, { l: 60, r: 60 }, 1300, 1000);
        chew(s, 'uma-1', uma, { l: 60, r: 60 }, 1100, 1500);
        s.move('parrot-1', [{ turn: 14 }, {}, { turn: 14 }, {}], 900, { delay: 1700 });
        s.later(2650, () => s.draw('uma-1', uma({ l: 60, r: 60 })));
        s.later(2400, () => s.draw('donkey-1', donkey({ l: 60, r: 60 })));
        return 2900;
      },
      (s) => {
        // Everyone sits down.
        for (const w of ['uma-1', 'donkey-1']) s.move(w, [{ sy: 0.86 }], 500, { delay: 300 });
        for (const w of ['roti-2', 'roti-3']) s.move(w, [{ y: 12 }], 500, { delay: 300 });
        speak(s, 'nani-1', nani, { l: 80, r: 30 }, 2400);
        s.later(800, () => s.pop('roti-1'));
        s.add('another', at(528, 205, 0.8, `<g id="roti-5">${roti(40, 'happy')}</g>`), 'nani-1');
        s.hide('roti-5');
        s.later(1400, () => s.pop('roti-5'));
        heartsRise(s, 'hearts', 380, 130, 4, 1600);
        return 3700;
      },
    ],
  },
];
