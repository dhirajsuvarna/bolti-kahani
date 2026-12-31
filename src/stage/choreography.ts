// Which movements belong to which day. Each sentence has one "beat", which returns how long it takes in milliseconds.
import type { Scene } from './scene';
import { day01 } from './days/day-01';
import { day02 } from './days/day-02';
import { day03 } from './days/day-03';

export interface SceneMoves { setup?: (s: Scene) => void; beats: ((s: Scene) => number)[] }
export type Choreography = Record<number, SceneMoves | undefined>;

export const choreography: Record<number, Choreography | undefined> = { 1: day01, 2: day02, 3: day03 };

/** Days that have not been animated yet still show their pictures. */
export const stillPictures: Choreography = {};
export const isAnimated = (day: number): boolean => !!choreography[day];
