// नानी की चाबी: the animation notes in stories/hi/day-05.json, turned into movement.
import { characters } from '../../../../art/art.mjs';
import type { Choreography } from '../../choreography';
import { fromMiddle, notesRise } from '../../effects';
import type { Place, Scene } from '../../scene';
import { splash } from '../../splash';

const { uma, nani, elephant } = characters;
const BUBBLES = ':scope > ellipse[fill="#dff3ff"]';
const SIP = ':scope > path[stroke="#a9dcf0"]';
const NOTES = ['note-1', 'note-2'];

/** Flies through the places, beating its wings all the way. */
const flutter = (s: Scene, places: Place[], ms: number) => {
  const beats = Math.round(ms / 130);
  const from = { x: 0, y: 0, ...places[0] };
  const path = [from, ...places.slice(1)];
  s.set('butterfly-1', from);
  s.move(
    'butterfly-1',
    Array.from({ length: beats }, (_, i) => {
      const t = ((i + 1) / beats) * (path.length - 1);
      const a = path[Math.min(Math.floor(t), path.length - 2)];
      const b = path[Math.min(Math.floor(t) + 1, path.length - 1)];
      const k = t - Math.min(Math.floor(t), path.length - 2);
      const between = (p = 0, q = 0) => p + (q - p) * k;
      return { x: between(a.x, b.x), y: between(a.y, b.y), sx: i % 2 || i === beats - 1 ? 1 : 0.45 };
    }),
    ms,
    { easing: 'linear' },
  );
};
/** Rings spread over the water. */
const ripples = (s: Scene, id: string, x: number, y: number, times: number, delay = 0) => {
  s.add(
    id,
    Array.from(
      { length: times },
      () =>
        `<g transform="translate(${x} ${y})"><g><ellipse rx="46" ry="9" fill="none" stroke="#dff3ff" stroke-width="4"/></g></g>`,
    ).join(''),
    'elephant-1',
  );
  s.findAll(`[id="${id}"] > g > g`).forEach((ring, i) => {
    s.set(ring, { size: 0.3, o: 0 });
    s.move(
      ring,
      [
        { size: 0.8, o: 1 },
        { size: 2, o: 0 },
      ],
      1300,
      { delay: delay + i * 450, easing: 'ease-out' },
    );
  });
};

