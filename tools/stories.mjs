// Lists every story file, for the other tools.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
export { bare } from './story-rules.mjs';

export const read = (file) => JSON.parse(readFileSync(file, 'utf8'));
export const languages = readdirSync('stories');

/** The stories in a language's index, then its drafts, which are not in the index. */
export const storiesIn = (language) => {
  const drafts = `stories/${language}/drafts`;
  const index = `stories/${language}/index.json`;
  return [
    // A new language has only drafts at first.
    ...(existsSync(index) ? read(index) : []).map((entry) => ({ ...entry, draft: false, story: read(entry.file) })),
    ...(existsSync(drafts) ? readdirSync(drafts) : []).map((name) => ({
      file: `${drafts}/${name}`,
      draft: true,
      story: read(`${drafts}/${name}`),
    })),
  ];
};
