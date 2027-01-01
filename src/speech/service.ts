// What every speech service must offer. To add one: write it in its own file and list it in services.ts.
import type { Language } from '../stories/languages';
import type { Recogniser } from './recogniser';

export interface SpeechService {
  id: string;
  /** For parents. */
  name: string;
  about: string;
  /** What a parent should know before the first use, if it needs a download. */
  download?: string;
  /** Whether her voice may be sent to someone else's computer. */
  leavesDevice: boolean;
  understands(language: Language): boolean;
  /** Whether this browser can run it. */
  works(): boolean;
  /** Whether it can also listen to a recording, which the comparison page needs. */
  hearsRecordings(): boolean;
  /** Gets everything ready, which may mean a download. `onProgress` is given a percentage. Quick if it was done before. */
  prepare(language: Language, onProgress?: (percent: number) => void): Promise<void>;
  /** With `onlyTrack` it must never listen to anything but the track it is given. */
  recogniser(language: Language, onlyTrack?: boolean): Recogniser;
}
