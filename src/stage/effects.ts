// Small effects that several stories share.
import { note, pa, type Pose } from '../../art/art.mjs';
import type { Place, Scene } from './scene';

const COLOURS = ['#d6336c', '#7b3fb5', '#1f6fb2'];

/** Drawings float up from one point and fade, one after another. */
const rise = (s: Scene, id: string, drawings: string[], every: number, delay: number) => {
  s.add(id, drawings.map((d) => `<g>${d}</g>`).join(''));
  s.findAll(`[id="${id}"] > g`).forEach((e, i) => {
    const side = i % 2 ? 1 : -1;
    s.set(e, { o: 0 });
    s.move(
      e,
      [
        { x: side * 40, y: -45, o: 1 },
        { x: side * 75, y: -85, o: 1 },
        { x: side * 110, y: -140, o: 0 },
      ],
      1600,
      { delay: delay + i * every, easing: 'ease-out' },
    );
  });
};
export const notesRise = (s: Scene, id: string, x: number, y: number, times: number, every = 380, delay = 0): void =>
  rise(
    s,
    id,
    Array.from({ length: times }, (_, i) => note(x, y, COLOURS[i % 3])),
    every,
    delay,
  );
export const heartsRise = (s: Scene, id: string, x: number, y: number, times: number, delay = 0): void =>
  rise(
    s,
    id,
    Array.from(
      { length: times },
      () => `<g transform="translate(${x} ${y})">${pa('M0 18C-34 -8 -18 -30 0 -14C18 -30 34 -8 0 18z', '#e3342f')}</g>`,
    ),
    300,
    delay,
  );

/** Makes parts of the picture grow and turn around their own middle, not around the corner of the scene. */
export const fromMiddle = (s: Scene, ...what: string[]): void =>
  what.forEach((w) => {
    const { style } = s.find(w);
    style.transformBox = 'fill-box';
    style.transformOrigin = 'center';
  });

/** Keeps people out of sight, to the left (-1) or the right (1), until they come in. */
export const away = (s: Scene, side: 1 | -1, ...who: string[]): void =>
  who.forEach((w) => s.set(w, { x: side * 1100 }));
/** People and what they carry walk in together, from this far away to their places. */
export const enter = (s: Scene, who: string[], from: number, ms = 1700, delay = 0): void =>
  who.forEach((w) =>
    s.later(delay, () => {
      s.set(w, { x: from });
      s.walk(w, 0, ms);
    }),
  );

type Draw = (pose?: Pose) => string;
/** Changes someone's pose at the given times. */
export const poses = (s: Scene, who: string, draw: Draw, list: [ms: number, pose: Pose][]): void =>
  list.forEach(([ms, pose]) => s.later(ms, () => s.draw(who, draw(pose))));
/** Moves someone's mouth while they speak. They end with the mood in the pose. */
export const speak = (s: Scene, who: string, draw: Draw, pose: Pose, ms = 1200, delay = 0): void => {
  const turns = Math.round(ms / 170);
  poses(
    s,
    who,
    draw,
    Array.from({ length: turns + 1 }, (_, i) => [
      delay + i * 170,
      i === turns || i % 2 ? pose : { ...pose, m: pose.m === 'sad' ? 'scared' : pose.m === 'scared' ? 'sad' : 'sing' },
    ]),
  );
};
/** Chews a few times with eyes closed. */
export const chew = (s: Scene, who: string, draw: Draw, pose: Pose, ms = 900, delay = 0): void =>
  poses(
    s,
    who,
    draw,
    Array.from({ length: Math.round(ms / 180) }, (_, i) => [delay + i * 180, { ...pose, m: i % 2 ? 'shut' : 'sing' }]),
  );

/** Rocks something quickly from side to side, where it stands. */
export const shake = (s: Scene, what: string, ms = 700, degrees = 4, delay = 0, at: Place = {}): void =>
  s.move(
    what,
    Array.from({ length: Math.max(4, Math.round(ms / 110)) }, (_, i, all = Math.max(4, Math.round(ms / 110))) => ({
      ...at,
      turn: i === all - 1 ? (at.turn ?? 0) : (at.turn ?? 0) + (i % 2 ? -degrees : degrees),
    })),
    ms,
    { delay },
  );
/** Throws something from one place to another in an arc. */
export const toss = (s: Scene, what: string, from: Place, to: Place, height: number, ms = 800, delay = 0): void => {
  const { x: x1 = 0, y: y1 = 0, size: s1 = 1, turn: t1 = 0 } = from;
  const { x: x2 = 0, y: y2 = 0, size: s2 = 1, turn: t2 = 0 } = to;
  s.later(delay, () => {
    s.set(what, { ...from, o: 1 });
    s.move(
      what,
      Array.from({ length: 8 }, (_, i) => {
        const t = (i + 1) / 8;
        return {
          x: x1 + (x2 - x1) * t,
          y: y1 + (y2 - y1) * t - height * 4 * t * (1 - t),
          size: s1 + (s2 - s1) * t,
          turn: t1 + (t2 - t1) * t,
          o: 1,
        };
      }),
      ms,
      { easing: 'linear' },
    );
  });
};
/** Flies through the places, rising and falling a little with each beat of the wings. */
export const glide = (s: Scene, what: string, places: Place[], ms: number, delay = 0): void =>
  s.later(delay, () => {
    s.set(what, places[0]);
    const beats = Math.max(places.length * 2, Math.round(ms / 140));
    s.move(
      what,
      Array.from({ length: beats }, (_, i) => {
        const t = ((i + 1) / beats) * (places.length - 1);
        const n = Math.min(Math.floor(t), places.length - 2);
        const [a, b, k] = [places[n], places[n + 1], t - n];
        const between = (p = 0, q = 0) => p + (q - p) * k;
        const last = i === beats - 1;
        return {
          x: between(a.x, b.x),
          y: between(a.y, b.y) + (last ? 0 : i % 2 ? 7 : -7),
          sy: last || i % 2 ? 1 : 0.9,
          size: between(a.size ?? 1, b.size ?? 1),
          turn: between(a.turn, b.turn),
        };
      }),
      ms,
      { easing: 'linear' },
    );
  });
/** Hides everything in the picture with this name, for example every note. */
export const hideAll = (s: Scene, name: string): void =>
  s.findAll(`[data-name="${name}"]`).forEach((e) => {
    e.style.opacity = '0';
  });
/** White lines in a picture that show speed, a blow or a sound. */
export const LINES = ':scope > path[stroke="#fff"]';
export const setAll = (s: Scene, selector: string, place: Place): void =>
  s.findAll(selector).forEach((e) => s.set(e, place));
export const moveAll = (s: Scene, selector: string, places: Place[], ms: number, delay = 0): void =>
  s.findAll(selector).forEach((e) => s.move(e, places, ms, { delay }));
