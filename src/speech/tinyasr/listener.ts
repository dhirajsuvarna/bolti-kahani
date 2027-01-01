// Decides when to recognise. TinyASR is best at whole phrases, so the phrase she is speaking is heard again from its
// beginning whenever there is more of it, and is finished after a pause.
import type { HeardPhrase } from '../../reading/phrases';
import { loudnessOf, VoiceDetector } from '../voice';
import type { HeardWord } from './messages';

export const RATE = 16_000;
const seconds = (s: number) => Math.round(s * RATE);
/** Hear the phrase again when it has this much more sound. */
const MORE = seconds(0.25);
/** Hear it once more this long after she stops, when her last word is complete. */
const SETTLED = seconds(0.35);
/** A pause this long ends the phrase. Shorter ones may be a child sounding out a word. */
const PAUSE = seconds(1);
/** Sound kept from before she starts, because voices begin softly. */
const LEAD = seconds(0.4);
/** Longer phrases take too long to hear again, so they are split between words. */
const LONGEST = seconds(8);

export class Listener {
  onPhrase: (phrase: HeardPhrase) => void = () => {};
  private detector = new VoiceDetector();
  private sound = new Float32Array(0);
  private id = 0;
  private words: HeardWord[] = [];
  /** Where in the sound she was last speaking, or 0 if she has not begun. */
  private voiceEnd = 0;
  private heardTo = 0;
  private busy = false;
  private stopped = false;

  constructor(private recognise: (sound: Float32Array) => Promise<HeardWord[]>) {}

  add(piece: Float32Array): void {
    if (this.stopped || !piece.length) return;
    const longer = new Float32Array(this.sound.length + piece.length);
    longer.set(this.sound);
    longer.set(piece, this.sound.length);
    this.sound = longer;
    if (this.detector.hears(loudnessOf(piece))) this.voiceEnd = this.sound.length;
    else if (!this.voiceEnd) this.sound = this.sound.slice(-LEAD);
    this.next();
  }

  stop(): void {
    this.stopped = true;
  }

  private next(): void {
    if (this.busy || this.stopped || !this.voiceEnd) return;
    const length = this.sound.length;
    const quiet = length - this.voiceEnd;
    const spokeMore = this.voiceEnd > this.heardTo && length - this.heardTo >= MORE;
    const lastLook = quiet >= SETTLED && this.heardTo < this.voiceEnd + SETTLED;
    if (spokeMore || lastLook) void this.hear();
    else if (quiet >= PAUSE) this.finish(this.words, this.voiceEnd + seconds(0.2));
  }

  private async hear(): Promise<void> {
    this.busy = true;
    // The copy is given away, and is empty afterwards.
    const { length } = this.sound;
    try {
      const words = await this.recognise(this.sound.slice());
      if (this.stopped) return;
      this.heardTo = length;
      this.words = words;
      const last = words.at(-1);
      if (length > LONGEST && words.length > 1 && last) this.finish(words.slice(0, -1), seconds(last.start));
      else this.tell(words, false);
    } finally {
      this.busy = false;
    }
    this.next();
  }

  private tell(words: HeardWord[], final: boolean): void {
    if (words.length) this.onPhrase({ id: `t${this.id}`, alternatives: [words.map((w) => w.text).join(' ')], final });
  }

  /** Ends the phrase, and begins the next one at `from`. */
  private finish(words: HeardWord[], from: number): void {
    this.tell(words, true);
    this.id++;
    this.sound = this.sound.slice(from);
    this.voiceEnd = Math.max(0, this.voiceEnd - from);
    this.heardTo = 0;
    this.words = [];
  }
}
