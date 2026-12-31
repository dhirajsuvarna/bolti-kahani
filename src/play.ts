// Plays one story: reading, then her film.
import { $ } from './dom';
import { makeFilm, type Film } from './film/make-film';
import { playFilm } from './film/play-film';
import { BrowserRecogniser, type Problem } from './listen/recogniser';
import { Recorder } from './listen/recorder';
import { say } from './listen/say';
import { Reader, type WordResult } from './reader';
import { language } from './store';
import type { Stage } from './stage/stage';
import { makeWord, type Word } from './story';
import type { Strip } from './strip';

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
/** Without spoken help, the game stops listening for this long while a parent says the word. */
const PARENT_SAYS = 3000;
const PROBLEMS: Record<Problem, string> = {
  unsupported: 'This browser cannot recognise speech. Press Space (or ✓) each time she reads a word.',
  blocked: 'The browser is not letting the game recognise speech. Press Space (or ✓) each time she reads a word.',
  offline: 'The online speech service is not answering. Check the internet, or press Space (or ✓) each time she reads a word.',
  silent: 'The microphone hears sound, but no words are coming back. Press Space (or ✓) each time she reads a word.',
};

let reader: Reader | null = null;
/** For the current reading: the word she is on, filled by a parent or tapped for help. */
export const fillByHand = (): void => reader?.fillByHand();
export const helpWithWord = (): void => void reader?.help();
export const isReading = (): boolean => !!reader;

export const tell = (message: string): void => { $('say').textContent = message; $('say').hidden = !message; };

export interface View { stage: Pick<Stage, 'read' | 'settled'>; strip: Strip }

/** Reads a list of words. Resolves with what happened, or null if it was stopped half way. */
export const readWords = (words: Word[], view: View, recorder: Recorder | null, signal: AbortSignal): Promise<WordResult[] | null> => {
  let stop = () => {};
  const reading = new Promise<boolean>((done) => {
    const ear = $('ear');
    ear.hidden = !recorder;
    ear.classList.remove('off');
    tell('');
    document.body.classList.add('reading');
    let warned = false;
    const mine = (reader = new Reader(words, {
      say: language().voice ? say : async () => { tell('She needs help with this word. Say it to her, then let her say it.'); await wait(PARENT_SAYS); },
      recorder: recorder ?? undefined,
      recogniser: recorder ? new BrowserRecogniser(language().speech) : undefined,
      events: {
        filled: (i) => { if (!warned) tell(''); view.strip.fill(i); view.stage.read(i); },
        nudge: () => view.strip.nudge(),
        sound: (loudness) => ear.style.setProperty('--loud', String(1 + Math.min(0.9, loudness * 9))),
        problem: (p) => { warned = p !== 'offline'; ear.classList.add('off'); tell(PROBLEMS[p]); },
        // Keep recording for a moment, so that the end of the last word is in the film.
        finished: () => void wait(recorder ? 900 : 200).then(() => done(true)),
      },
    }));
    stop = () => { mine.stop(); if (reader === mine) reader = null; ear.hidden = true; tell(''); document.body.classList.remove('reading'); };
    signal.addEventListener('abort', () => done(false), { once: true });
    mine.start();
  });
  const mine = reader!;
  return reading.then((finished) => { stop(); return finished && !signal.aborted ? mine.results : null; });
};

/** Reads a few words from earlier days, with Uma cheering. */
export const playPractice = async (bare: string[], stage: Stage, strip: Strip, recorder: Recorder | null, signal: AbortSignal): Promise<WordResult[] | null> => {
  const words = bare.map((word, i) => makeWord(word, word, { finishes: i }));
  stage.loadPractice(words);
  strip.load(words);
  const results = await readWords(words, { stage, strip }, recorder, signal);
  if (results) await stage.settled();
  return signal.aborted ? null : results;
};

export interface StoryResult { results: WordResult[]; film: Film | null }

export const playStory = async (words: Word[], stage: Stage, strip: Strip, recorder: Recorder | null, signal: AbortSignal): Promise<StoryResult | null> => {
  stage.rewind();
  strip.load(words);
  const results = await readWords(words, { stage, strip }, recorder, signal);
  recorder?.close();
  if (!results) return null;
  await stage.settled();
  await wait(500);
  let film: Film | null = null;
  try { film = recorder?.recording ? makeFilm(recorder.recording, words) : null; } catch (e) { console.error('The film could not be made', e); }
  if (recorder) recorder.recording = null;
  return signal.aborted ? null : { results, film };
};

export const watchFilm = async (film: Film, stage: Stage, strip: Strip, signal: AbortSignal): Promise<void> => {
  stage.rewind();
  strip.goTo(0);
  await wait(700);
  if (signal.aborted) return;
  await playFilm(film, (i) => { strip.fill(i); stage.read(i); }, signal);
  if (signal.aborted) return;
  await stage.settled();
  await wait(700);
};

export const openMicrophone = async (): Promise<Recorder> => { const r = new Recorder(); await r.open(); return r; };
