// What the game remembers, on this device only. Each language has its own progress and practice words.
import type { WordResult } from '../reading/reader';
import { isLanguage, type LanguageCode } from '../stories/languages';

export interface DayRecord {
  finished: number;
  last: string;
  results: WordResult[];
}
export interface PracticeWord {
  word: string;
  day: number;
}
interface Progress {
  days: Record<number, DayRecord | undefined>;
  practice: PracticeWord[];
}
interface Data {
  version: 2;
  language: LanguageCode;
  microphone: boolean;
  /** The speech service a parent chose. Nothing is saved until they do. */
  speech?: string;
  /** Shows technical details on screen. Nothing is saved while it is off. */
  developer?: true;
  progress: Partial<Record<LanguageCode, Progress>>;
}
/** Version 1 kept Hindi at the top level, and later put other languages under `others`. */
type OldData = Partial<Progress & { language: LanguageCode; microphone: boolean; others: Data['progress'] }>;

const KEY = 'bolti-kahani';
const ROUND = 5;
const fresh = (): Data => ({ version: 2, language: 'hi', microphone: true, progress: {} });

const read = (text: string | null): Data => {
  if (!text) return fresh();
  const old = JSON.parse(text) as Data | (OldData & { version?: undefined });
  const progress =
    old.version === 2 ? old.progress : { ...old.others, hi: { days: old.days ?? {}, practice: old.practice ?? [] } };
  return {
    version: 2,
    language: isLanguage(old.language) ? old.language : 'hi',
    microphone: old.microphone ?? true,
    ...(old.version === 2 && old.speech ? { speech: old.speech } : {}),
    ...(old.version === 2 && old.developer ? { developer: true } : {}),
    progress,
  };
};

type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
/** Browsers can refuse storage altogether. The game then plays on and forgets when it is closed. */
const deviceStorage = (): Store => {
  try {
    return localStorage;
  } catch {
    return { getItem: () => null, setItem() {}, removeItem() {} };
  }
};

export class Saved {
  private data: Data;

  constructor(private storage: Store = deviceStorage()) {
    try {
      this.data = read(storage.getItem(KEY));
    } catch {
      this.data = fresh();
    }
  }

  get language(): LanguageCode {
    return this.data.language;
  }
  set language(code: LanguageCode) {
    this.data.language = code;
    this.save();
  }
  get microphone(): boolean {
    return this.data.microphone;
  }
  set microphone(on: boolean) {
    this.data.microphone = on;
    this.save();
  }

  get speech(): string {
    return this.data.speech ?? '';
  }
  set speech(id: string) {
    this.data.speech = id;
    this.save();
  }
  get developer(): boolean {
    return !!this.data.developer;
  }
  set developer(on: boolean) {
    if (on) this.data.developer = true;
    else delete this.data.developer;
    this.save();
  }

  // Everything below is about the chosen language.
  day(day: number): DayRecord | undefined {
    return this.progress.days[day];
  }
  isFinished(day: number): boolean {
    return !!this.day(day);
  }
  /** A day opens after the one before it. */
  isOpen(day: number): boolean {
    return day === 1 || this.isFinished(day - 1) || this.isFinished(day);
  }

  /** Saves a finished reading. Words that needed help are kept for practice. */
  recordDay(day: number, results: WordResult[]): void {
    const { days, practice } = this.progress;
    days[day] = { finished: (days[day]?.finished ?? 0) + 1, last: new Date().toISOString(), results };
    for (const { word, helped } of results)
      if (helped && !practice.some((p) => p.word === word)) practice.push({ word, day });
    this.save();
  }

  get practice(): readonly PracticeWord[] {
    return this.progress.practice;
  }
  /** A short round of help words from days before this one, oldest first. */
  practiceBefore(day: number): string[] {
    return this.practice
      .filter((p) => p.day < day)
      .slice(0, ROUND)
      .map((p) => p.word);
  }

  /** A word she read by herself is learnt. The others move to the back of the queue and come round again. */
  recordPractice(results: WordResult[]): void {
    const p = this.progress;
    for (const { word, filledBy, helped } of results) {
      const old = p.practice.find((x) => x.word === word);
      p.practice = p.practice.filter((x) => x.word !== word);
      if (old && (helped || filledBy !== 'voice')) p.practice.push(old);
    }
    this.save();
  }

  /** Deletes the progress in every language, and the settings. */
  deleteEverything(): void {
    this.data = fresh();
    try {
      this.storage.removeItem(KEY);
    } catch {
      /* nothing could have been saved either */
    }
  }

  private get progress(): Progress {
    return (this.data.progress[this.data.language] ??= { days: {}, practice: [] });
  }
  private save(): void {
    try {
      this.storage.setItem(KEY, JSON.stringify(this.data));
    } catch {
      /* private window or full disk: play on without saving */
    }
  }
}
