// What the page and the worker say to each other.
export interface HeardWord {
  text: string;
  /** Seconds from the beginning of the sound. */
  start: number;
  end: number;
}
export type ToWorker =
  | { type: 'load'; folder: string; pack: string; language: string; cores: number }
  | { type: 'hear'; id: number; sound: Float32Array };
export type FromWorker =
  | { type: 'progress'; percent: number }
  | { type: 'ready' }
  | { type: 'heard'; id: number; words: HeardWord[] }
  | { type: 'failed'; why: string };
