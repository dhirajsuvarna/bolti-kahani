// The stories and their pictures, for every language.
import hindi from '../../stories/hi/index.json';
import kannada from '../../stories/kn/index.json';
import type { LanguageCode } from './languages';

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
export interface DayEntry { day: number; title: string; file: string }

const lists: Record<LanguageCode, DayEntry[]> = { hi: hindi, kn: kannada };
const storyFiles = import.meta.glob<Story>('../../stories/*/day-*.json', { import: 'default', eager: true });
const artFiles = import.meta.glob<string>(['../../art/scenes/*/*.svg', '../../art/icons/*.svg'], { query: '?url', import: 'default', eager: true });

export const daysIn = (language: LanguageCode): DayEntry[] => lists[language];

export const storyOf = (language: LanguageCode, day: number): Story => {
  const story = storyFiles[`../../${lists[language].find((d) => d.day === day)?.file}`];
  if (!story) throw new Error(`There is no ${language} story for day ${day}`);
  return story;
};

/** Turns a path written in a story file into the address of the picture on the site. */
export const artUrl = (path: string): string => {
  const url = artFiles[`../../${path}`];
  if (!url) throw new Error(`Missing picture: ${path}`);
  return url;
};
