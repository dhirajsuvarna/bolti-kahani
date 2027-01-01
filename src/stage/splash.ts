// Drops of water that jump up and fall back.
import { el } from '../../art/art.mjs';
import type { Scene } from './scene';

/** `big` is 1 for a raindrop in a puddle and more when someone falls in. */
export const splash = (s: Scene, id: string, x: number, y: number, delay: number, big = 1): void => {
  s.add(
    id,
    [-1, -0.4, 0.4, 1]
      .map((k) => `<g data-k="${k}">${el(x + k * 20 * big, y - 6, 5 * big, 7 * big, '#dff3ff')}</g>`)
      .join(''),
  );
  s.findAll(`[id="${id}"] > g`).forEach((drop) => {
    const k = Number(drop.dataset.k);
    s.set(drop, { o: 0 });
    s.move(
      drop,
      [
        { x: k * 22 * big, y: (-46 + Math.abs(k) * 16) * big, o: 1 },
        { x: k * 40 * big, y: 0, o: 0 },
      ],
      420 * Math.sqrt(big),
      { delay },
    );
  });
};
