// Speech recognition behind one small interface, so that another service can take its place.
import type { HeardPhrase } from '../reading/phrases';

export type Problem = 'unsupported' | 'blocked' | 'offline' | 'silent' | 'stopped';
export interface Recogniser {
  start(track?: MediaStreamTrack): void;
  stop(): void;
  onWords: (phrase: HeardPhrase) => void;
  onError: (problem: Problem) => void;
  /** Told how long she has been speaking, to notice when no words come back. */
  voiceHeard(seconds: number): void;
}

interface SpeechResult extends ArrayLike<{ transcript: string }> {
  isFinal: boolean;
}
interface SpeechEvent {
  resultIndex: number;
  results: ArrayLike<SpeechResult>;
}
interface SpeechApi {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: SpeechEvent) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(track?: MediaStreamTrack): void;
  abort(): void;
}
const api = (): (new () => SpeechApi) | undefined => {
  const w = window as unknown as Record<string, (new () => SpeechApi) | undefined>;
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};
export const canRecognise = (): boolean => !!api();

export class BrowserRecogniser implements Recogniser {
  onWords: (phrase: HeardPhrase) => void = () => {};
  onError: (problem: Problem) => void = () => {};
  private current: SpeechApi | null = null;
  private track?: MediaStreamTrack;
  // Newer desktop Chrome can recognise from the same sound that is being recorded. Fall back if it cannot.
  private useTrack = true;
  private session = 0;
  private networkFailures = 0;
  private anyWords = false;
  private toldSilent = false;
  private voiceWithoutWords = 0;

  /** With `onlyTrack` it reports a problem instead of falling back to the microphone. */
  constructor(
    private language: string,
    private onlyTrack = false,
  ) {}

  start(track?: MediaStreamTrack): void {
    this.track = track;
    this.anyWords = this.toldSilent = false;
    this.networkFailures = this.voiceWithoutWords = 0;
    this.listen();
  }

  stop(): void {
    const c = this.current;
    this.current = null;
    try {
      c?.abort();
    } catch {
      /* it had already stopped */
    }
  }

  voiceHeard(seconds: number): void {
    this.voiceWithoutWords += seconds;
    if (!this.current || this.voiceWithoutWords <= (this.useTrack ? 5 : 10)) return;
    this.voiceWithoutWords = 0;
    if (this.useTrack) {
      this.useTrack = false;
      this.stop();
      this.listen();
    } else if (!this.anyWords && !this.toldSilent) {
      this.toldSilent = true;
      this.onError('silent');
    }
  }

  private listen(): void {
    const Api = api();
    if (!Api) {
      this.onError('unsupported');
      return;
    }
    const me = (this.current = new Api());
    const session = ++this.session;
    me.lang = this.language;
    me.continuous = true;
    me.interimResults = true;
    me.maxAlternatives = 5;
    me.onresult = (e) => {
      if (me !== this.current) return;
      this.anyWords = true;
      this.voiceWithoutWords = this.networkFailures = 0;
      for (let i = e.resultIndex; i < e.results.length && me === this.current; i++) {
        const r = e.results[i];
        this.onWords({ id: `${session}.${i}`, alternatives: Array.from(r, (a) => a.transcript), final: r.isFinal });
      }
    };
    me.onerror = ({ error }) => {
      if (me !== this.current || error === 'no-speech' || error === 'aborted') return;
      if (this.useTrack && error !== 'network') {
        if (this.onlyTrack) {
          this.current = null;
          this.onError('unsupported');
        } else this.useTrack = false;
        return;
      }
      if (['not-allowed', 'service-not-allowed', 'language-not-supported'].includes(error)) {
        this.current = null;
        this.onError('blocked');
      } else if (++this.networkFailures === 3) this.onError('offline');
    };
    // The browser stops listening from time to time. Start again straight away.
    me.onend = () => {
      if (me === this.current)
        setTimeout(
          () => {
            if (me === this.current) this.listen();
          },
          this.networkFailures ? 1500 : 120,
        );
    };
    try {
      if (this.useTrack && this.track) me.start(this.track);
      else me.start();
    } catch {
      if (this.useTrack && !this.onlyTrack) {
        this.useTrack = false;
        setTimeout(() => {
          if (me === this.current) this.listen();
        }, 200);
      } else {
        this.current = null;
        this.onError('blocked');
      }
    }
  }
}
