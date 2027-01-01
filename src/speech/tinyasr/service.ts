import type { SpeechService } from '../service';
import { load } from './engine';
import { PACKS } from './files';
import { TinyAsrRecogniser } from './recogniser';

const works = (): boolean =>
  typeof WebAssembly === 'object' && 'AudioContext' in globalThis && 'DecompressionStream' in globalThis;

const download = 'The first time, it downloads 30 to 40 MB for each language.';

export const tinyAsr: SpeechService = {
  id: 'tinyasr',
  name: 'TinyASR, on this device',
  about: `Her voice stays on this device. ${download} It is new, and needs a fairly fast computer.`,
  download,
  leavesDevice: false,
  understands: (language) => !!PACKS[language.code],
  works,
  hearsRecordings: works,
  prepare: (language, onProgress) => load(language.code, onProgress),
  recogniser: (language) => new TinyAsrRecogniser(language.code),
};
