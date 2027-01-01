import type { HeardPhrase } from '../../reading/phrases';
import type { LanguageCode } from '../../stories/languages';
import type { Problem, Recogniser } from '../recogniser';
import { load, recognise } from './engine';
import { Listener, RATE } from './listener';
import { Resampler } from './resample';

const FRAME = 2048;
/** After this many seconds of voice without a word, tell the parent. */
const SILENT = 10;

export class TinyAsrRecogniser implements Recogniser {
  onWords: (phrase: HeardPhrase) => void = () => {};
  onError: (problem: Problem) => void = () => {};
  private context: AudioContext | null = null;
  private listener: Listener | null = null;
  private voiceWithoutWords = 0;
  private told = false;

  constructor(private language: LanguageCode) {}

  start(track?: MediaStreamTrack): void {
    this.stop();
    this.voiceWithoutWords = 0;
    this.told = false;
    if (!track) {
      this.onError('blocked');
      return;
    }
    const broken = (e: unknown) => {
      if (this.listener !== listener) return;
      console.warn('TinyASR stopped', e);
      this.stop();
      this.onError('stopped');
    };
    const listener = (this.listener = new Listener(async (sound) => {
      try {
        // Already loaded, unless another language was used since.
        await load(this.language);
        return await recognise(sound);
      } catch (e) {
        broken(e);
        return [];
      }
    }));
    listener.onPhrase = (phrase) => {
      this.voiceWithoutWords = 0;
      this.onWords(phrase);
    };
    const context = (this.context = new AudioContext());
    const resampler = new Resampler(context.sampleRate, RATE);
    const node = context.createScriptProcessor(FRAME, 1, 1);
    node.onaudioprocess = (e) => listener.add(resampler.take(e.inputBuffer.getChannelData(0)));
    // The node runs only while it is connected. It writes nothing, so nothing is heard.
    context
      .createMediaStreamSource(new MediaStream([track]))
      .connect(node)
      .connect(context.destination);
  }

  stop(): void {
    this.listener?.stop();
    this.listener = null;
    void this.context?.close();
    this.context = null;
  }

  voiceHeard(seconds: number): void {
    this.voiceWithoutWords += seconds;
    if (!this.listener || this.told || this.voiceWithoutWords <= SILENT) return;
    this.told = true;
    this.onError('silent');
  }
}
