// The story files, and the story as one long list of words to read.
import alternatives from '../stories/alternatives.json';
import index from '../stories/index.json';
import { soundKey } from './listen/matching';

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

const storyFiles = import.meta.glob<Story>('../stories/day-*.json', { import: 'default', eager: true });
const artFiles = import.meta.glob<string>('../art/{scenes,icons}/*.svg', { query: '?url', import: 'default', eager: true });

export const days = index;

export const storyOf = (day: number): Story => {
  const story = storyFiles[`../${index.find((d) => d.day === day)?.file}`];
  if (!story) throw new Error(`There is no story for day ${day}`);
  return story;
};

/** Turns a path written in a story file into the address of the picture on the site. */
export const artUrl = (path: string): string => {
  const url = artFiles[`../${path}`];
  if (!url) throw new Error(`Missing picture: ${path}`);
  return url;
};

const spellings: Record<string, string[] | undefined> = alternatives;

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
