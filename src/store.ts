// What the game remembers, on this device only.
import type { WordResult } from './reader';

export interface DayRecord { finished: number; last: string; results: WordResult[] }
export interface Saved { days: Record<number, DayRecord | undefined> }

const KEY = 'bolti-kahani';
const fresh = (): Saved => ({ days: {} });

const load = (): Saved => {
  try { return { ...fresh(), ...(JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Saved>) }; } catch { return fresh(); }
};
let saved = load();
const save = (): void => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* private window or full disk: play on without saving */ } };

export const dayRecord = (day: number): DayRecord | undefined => saved.days[day];
export const isFinished = (day: number): boolean => !!saved.days[day]?.finished;
/** A day opens after the one before it. */
export const isOpen = (day: number): boolean => day === 1 || isFinished(day - 1) || isFinished(day);

export const recordDay = (day: number, results: WordResult[]): void => {
  saved.days[day] = { finished: (saved.days[day]?.finished ?? 0) + 1, last: new Date().toISOString(), results };
  save();
};
