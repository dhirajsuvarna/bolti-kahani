// Which movements belong to which day. Each sentence has one "beat", which returns how long it takes in milliseconds.
import type { LanguageCode } from '../stories/languages';
import { day01 as hindi1 } from './days/hi/day-01';
import { day02 as hindi2 } from './days/hi/day-02';
import { day03 as hindi3 } from './days/hi/day-03';
import { day04 as hindi4 } from './days/hi/day-04';
import { day05 as hindi5 } from './days/hi/day-05';
import { day06 as hindi6 } from './days/hi/day-06';
import { day07 as hindi7 } from './days/hi/day-07';
import { day08 as hindi8 } from './days/hi/day-08';
import { day09 as hindi9 } from './days/hi/day-09';
import { day10 as hindi10 } from './days/hi/day-10';
import { day11 as hindi11 } from './days/hi/day-11';
import { day12 as hindi12 } from './days/hi/day-12';
import { day13 as hindi13 } from './days/hi/day-13';
import { day14 as hindi14 } from './days/hi/day-14';
import { day15 as hindi15 } from './days/hi/day-15';
import { day16 as hindi16 } from './days/hi/day-16';
import { day17 as hindi17 } from './days/hi/day-17';
import { day18 as hindi18 } from './days/hi/day-18';
import { day19 as hindi19 } from './days/hi/day-19';
import { day20 as hindi20 } from './days/hi/day-20';
import { day21 as hindi21 } from './days/hi/day-21';
import { day22 as hindi22 } from './days/hi/day-22';
import { day23 as hindi23 } from './days/hi/day-23';
import { day24 as hindi24 } from './days/hi/day-24';
import { day01 as kannada1 } from './days/kn/day-01';
import { day02 as kannada2 } from './days/kn/day-02';
import { day03 as kannada3 } from './days/kn/day-03';
import { day22 as kannada22 } from './days/kn/day-22';
import { day23 as kannada23 } from './days/kn/day-23';
import { day24 as kannada24 } from './days/kn/day-24';
import type { Scene } from './scene';

export interface SceneMoves {
  setup?: (s: Scene) => void;
  beats: ((s: Scene) => number)[];
}
/** One entry for each scene. */
export type Choreography = SceneMoves[];

const choreography: Record<LanguageCode, Record<number, Choreography | undefined>> = {
  hi: {
    1: hindi1,
    2: hindi2,
    3: hindi3,
    4: hindi4,
    5: hindi5,
    6: hindi6,
    7: hindi7,
    8: hindi8,
    9: hindi9,
    10: hindi10,
    11: hindi11,
    12: hindi12,
    13: hindi13,
    14: hindi14,
    15: hindi15,
    16: hindi16,
    17: hindi17,
    18: hindi18,
    19: hindi19,
    20: hindi20,
    21: hindi21,
    22: hindi22,
    23: hindi23,
    24: hindi24,
  },
  kn: { 1: kannada1, 2: kannada2, 3: kannada3, 22: kannada22, 23: kannada23, 24: kannada24 },
};

/** Days that have not been animated yet have no movements, and show still pictures. */
export const movesFor = (language: LanguageCode, day: number): Choreography => choreography[language][day] ?? [];
export const isAnimated = (language: LanguageCode, day: number): boolean => !!choreography[language][day];
