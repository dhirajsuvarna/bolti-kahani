// Where TinyASR's files are (tools/get-speech-files.mjs puts them there), and which one knows which language.
import type { LanguageCode } from '../../stories/languages';

export const FOLDER = 'tinyasr/388ffb2';
/** One file serves several languages, so a new Indian language may already be here. */
export const PACKS: Partial<Record<LanguageCode, { file: string; megabytes: number }>> = {
  hi: { file: 'hi-mr-ur.bin', megabytes: 32 },
  kn: { file: 'ta-te-kn-ml.bin', megabytes: 39 },
};
