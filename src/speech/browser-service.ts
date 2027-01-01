// The recognition built into the browser.
import { BrowserRecogniser, canRecognise } from './recogniser';
import type { SpeechService } from './service';

/** Desktop Chrome can listen to a recording from version 135. Older ones quietly use the microphone instead. */
const takesTracks = (): boolean =>
  !/Android|Mobile/.test(navigator.userAgent) && Number(/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent)?.[1]) >= 135;

export const browserService: SpeechService = {
  id: 'browser',
  name: 'Built into the browser',
  about: 'Nothing to download. The browser may send her voice to its online speech service, so it needs the internet.',
  leavesDevice: true,
  understands: () => true,
  works: canRecognise,
  hearsRecordings: () => canRecognise() && takesTracks(),
  prepare: async () => {},
  recogniser: (language, onlyTrack) => new BrowserRecogniser(language.speech, onlyTrack),
};
