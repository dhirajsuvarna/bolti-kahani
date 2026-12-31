// The story files, and the story as one long list of words to read.
import hindiSpellings from '../stories/alternatives.json';
import hindi from '../stories/index.json';
import kannadaSpellings from '../stories/kn/alternatives.json';
import kannada from '../stories/kn/index.json';
import type { LanguageCode } from './languages';
import { soundKey } from './listen/matching';
import { language } from './store';

export interface Sentence { text: string; words: string[]; animation: string }
export interface SceneData { scene: number; art: string; sentences: Sentence[]; roman: string; english: string }
export interface Story {
  day: number;
  title: string;
  newSigns: string;
  color: string;
  cover: string;
  pictureWords: { word: string; icon: string }[];
  scenes: SceneData[];
  parentQuestion: string;
  wordCount: number;
  /** False until a fluent reader has approved the text. The child's path does not open such a story. */
  checked?: boolean;
}

export interface Word {
  /** As printed, with its punctuation. */
  text: string;
  bare: string;
  key: string;
  also: string[];
  scene: number;
  /** The sentence this word finishes within its scene, or -1. */
  finishes: number;
  endsScene: boolean;
}

const storyFiles = import.meta.glob<Story>(['../stories/day-*.json', '../stories/kn/day-*.json'], { import: 'default', eager: true });
const artFiles = import.meta.glob<string>('../art/{scenes,icons}/*.svg', { query: '?url', import: 'default', eager: true });

const lists = { hi: hindi, kn: kannada };
export const days = (code: LanguageCode = language().code) => lists[code];

export const storyOf = (day: number, code?: LanguageCode): Story => {
  const story = storyFiles[`../${days(code).find((d) => d.day === day)?.file}`];
  if (!story) throw new Error(`There is no story for day ${day}`);
  return story;
};
export const isChecked = (day: number): boolean => storyOf(day).checked !== false;

/** Turns a path written in a story file into the address of the picture on the site. */
export const artUrl = (path: string): string => {
  const url = artFiles[`../${path}`];
  if (!url) throw new Error(`Missing picture: ${path}`);
  return url;
};

const spellings: Record<string, string[] | undefined> = { ...hindiSpellings, ...kannadaSpellings };

export const makeWord = (bare: string, text = bare, place: Partial<Word> = {}): Word => ({
  text, bare, key: soundKey(bare), also: (spellings[bare] ?? []).map(soundKey), scene: 0, finishes: -1, endsScene: false, ...place,
});

export const wordsOf = (story: Story): Word[] =>
  story.scenes.flatMap((scene, s) => scene.sentences.flatMap((sentence, n) => {
    const printed = sentence.text.split(' ');
    return printed.map((text, i) => {
      const last = i === printed.length - 1;
      return makeWord(sentence.words[i], text, { scene: s, finishes: last ? n : -1, endsScene: last && n === scene.sentences.length - 1 });
    });
  }));
