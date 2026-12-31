// What the game remembers, on this device only.
import type { WordResult } from './reader';

export interface DayRecord { finished: number; last: string; results: WordResult[] }
export interface PracticeWord { word: string; day: number }
interface Saved { days: Record<number, DayRecord | undefined>; practice: PracticeWord[]; microphone: boolean }

const KEY = 'bolti-kahani';
const ROUND = 5;
const fresh = (): Saved => ({ days: {}, practice: [], microphone: true });

const load = (): Saved => {
  try { return { ...fresh(), ...(JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Saved>) }; } catch { return fresh(); }
};
let saved = load();
const save = (): void => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* private window or full disk: play on without saving */ } };

export const dayRecord = (day: number): DayRecord | undefined => saved.days[day];
export const isFinished = (day: number): boolean => !!saved.days[day]?.finished;
/** A day opens after the one before it. */
export const isOpen = (day: number): boolean => day === 1 || isFinished(day - 1) || isFinished(day);

/** Saves a finished reading. Words that needed help are kept for practice. */
export const recordDay = (day: number, results: WordResult[]): void => {
  saved.days[day] = { finished: (saved.days[day]?.finished ?? 0) + 1, last: new Date().toISOString(), results };
  for (const { word, helped } of results) if (helped && !saved.practice.some((p) => p.word === word)) saved.practice.push({ word, day });
  save();
};

export const practiceWords = (): readonly PracticeWord[] => saved.practice;
/** A short round of help words from days before this one, oldest first. */
export const practiceBefore = (day: number): string[] => saved.practice.filter((p) => p.day < day).slice(0, ROUND).map((p) => p.word);

/** A word she read by herself is learnt. The others move to the back of the queue and come round again. */
export const recordPractice = (results: WordResult[]): void => {
  for (const { word, filledBy, helped } of results) {
    const old = saved.practice.find((p) => p.word === word);
    saved.practice = saved.practice.filter((p) => p.word !== word);
    if (old && (helped || filledBy !== 'voice')) saved.practice.push(old);
  }
  save();
};

export const microphoneAllowed = (): boolean => saved.microphone;
export const allowMicrophone = (on: boolean): void => { saved.microphone = on; save(); };

export const deleteEverything = (): void => {
  saved = fresh();
  try { localStorage.removeItem(KEY); } catch { /* nothing could have been saved either */ }
};
