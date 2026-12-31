// Which movements belong to which day. Each sentence has one "beat", which returns how long it takes in milliseconds.
import type { Scene } from './scene';
import { day01 } from './days/day-01';
import { day02 } from './days/day-02';
import { day03 } from './days/day-03';
import { kannadaDay01 } from './days/kn-day-01';
import type { LanguageCode } from '../languages';
import { language } from '../store';

export interface SceneMoves { setup?: (s: Scene) => void; beats: ((s: Scene) => number)[] }
export type Choreography = Record<number, SceneMoves | undefined>;

const choreography: Record<LanguageCode, Record<number, Choreography | undefined>> = {
  hi: { 1: day01, 2: day02, 3: day03 },
  kn: { 1: kannadaDay01 },
};
export const movesFor = (day: number): Choreography => choreography[language().code][day] ?? stillPictures;

/** Days that have not been animated yet still show their pictures. */
const stillPictures: Choreography = {};
export const isAnimated = (day: number): boolean => !!choreography[language().code][day];
