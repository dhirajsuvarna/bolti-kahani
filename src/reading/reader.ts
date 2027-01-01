// Listens to her read a list of words, and helps when a word is hard. It knows nothing about the screen.
import type { Problem, Recogniser } from '../speech/recogniser';
import type { Recorder } from '../speech/recorder';
import type { Word } from '../stories/words';
import { wait } from '../wait';
import { PhraseTracker, type Filling, type HeardPhrase } from './phrases';

export interface WordResult {
  word: string;
  filledBy: 'voice' | 'key' | 'help' | '';
  heard: string[];
  helped: boolean;
}
/** What the speech service sent, before the matching rules, and what the game made of it. */
export interface HeardReport {
  phrase: HeardPhrase;
  /** The words this report filled, and why. */
  filled: (Filling & { word: string })[];
  /** The word that the rest of it did not match, and which try at that word this was. */
  missed?: { word: string; tries: number };
  /** The game was helping, so it did not count. */
  helping: boolean;
}
export interface ReaderEvents {
  heard(report: HeardReport): void;
  filled(index: number): void;
  nudge(index: number): void;
  sound(loudness: number): void;
  problem(problem: Problem): void;
}
export interface ReaderParts {
  recogniser?: Recogniser;
  recorder?: Pick<Recorder, 'begin' | 'now' | 'mark' | 'mute' | 'track' | 'onSound'>;
  say(word: string): Promise<void>;
  events: ReaderEvents;
}

/** After this long without a word, the current word bounces. */
const QUIET_NUDGE = 8000;
/** After this many tries that do not match, the game helps. */
const TRIES = 2;
/** After helping, wait at most this long for her to repeat the word. */
const REPEAT_LIMIT = 6000;

export class Reader {
  index = 0;
  readonly results: WordResult[];
  private tracker: PhraseTracker;
  private active = false;
  private helping = false;
  private speaking = false;
  private skipHelp: (() => void) | null = null;
  private spokeAfterHelp = false;
  private voiced = 0;
  private quiet = 0;
  private lastSign = 0;
  private timer?: ReturnType<typeof setInterval>;
  private end: (finished: boolean) => void = () => {};

  constructor(
    private words: Word[],
    private parts: ReaderParts,
  ) {
    this.results = words.map((w) => ({ word: w.bare, filledBy: '', heard: [], helped: false }));
    this.tracker = new PhraseTracker(words);
  }

  /** Listens until every word is filled (true) or it is stopped (false). It keeps recording until `stop`. */
  read(): Promise<boolean> {
    this.start();
    return new Promise((end) => {
      this.end = end;
    });
  }

  private start(): void {
    const { recogniser, recorder, events } = this.parts;
    this.active = true;
    this.lastSign = Date.now();
    this.timer = setInterval(() => this.nudgeIfQuiet(), 500);
    if (recorder) {
      recorder.begin();
      recorder.onSound = (loudness, voice, seconds) => {
        if (voice && !this.speaking) {
          this.voiced += seconds;
          this.quiet = 0;
          this.lastSign = Date.now();
          recogniser?.voiceHeard(seconds);
        } else this.quiet += seconds;
        events.sound(this.speaking ? 0 : loudness);
      };
    }
    if (recogniser) {
      recogniser.onWords = (phrase) => this.hear(phrase);
      recogniser.onError = (problem) => events.problem(problem);
      recogniser.start(recorder?.track);
    }
  }

  stop(): void {
    this.active = false;
    clearInterval(this.timer);
    this.parts.recogniser?.stop();
    if (this.parts.recorder) this.parts.recorder.onSound = () => {};
    this.end(false);
  }

  /** A parent fills the current word. */
  fillByHand(): void {
    if (!this.active) return;
    if (this.helping) {
      this.skipHelp?.();
      return;
    }
    this.fill('key');
    this.tracker.settle(this.index);
  }

  /** Says the word, lets her repeat it, then moves on whatever is heard. */
  async help(): Promise<void> {
    if (this.helping || !this.active || this.index >= this.words.length) return;
    const { recorder, events, say } = this.parts;
    this.helping = this.speaking = true;
    let skipped = false;
    this.skipHelp = () => {
      skipped = true;
    };
    this.results[this.index].helped = true;
    const from = recorder?.now() ?? 0;
    events.nudge(this.index);
    await say(this.words[this.index].bare);
    await wait(350);
    recorder?.mute(from);
    this.speaking = false;
    this.tracker.settle(this.index);
    this.spokeAfterHelp = false;
    this.voiced = this.quiet = 0;
    const start = Date.now();
    while (!skipped && this.active && Date.now() - start < REPEAT_LIMIT) {
      await wait(100);
      if ((this.voiced > 0.18 && this.quiet > 0.45) || (this.spokeAfterHelp && (this.quiet > 0.45 || !recorder))) break;
    }
    this.helping = false;
    this.skipHelp = null;
    if (!this.active) return;
    this.fill('help');
    this.tracker.settle(this.index);
  }

  private hear(phrase: HeardPhrase): void {
    if (!this.active || this.index >= this.words.length) return;
    const from = this.index;
    const heard = this.tracker.hear(phrase, from);
    const report = { phrase, filled: [], helping: this.helping };
    if (this.helping) {
      this.spokeAfterHelp ||= heard.spoke;
      this.parts.events.heard(report);
      return;
    }
    while (this.index < heard.next) this.fill('voice');
    const current = this.results[this.index];
    this.parts.events.heard({
      ...report,
      filled: this.results.slice(from, this.index).map(({ word }, i) => {
        const { heard: written, why } = heard.fillings[i];
        return { word, heard: written, why: why === 'same sound' && written === word ? 'exact' : why };
      }),
      missed: heard.missed === undefined ? undefined : { word: current.word, tries: current.heard.length + 1 },
    });
    if (heard.missed !== undefined) this.miss(heard.missed);
  }

  private fill(by: 'voice' | 'key' | 'help'): void {
    if (!this.active || this.index >= this.words.length) return;
    this.parts.recorder?.mark({ type: 'filled', by, word: this.index });
    this.results[this.index].filledBy = by;
    this.lastSign = Date.now();
    this.parts.events.filled(this.index++);
    if (this.index >= this.words.length) this.end(true);
  }

  private miss(heard: string): void {
    const result = this.results[this.index];
    this.parts.recorder?.mark({ type: 'missed', word: this.index });
    result.heard.push(heard.trim());
    this.lastSign = Date.now();
    if (result.heard.length >= TRIES) void this.help();
    else this.parts.events.nudge(this.index);
  }

  private nudgeIfQuiet(): void {
    if (this.helping || this.index >= this.words.length || Date.now() - this.lastSign < QUIET_NUDGE) return;
    this.parts.events.nudge(this.index);
    this.lastSign = Date.now();
  }
}
