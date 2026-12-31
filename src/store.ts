// What the game remembers, on this device only. Progress and practice words are kept separately for each language.
import { isLanguage, languages, type Language, type LanguageCode } from './languages';
import type { WordResult } from './reader';

export interface DayRecord { finished: number; last: string; results: WordResult[] }
export interface PracticeWord { word: string; day: number }
interface Progress { days: Record<number, DayRecord | undefined>; practice: PracticeWord[] }
/** Hindi came first, so its progress is at the top level. The other languages are under `others`. */
interface Saved extends Progress { microphone: boolean; language: LanguageCode; others: Partial<Record<LanguageCode, Progress>> }

const KEY = 'bolti-kahani';
const ROUND = 5;
const fresh = (): Saved => ({ days: {}, practice: [], microphone: true, language: 'hi', others: {} });

const load = (): Saved => {
  try {
    const s: Saved = { ...fresh(), ...(JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Saved>) };
    return isLanguage(s.language) ? s : { ...s, language: 'hi' };
  } catch { return fresh(); }
};
let saved = load();
const save = (): void => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* private window or full disk: play on without saving */ } };
const progress = (): Progress => (saved.language === 'hi' ? saved : (saved.others[saved.language] ??= { days: {}, practice: [] }));

export const language = (): Language => languages[saved.language];
export const chooseLanguage = (code: LanguageCode): void => { saved.language = code; save(); };

export const dayRecord = (day: number): DayRecord | undefined => progress().days[day];
export const isFinished = (day: number): boolean => !!dayRecord(day)?.finished;
/** A day opens after the one before it. */
export const isOpen = (day: number): boolean => day === 1 || isFinished(day - 1) || isFinished(day);

/** Saves a finished reading. Words that needed help are kept for practice. */
export const recordDay = (day: number, results: WordResult[]): void => {
  const p = progress();
  p.days[day] = { finished: (p.days[day]?.finished ?? 0) + 1, last: new Date().toISOString(), results };
  for (const { word, helped } of results) if (helped && !p.practice.some((x) => x.word === word)) p.practice.push({ word, day });
  save();
};

export const practiceWords = (): readonly PracticeWord[] => progress().practice;
/** A short round of help words from days before this one, oldest first. */
export const practiceBefore = (day: number): string[] => progress().practice.filter((p) => p.day < day).slice(0, ROUND).map((p) => p.word);

/** A word she read by herself is learnt. The others move to the back of the queue and come round again. */
export const recordPractice = (results: WordResult[]): void => {
  const p = progress();
  for (const { word, filledBy, helped } of results) {
    const old = p.practice.find((x) => x.word === word);
    p.practice = p.practice.filter((x) => x.word !== word);
    if (old && (helped || filledBy !== 'voice')) p.practice.push(old);
  }
  save();
};

export const microphoneAllowed = (): boolean => saved.microphone;
export const allowMicrophone = (on: boolean): void => { saved.microphone = on; save(); };

/** Deletes the progress in every language. */
export const deleteEverything = (): void => {
  saved = fresh();
  try { localStorage.removeItem(KEY); } catch { /* nothing could have been saved either */ }
};
