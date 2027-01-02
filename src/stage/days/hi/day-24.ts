// उमा का जन्मदिन: the animation notes in stories/hi/day-24.json, turned into movement.
import { at, characters, el, ln, things } from '../../../../art/art.mjs';
import type { Pose } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import {
  away,
  chew,
  fromMiddle,
  glide,
  heartsRise,
  hideAll,
  notesRise,
  poses,
  setAll,
  shake,
  speak,
  toss,
} from '../../effects';
import type { Scene } from '../../scene';

const { uma, amrita, donkey, tiger, elephant, cow, mouse, cat } = characters;
const TEAR = ':scope > path[fill="#5bb8e8"]';
const CONFETTI = ':scope > rect[width="9"]';
const SPRAY = ':scope > path[stroke="#5bb8e0"]';
const COLOURS = ['#ff5a8a', '#ffd23e', '#5b8def', '#e3342f', '#3fae4c'];

/** Small squares of paper fall from above. */
const confetti = (s: Scene, id: string, count = 40, ms = 2600) => {
  s.add(
    id,
    Array.from(
      { length: count },
      (_, i) => `<g><rect x="${(i * 131) % 790}" y="-20" width="9" height="9" rx="2" fill="${COLOURS[i % 5]}"/></g>`,
    ).join(''),
  );
  s.findAll(`[id="${id}"] > g`).forEach((bit, i) => {
    bit.style.transformBox = 'fill-box';
    bit.style.transformOrigin = 'center';
    s.move(
      bit,
      [
        { x: 20, y: 130, turn: 120 },
        { x: -16, y: 270, turn: 260 },
        { x: 12, y: 440, turn: 420 },
      ],
      ms,
      { delay: (i * 67) % 1100, easing: 'linear' },
    );
  });
};
/** The confetti in the picture itself falls into its place. */
const settle = (s: Scene) =>
  s
    .findAll(CONFETTI)
    .forEach((bit, i) => s.move(bit, [{ x: 14, y: -90, o: 1 }, { o: 1 }], 1100, { delay: (i * 53) % 700 }));
const hideConfetti = (s: Scene) => setAll(s, CONFETTI, { y: -260, o: 0 });
const QUESTION = `${ln('M-11 -18q0 -14 12 -14t12 13q0 9 -12 14v8', '#7b3fb5', 7)}${el(1, 16, 4.5, 4.5, '#7b3fb5')}`;

