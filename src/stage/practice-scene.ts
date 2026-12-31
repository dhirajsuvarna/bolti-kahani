// The place where she practises: Uma cheers for every word.
import { at, backgrounds, characters, star } from '../../art/art.mjs';
import type { SceneMoves } from './choreography';

export const practicePicture = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400"><g id="day-1">${backgrounds.day}</g>${at(400, 382, 1.15, `<g id="uma-1">${characters.uma({ l: 20, r: 60 })}</g>`)}</svg>`;

const cheer: SceneMoves['beats'][number] = (s) => {
  s.draw('uma-1', characters.uma({ l: 150, r: 150, k: 1 }));
  s.hop('uma-1', 2, 34, 380);
  s.later(780, () => s.draw('uma-1', characters.uma({ l: 20, r: 60 })));
  const id = `stars-${Math.round(performance.now())}`;
  s.add(id, [-1, -0.5, 0.5, 1].map((k) => `<g>${star(400 + k * 90, 170, 9, '#ffd23e')}</g>`).join(''));
  s.findAll(`[id="${id}"] > g`).forEach((e, i) => {
    s.set(e, { y: 40, o: 0 });
    s.move(
      e,
      [
        { y: -20 - (i % 3) * 20, o: 1 },
        { y: -80, o: 0 },
      ],
      1000,
    );
  });
  return 900;
};
export const practiceMoves = (words: number): SceneMoves => ({ beats: Array.from({ length: words }, () => cheer) });
