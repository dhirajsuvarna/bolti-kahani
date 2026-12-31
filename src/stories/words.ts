// A story, or a practice round, as one long list of words to read.
import hindi from '../../stories/hi/alternatives.json';
import kannada from '../../stories/kn/alternatives.json';
import { soundKey, type Target } from '../reading/matching';
import type { LanguageCode } from './languages';
import type { Story } from './library';

export interface Word extends Target {
  /** As printed, with its punctuation. */
  text: string;
  bare: string;
  scene: number;
  /** The sentence this word finishes within its scene, or -1. */
  finishes: number;
  endsScene: boolean;
}

/** Other spellings that the recogniser writes for the same sound. */
const spellings: Record<LanguageCode, Record<string, string[] | undefined>> = { hi: hindi, kn: kannada };

const makeWord = (language: LanguageCode, bare: string, text: string, place: Pick<Word, 'scene' | 'finishes' | 'endsScene'>): Word => ({
  text, bare, key: soundKey(bare), also: (spellings[language][bare] ?? []).map(soundKey), ...place,
});

export const wordsOf = (language: LanguageCode, story: Story): Word[] =>
  story.scenes.flatMap((scene, s) => scene.sentences.flatMap(({ text, words }, n) =>
    text.split(' ').map((printed, i, all) => {
      const last = i === all.length - 1;
      return makeWord(language, words[i], printed, { scene: s, finishes: last ? n : -1, endsScene: last && n === scene.sentences.length - 1 });
    })));

/** In practice each word stands alone, so each one gets its own cheer. */
export const practiceRound = (language: LanguageCode, words: string[]): Word[] =>
  words.map((word, i) => makeWord(language, word, word, { scene: 0, finishes: i, endsScene: false }));
