// The page's side of the TinyASR worker. There is one worker, and it keeps its language ready between stories.
import type { LanguageCode } from '../../stories/languages';
import { FOLDER, PACKS } from './files';
import type { FromWorker, HeardWord, ToWorker } from './messages';

/** More cores than this do not help, and one is left for the animation. */
const CORES = Math.max(1, Math.min(3, (globalThis.navigator?.hardwareConcurrency ?? 1) - 1));

let worker: Worker | null = null;
let loaded: { language: LanguageCode; done: Promise<void> } | null = null;
let progress: (percent: number) => void = () => {};
let ready: { resolve(): void; reject(e: Error): void } | null = null;
const waiting = new Map<number, { resolve(words: HeardWord[]): void; reject(e: Error): void }>();
let count = 0;

/** After a failure everything starts afresh, so that trying again can work. */
const fail = (why: string) => {
  const e = new Error(why);
  worker?.terminate();
  worker = loaded = null;
  ready?.reject(e);
  ready = null;
  waiting.forEach((w) => w.reject(e));
  waiting.clear();
};
const send = (message: ToWorker, move: Transferable[] = []) => worker!.postMessage(message, move);
const receive = ({ data }: MessageEvent<FromWorker>) => {
  if (data.type === 'progress') progress(data.percent);
  else if (data.type === 'ready') ready?.resolve();
  else if (data.type === 'failed') fail(data.why);
  else {
    waiting.get(data.id)?.resolve(data.words);
    waiting.delete(data.id);
  }
};

export const load = (language: LanguageCode, onProgress: (percent: number) => void = () => {}): Promise<void> => {
  progress = onProgress;
  if (loaded?.language === language) return loaded.done;
  const pack = PACKS[language];
  if (!pack) return Promise.reject(new Error(`TinyASR has no file for ${language}`));
  // A load that is still going on would otherwise answer for this one.
  if (ready) fail('another language was chosen');
  if (!worker) {
    worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
    worker.onmessage = receive;
    worker.onerror = (e) => fail(e.message || 'the worker stopped');
  }
  const done = new Promise<void>((resolve, reject) => {
    ready = { resolve, reject };
  }).then(() => {
    ready = null;
  });
  loaded = { language, done };
  const folder = new URL(FOLDER, document.baseURI).href;
  send({ type: 'load', folder, pack: pack.file, language, cores: CORES });
  return done;
};

export const recognise = (sound: Float32Array): Promise<HeardWord[]> =>
  new Promise((resolve, reject) => {
    if (!worker) {
      reject(new Error('TinyASR is not loaded'));
      return;
    }
    waiting.set(++count, { resolve, reject });
    send({ type: 'hear', id: count, sound }, [sound.buffer]);
  });
