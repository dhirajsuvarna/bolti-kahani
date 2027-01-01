// Which movements belong to which day. Each sentence has one "beat", which returns how long it takes in milliseconds.
import type { LanguageCode } from '../stories/languages';
import { day01 as hindi1 } from './days/hi/day-01';
import { day02 as hindi2 } from './days/hi/day-02';
import { day03 as hindi3 } from './days/hi/day-03';
import { day01 as kannada1 } from './days/kn/day-01';
import { day02 as kannada2 } from './days/kn/day-02';
import { day03 as kannada3 } from './days/kn/day-03';
import { day04 as kannada4 } from './days/kn/day-04';
import { day05 as kannada5 } from './days/kn/day-05';
import { day06 as kannada6 } from './days/kn/day-06';
import type { Scene } from './scene';

export interface SceneMoves {
  setup?: (s: Scene) => void;
  beats: ((s: Scene) => number)[];
}
/** One entry for each scene. */
export type Choreography = SceneMoves[];

const choreography: Record<LanguageCode, Record<number, Choreography | undefined>> = {
  hi: { 1: hindi1, 2: hindi2, 3: hindi3 },
  kn: { 1: kannada1, 2: kannada2, 3: kannada3, 4: kannada4, 5: kannada5, 6: kannada6 },
};

/** Days that have not been animated yet have no movements, and show still pictures. */
export const movesFor = (language: LanguageCode, day: number): Choreography => choreography[language][day] ?? [];
export const isAnimated = (language: LanguageCode, day: number): boolean => !!choreography[language][day];