export const day05: Choreography = [
  {
    setup: (s) => {
      fromMiddle(s, 'thought-bubble-1');
      s.hide('thought-bubble-1');
      s.draw('nani-1', nani({ l: 20, r: 20 }));
      s.set('nani-1', { x: -900 });
    },
    beats: [
      (s) => {
        s.set('nani-1', { x: -480 });
        s.walk('nani-1', 0, 1900);
        return 2000;
      },
      (s) => {
        // She pats herself all over, then throws up her hands.
        [0, 1, 2, 3].forEach((i) =>
          s.later(i * 200, () => s.draw('nani-1', nani(i % 2 ? { l: 45, r: 10, m: '' } : { l: 10, r: 45, m: '' }))),
        );
        s.later(800, () => s.draw('nani-1', nani({ l: 115, r: 115, m: 'scared' })));
        s.hop('nani-1', 1, 18, 350, 800);
        s.pop('thought-bubble-1', 900);
        s.move('key-1', [{ turn: 12 }, { turn: -12 }, {}], 700, { delay: 1600 });
        return 2500;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('uma-1', { x: -900 });
      s.draw('uma-1', uma());
      s.hide('fish-1');
      s.findAll(BUBBLES).forEach((b) => s.set(b, { o: 0 }));
    },
    beats: [
      (s) => {
        s.set('uma-1', { x: -330 });
        s.walk('uma-1', 0, 1500);
        return 1600;
      },
      (s) => {
        s.set('fish-1', { x: -90, y: 20, turn: -60, size: 0.8, o: 0 });
        splash(s, 'up', 430, 345, 0, 2);
        s.move(
          'fish-1',
          [
            { x: -70, y: -90, turn: -40, size: 0.9, o: 1 },
            { x: 0, y: -150, size: 1, o: 1 },
            { x: 70, y: -80, turn: 45, size: 1, o: 1 },
            { x: 60, y: 0, turn: 15, size: 1, o: 1 },
            { o: 1 },
          ],
          1500,
        );
        splash(s, 'down', 590, 345, 1050, 2);
        s.later(400, () => s.draw('uma-1', uma({ l: 20, r: 80 })));
        return 1900;
      },
      (s) => {
        s.move('fish-1', [{ sx: 0.1 }, { sx: -1 }, { sx: -1 }, { sx: 0.1 }, { size: 1.15 }, {}], 1700);
        s.findAll(BUBBLES).forEach((b, i) =>
          s.move(
            b,
            [
              { y: -20, o: 1 },
              { y: -110, o: 0 },
            ],
            1100,
            { delay: 1000 + i * 250 },
          ),
        );
        return 2400;
      },
    ],
  },
  {
    setup: (s) => {
      s.set('butterfly-1', { x: 1000, y: -60 });
      s.draw('uma-1', uma({ l: 20, r: 20 }));
      s.set('fish-1', { x: 40 });
    },
    beats: [
      (s) => {
        flutter(
          s,
          [
            { x: 480, y: -120 },
            { x: 300, y: 20 },
            { x: 150, y: -50 },
            { x: 0, y: 0 },
          ],
          2000,
        );
        s.move('fish-1', [{ x: -40 }], 2000);
        s.later(900, () => s.draw('uma-1', uma({ l: 20, r: 130 })));
        return 2100;
      },
      (s) => {
        flutter(
          s,
          [
            { x: 0, y: 0 },
            { x: -130, y: -60 },
            { x: -260, y: -70 },
            { x: -330, y: 30 },
            { x: -250, y: 90 },
            { x: -110, y: 50 },
            { x: 0, y: 0 },
          ],
          2500,
        );
        s.later(600, () => s.draw('uma-1', uma({ l: 150, r: 150 })));
        s.hop('uma-1', 2, 22, 420, 1200);
        s.move('butterfly-1', [{ size: 1.15 }, {}], 600, { delay: 2550 });
        return 3200;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide(SIP);
      s.set('elephant-1', { x: 1000 });
      s.draw('uma-1', uma());
    },
    beats: [
      (s) => {
        s.set('elephant-1', { x: 480 });
        s.walk('elephant-1', 0, 2000);
        [0, 1, 2].forEach((i) => splash(s, `step-${i}`, 690 - i * 90, 335, 600 + i * 450, 1.6));
        s.later(1000, () => s.draw('uma-1', uma({ l: 20, r: 85 })));
        return 2200;
      },
      (s) => {
        s.draw('elephant-1', elephant({ m: 'shut' }));
        s.set(SIP, { o: 0 });
        s.move(SIP, [{ o: 1 }, { o: 0.35 }, { o: 1 }, { o: 0.35 }, { o: 1 }, { o: 0 }], 2100);
        s.move('elephant-1', [{ sy: 0.97 }, {}, { sy: 0.97 }, {}], 2000);
        ripples(s, 'rings', 434, 326, 3);
        s.later(2100, () => s.draw('elephant-1', elephant()));
        return 2500;
      },
    ],
  },
  {
    setup: (s) => {
      fromMiddle(s, 'star-1', 'star-2');
      ['star-1', 'star-2'].forEach((e) => s.set(e, { size: 0 }));
      s.draw('uma-1', uma({ l: 20, r: 20, m: '' }));
      // The key hangs at the end of his lowered trunk.
      s.draw('elephant-1', elephant());
      s.set('key-1', { x: -118, y: 132, size: 0.8, turn: 90 });
    },
    beats: [
      (s) => {
        s.draw('uma-1', uma({ l: 40, r: 125 }));
        s.hop('uma-1', 2, 24, 380);
        s.later(700, () => s.draw('elephant-1', elephant({ up: 1 })));
        s.move(
          'key-1',
          [
            { x: -30, y: 60, turn: 30 },
            { x: 42, y: -14, size: 0.85 },
          ],
          450,
          { delay: 600 },
        );
        return 1500;
      },
      (s) => {
        const held = { x: 42, y: -14 };
        s.move(
          'key-1',
          [
            { ...held, size: 1.1, turn: -14 },
            { ...held, size: 0.85, turn: 12 },
            { ...held, size: 1.05, turn: -8 },
            { ...held, size: 0.85 },
          ],
          1700,
        );
        ['star-1', 'star-2'].forEach((e, i) =>
          s.move(
            e,
            [
              { size: 2, turn: 45 },
              { size: 0.6, turn: 90 },
              { size: 1.8, turn: 135 },
              { size: 1, turn: 180 },
            ],
            1500,
            { delay: i * 200 },
          ),
        );
        s.move('elephant-1', [{ turn: 3 }, { turn: -3 }, {}], 1500);
        return 2000;
      },
    ],
  },
  {
    setup: (s) => {
      s.hide(...NOTES);
      s.draw('nani-1', nani({ l: 20, r: 20, m: '' }));
      s.draw('uma-1', uma({ l: 20, r: 150, k: 1 }));
      s.set('uma-1', { x: -900 });
      s.set('key-1', { x: -1200 });
    },
    beats: [
      (s) => {
        // The key stays in her raised hand until Nani takes it.
        s.set('uma-1', { x: -420 });
        s.set('key-1', { x: -640, y: 12 });
        s.walk('uma-1', 0, 1500);
        s.walk('key-1', -220, 1500);
        s.later(1500, () => s.draw('nani-1', nani({ l: 30, r: 140 })));
        s.move('key-1', [{ x: -130, y: -60 }, {}], 700, { delay: 1550 });
        s.later(1550, () => s.draw('uma-1', uma({ l: 20, r: 90 })));
        return 2400;
      },
      (s) => {
        const steps: Place[] = [1, -1, 1, -1, 1].flatMap((k) => [{ x: k * 14, y: -18 }, {}]);
        s.move('nani-1', steps, 2400);
        s.move('key-1', steps, 2400);
        for (let i = 0; i < 9; i++) s.later(i * 270, () => s.draw('nani-1', nani({ l: i % 2 ? 90 : 150, r: 140 })));
        notesRise(s, 'song', 420, 130, 4, 450);
        return 2600;
      },
      (s) => {
        s.dance('uma-1', uma, 2500);
        const steps: Place[] = [1, -1, 1, -1, 1].flatMap((k) => [{ x: k * 14, y: -18 }, {}]);
        s.move('nani-1', steps, 2500);
        s.move('key-1', steps, 2500);
        notesRise(s, 'song-2', 300, 130, 5, 380);
        return 2800;
      },
    ],
  },
];
