// Plays things: a practice round, a story, or her film. It joins the reader to the stage, the words and the microphone.
import { makeFilm, type Film } from '../film/make-film';
import { playFilm } from '../film/play-film';
import { Reader, type WordResult } from '../reading/reader';
import type { Recorder } from '../speech/recorder';
import type { SpeechService } from '../speech/service';
import { say } from '../speech/say';
import type { Stage } from '../stage/stage';
import type { Language } from '../stories/languages';
import type { Word } from '../stories/words';
import type { DeveloperPanel } from '../ui/developer-panel';
import type { ReadingBar } from '../ui/reading-bar';
import type { Strip } from '../ui/strip';
import { wait } from '../wait';

/** Without spoken help, the game stops listening for this long while a parent says the word. */
const PARENT_SAYS = 3000;
/** Keep recording for a moment, so that the end of the last word is in the film. */
const LAST_WORD = 900;

export interface Listening {
  language: Language;
  recorder: Recorder | null;
  service: SpeechService;
  signal: AbortSignal;
}

/** Each activity resolves with null if it was stopped half way. */
export class Session {
  private reader: Reader | null = null;
  constructor(
    private stage: Stage,
    private strip: Strip,
    private bar: ReadingBar,
    private developer: DeveloperPanel,
  ) {}

  get isReading(): boolean {
    return !!this.reader;
  }
  /** A parent fills the current word. */
  fillByHand(): void {
    this.reader?.fillByHand();
  }
  helpWithWord(): void {
    void this.reader?.help();
  }

  /** Puts a story's words on the strip, ready behind the first screen. */
  showWords(words: Word[]): void {
    this.strip.load(words);
  }

  async practise(words: Word[], listening: Listening): Promise<WordResult[] | null> {
    this.stage.loadPractice(words);
    const results = await this.read(words, listening);
    if (results) await this.stage.settled();
    return listening.signal.aborted ? null : results;
  }

  /** The story must already be on the stage. */
  async readStory(words: Word[], listening: Listening): Promise<{ results: WordResult[]; film: Film | null } | null> {
    const { recorder, signal } = listening;
    this.stage.rewind();
    const results = await this.read(words, listening);
    const recording = recorder?.recording;
    recorder?.close();
    if (!results) return null;
    await this.stage.settled();
    await wait(500);
    if (signal.aborted) return null;
    let film: Film | null = null;
    try {
      film = recording ? makeFilm(recording, words) : null;
    } catch (e) {
      console.error('The film could not be made', e);
    }
    return { results, film };
  }

  async watch(film: Film, signal: AbortSignal): Promise<void> {
    this.stage.rewind();
    this.strip.goTo(0);
    await wait(700);
    if (signal.aborted) return;
    await playFilm(film, (i) => this.showRead(i), signal);
    if (signal.aborted) return;
    await this.stage.settled();
    await wait(700);
  }

  private async read(words: Word[], { language, recorder, service, signal }: Listening): Promise<WordResult[] | null> {
    this.strip.load(words);
    this.bar.open(!!recorder);
    this.developer.clear();
    this.developer.waitingFor(words[0]?.bare);
    const askParent = async () => {
      this.bar.tell('She needs help with this word. Say it to her, then let her say it.');
      await wait(PARENT_SAYS);
    };
    const reader = new Reader(words, {
      say: language.voice ? say : askParent,
      recorder: recorder ?? undefined,
      recogniser: recorder ? service.recogniser(language) : undefined,
      events: {
        filled: (i) => {
          this.bar.wordRead();
          this.developer.waitingFor(words[i + 1]?.bare);
          this.showRead(i);
        },
        heard: (report) => this.developer.heard(report),
        nudge: () => this.strip.nudge(),
        sound: (loudness) => this.bar.loudness(loudness),
        problem: (problem) => this.bar.problem(problem),
      },
    });
    this.reader = reader;
    signal.addEventListener('abort', () => reader.stop(), { once: true });
    const finished = await reader.read();
    if (finished) await wait(recorder ? LAST_WORD : 200);
    reader.stop();
    if (this.reader === reader) {
      this.reader = null;
      this.bar.close();
    }
    return finished && !signal.aborted ? reader.results : null;
  }

  private showRead(index: number): void {
    this.strip.fill(index);
    this.stage.read(index);
  }
}