export const day24: Choreography = [
  {
    setup: (s) => {
      s.draw('uma-1', uma({ l: 15, r: 15, m: 'shut' }));
      s.set('uma-1', { x: -90, sy: 0.85 });
    },
    beats: [
      (s) => {
        confetti(s, 'party');
        s.move(
          'uma-1',
          [
            { x: -90, sy: 0.87 },
            { x: -90, sy: 0.85 },
            { x: -90, sy: 0.87 },
            { x: -90, sy: 0.85 },
          ],
          2400,
        );
        return 2800;
      },
      (s) => {
        s.add('ring', ln('M112 62l-16 -16M228 62l16 -16M170 44v-22', '#d6336c', 7));
        s.set('ring', { o: 0 });
        s.move('ring', [{ o: 1 }, { o: 0 }, { o: 1 }, { o: 0 }, { o: 1 }, { o: 0 }], 1500);
        s.later(900, () => s.draw('uma-1', uma({ l: 155, r: 155, m: 'sing' })));
        s.move('uma-1', [{ x: -90, sy: 1.06 }, { x: -90 }], 900, { delay: 900 });
        s.later(1900, () => s.draw('uma-1', uma({ l: 30, r: 30 })));
        return 2400;
      },
      (s) => {
        s.walk('uma-1', 70, 1400);
        s.later(1400, () => s.draw('uma-1', uma({ l: 30, r: 120 })));
        s.move('uma-1', [{ x: 76, turn: 6 }, { x: 76, turn: 6 }, { x: 70 }], 900, { delay: 1450 });
        return 2500;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide(TEAR);
      away(s, -1, 'uma-1');
      s.draw('uma-1', uma());
      hideAll(s, 'leaf');
    },
    beats: [
      (s) => {
        s.set('uma-1', { x: -480 });
        s.walk('uma-1', -130, 1600);
        s.later(1600, () => s.draw('uma-1', uma({ l: 60, r: 60, m: '' })));
        s.move(
          'uma-1',
          [{ x: -145, turn: -5 }, { x: -145, turn: -5 }, { x: -115, turn: 5 }, { x: -115, turn: 5 }, { x: -130 }],
          1300,
          { delay: 1650 },
        );
        return 3100;
      },
      (s) => {
        speak(s, 'uma-1', uma, { l: 60, r: 60, m: 'sad' }, 1700);
        s.add(
          'doubts',
          [-60, 0, 60]
            .map((x, i) => at(250 + x, i === 1 ? 110 : 140, 1, `<g id="doubt-${i}">${QUESTION}</g>`))
            .join(''),
        );
        [0, 1, 2].forEach((i) => s.pop(`doubt-${i}`, 200 + i * 350));
        return 2400;
      },
      (s) => {
        s.fade('doubts', 400);
        s.walk('uma-1', 0, 900);
        s.later(900, () => s.draw('uma-1', uma({ l: 12, r: 12, m: 'sad' })));
        s.move('uma-1', [{ sy: 0.8 }], 600, { delay: 950 });
        s.set(TEAR, { y: 40, o: 0 });
        s.move(
          TEAR,
          [
            { y: 44, o: 1 },
            { y: 66, o: 1 },
            { y: 150, o: 0 },
          ],
          1300,
          { delay: 1600, easing: 'ease-in' },
        );
        s.findAll('[data-name="leaf"]').forEach((leaf, i) => {
          s.set(leaf, { x: 60, y: -220, o: 0 });
          s.move(leaf, [{ x: -20, y: -130, o: 1 }, { x: 30, y: -60, o: 1 }, { o: 1 }], 1800, { delay: 900 + i * 300 });
        });
        return 3200;
      },
    ],
  },
  {
    setup: (s) => {
      s.draw('uma-1', uma({ l: 15, r: 15, m: 'sad' }));
      for (const w of ['crow-1', 'letter-1']) s.set(w, { x: 900, y: -60 });
    },
    beats: [
      (s) => {
        for (const w of ['crow-1', 'letter-1']) glide(s, w, [{ x: 480, y: -90 }, { x: 200, y: 20 }, {}], 2100);
        s.later(1300, () => s.draw('uma-1', uma({ l: 20, r: 150 })));
        return 2400;
      },
      (s) => {
        s.move(
          'letter-1',
          [
            { x: -20, y: 70, turn: -10 },
            { x: 10, y: 120, size: 1.1 },
            { x: 10, y: 120, size: 1.9 },
            { x: 10, y: 120, size: 1.8 },
          ],
          1500,
        );
        s.later(600, () => s.draw('uma-1', uma({ l: 20, r: 85, m: '' })));
        // The flap opens, and a heart comes out.
        heartsRise(s, 'news', 375, 230, 3, 1300);
        speak(s, 'uma-1', uma, { l: 20, r: 85 }, 2400, 1600);
        glide(s, 'crow-1', [{}, { x: 30, y: -14 }, { x: 10, y: 10 }, {}], 3200, 600);
        s.later(4100, () => s.draw('uma-1', uma({ l: 130, r: 85 })));
        s.later(4100, () => s.hop('uma-1', 2, 24, 380));
        return 5000;
      },
    ],
  },
  {
    setup: (s) => {
      ['tiger-1', 'donkey-1', 'goat-1'].forEach((w) => s.set(w, { y: 125, o: 0 }));
      away(s, -1, 'uma-1');
      s.draw('uma-1', uma({ l: 60, r: 60, k: 1 }));
    },
    beats: [
      (s) => {
        s.set('uma-1', { x: -420 });
        s.walk('uma-1', 0, 1400);
        s.later(1400, () => s.draw('uma-1', uma({ l: 30, r: 30, m: '' })));
        return 1700;
      },
      (s) => {
        s.draw('uma-1', uma({ l: 60, r: 60, m: 'scared' }));
        s.move('uma-1', [{ x: -40, turn: -6 }, { x: -40, turn: -6 }, { x: 30, turn: 6 }, { x: 30, turn: 6 }, {}], 2000);
        return 2200;
      },
      (s) => {
        // One bush shakes for each number, and someone's ears come up behind it.
        const shows: [string, string, number][] = [
          ['bush-1', 'goat-1', 52],
          ['bush-2', 'tiger-1', 58],
          ['bush-3', 'donkey-1', 52],
        ];
        shows.forEach(([bush, friend, y], i) => {
          const delay = 500 + i * 750;
          shake(s, bush, 600, 4, delay);
          s.move(
            friend,
            [
              { y, o: 1 },
              { y: y + 4, o: 1 },
            ],
            400,
            { delay: delay + 200 },
          );
        });
        s.hop('uma-1', 1, 26, 400, 500);
        s.later(1900, () => s.draw('uma-1', uma({ l: 110, r: 110, m: 'scared' })));
        return 3200;
      },
    ],
  },
  {
    setup: (s) => {
      hideAll(s, 'note');
      hideConfetti(s);
      s.hide(SPRAY);
      ['elephant-1', 'tiger-1', 'donkey-1', 'goat-1', 'crow-1'].forEach((w) => s.set(w, { y: 320 }));
      s.draw('elephant-1', elephant({ l: 60, r: 60 }));
      s.draw('tiger-1', tiger({ l: 120, r: 120 }));
      s.draw('donkey-1', donkey({ l: 120, r: 120 }));
      s.draw('uma-1', uma({ l: 60, r: 60, m: 'scared' }));
      const bunch = ['#ff5a8a', '#ffd23e', '#5b8def']
        .map((c, i) => `<g transform="rotate(${(i - 1) * 24})">${things.flower(c)}</g>`)
        .join('');
      s.add(
        'guest',
        at(
          192,
          394,
          0.86,
          `<g id="friend"><g id="amrita">${amrita({ l: 20, r: 90 })}</g><g transform="translate(74 -98) scale(.9)">${bunch}</g></g>`,
        ),
      );
      s.set('friend', { x: -900 });
    },
    beats: [
      (s) => {
        // Everyone jumps up at once.
        ['donkey-1', 'goat-1', 'tiger-1', 'elephant-1', 'crow-1'].forEach((w, i) =>
          s.move(w, [{ y: -40 }, { y: 90 }, { y: 90 }], 1100, { delay: i * 110 }),
        );
        settle(s);
        confetti(s, 'party', 45);
        s.later(300, () => s.draw('uma-1', uma({ l: 140, r: 140 })));
        s.hop('uma-1', 2, 34, 430, 300);
        return 2200;
      },
      (s) => {
        ['donkey-1', 'goat-1', 'tiger-1', 'elephant-1', 'crow-1'].forEach((w, i) =>
          s.move(w, [{ y: -34 }, {}, { y: -16 }, {}], 1000, { delay: i * 170 }),
        );
        return 2100;
      },
      (s) => {
        s.set('friend', { x: -360 });
        s.walk('friend', 0, 1300);
        s.later(1300, () => s.draw('uma-1', uma({ l: 80, r: 130 })));
        heartsRise(s, 'hearts', 280, 130, 2, 1200);
        return 2200;
      },
      (s) => {
        poses(
          s,
          'tiger-1',
          tiger,
          Array.from({ length: 13 }, (_, i): [number, Pose] => [
            i * 270,
            { l: i % 2 ? 105 : 125, r: i % 2 ? 105 : 125, m: i % 2 ? 'shut' : 'sing' },
          ]),
        );
        notesRise(s, 'song', 530, 150, 7, 420);
        s.dance('donkey-1', donkey, 3300, 500);
        s.later(1000, () => s.draw('elephant-1', elephant({ l: 30, r: 30, up: 1 })));
        s.set(SPRAY, { o: 0 });
        s.move(SPRAY, [{ o: 1 }, { o: 0.4 }, { o: 1 }, { o: 0.4 }, { o: 1 }, { o: 1 }], 2400, { delay: 1200 });
        s.add('shower', Array.from({ length: 16 }, () => `<g>${el(735, 205, 6, 8, '#5bb8e0')}</g>`).join(''));
        s.findAll('[id="shower"] > g').forEach((drop, i) => {
          const x = -150 + ((i * 53) % 260);
          s.set(drop, { o: 0 });
          s.move(
            drop,
            [
              { x: x * 0.6, y: -110, o: 1 },
              { x, y: 120, o: 0 },
            ],
            1000,
            { delay: 1300 + i * 130, easing: 'linear' },
          );
        });
        s.dance('uma-1', uma, 2400, 1400);
        s.later(1500, () => s.draw('amrita', amrita({ l: 130, r: 90 })));
        s.hop('goat-1', 6, 22, 500, 600);
        return 4300;
      },
    ],
  },
  {
    setup: (s) => {
      hideConfetti(s);
      fromMiddle(s, 'parrot-1');
      s.draw('cow-1', cow({ l: 30, r: 30 }));
      s.draw('uma-1', uma({ l: 30, r: 60 }));
    },
    beats: [
      (s) => {
        s.draw('uma-1', uma({ l: 30, r: 85 }));
        // One slice flies to each friend.
        const slice = `${things.cake}`;
        const places: [string, number, number][] = [
          ['donkey-1', -245, -50],
          ['cow-1', -345, -50],
          ['mouse-1', 80, -10],
          ['tiger-1', 150, -80],
          ['cat-1', 215, -10],
          ['elephant-1', 275, -80],
        ];
        places.forEach(([who, x, y], i) => {
          s.add(`slice-${i}`, at(425, 300, 0.3, `<g id="piece-${i}">${slice}</g>`));
          s.hide(`piece-${i}`);
          toss(s, `piece-${i}`, {}, { x, y }, 90, 700, 200 + i * 330);
          s.later(950 + i * 330, () => s.fade(`piece-${i}`, 250));
          const draw = {
            'donkey-1': donkey,
            'cow-1': cow,
            'mouse-1': mouse,
            'tiger-1': tiger,
            'cat-1': cat,
            'elephant-1': elephant,
          }[who]!;
          chew(s, who, draw, { l: 60, r: 60 }, 900, 950 + i * 330);
          s.later(1900 + i * 330, () => s.draw(who, draw({ l: 60, r: 60 })));
        });
        s.move('cake-1', [{ sy: 0.95 }, {}, { sy: 0.95 }, {}], 1800, { delay: 200 });
        return 4300;
      },
      (s) => {
        speak(s, 'uma-1', uma, { l: 110, r: 110 }, 2600);
        // Everyone leans in for a hug.
        for (const [w, x] of [
          ['cow-1', 24],
          ['donkey-1', 24],
          ['mouse-1', -14],
          ['tiger-1', -24],
          ['cat-1', -24],
          ['elephant-1', -30],
        ] as const)
          s.move(w, [{ x, turn: x > 0 ? 5 : -5 }, { x, turn: x > 0 ? 5 : -5 }, {}], 2200, { delay: 500 });
        heartsRise(s, 'hearts', 330, 130, 6, 600);
        settle(s);
        confetti(s, 'party', 50, 3000);
        // Then they all wave to the child who is reading.
        s.later(2800, () => {
          const all = [
            ['uma-1', uma],
            ['donkey-1', donkey],
            ['cow-1', cow],
            ['tiger-1', tiger],
            ['elephant-1', elephant],
            ['mouse-1', mouse],
            ['cat-1', cat],
          ] as const;
          for (const [w, draw] of all) {
            for (let i = 0; i < 9; i++) s.later(i * 230, () => s.draw(w, draw({ l: 30, r: i % 2 ? 120 : 155 })));
            s.hop(w, 4, 14, 500);
          }
        });
        return 5300;
      },
    ],
  },
];
