// Lists every story file, for the other tools.
import { existsSync, readFileSync, readdirSync } from 'node:fs';

export const read = (file) => JSON.parse(readFileSync(file, 'utf8'));
export const languages = readdirSync('stories');

/** The stories in a language's index, then its drafts, which are not in the index. */
export const storiesIn = (language) => {
  const drafts = `stories/${language}/drafts`;
  return [
    ...read(`stories/${language}/index.json`).map((entry) => ({ ...entry, draft: false, story: read(entry.file) })),
    ...(existsSync(drafts) ? readdirSync(drafts) : []).map((name) => ({
      file: `${drafts}/${name}`,
      draft: true,
      story: read(`${drafts}/${name}`),
    })),
  ];
};
export const textsOf = (story) => [
  story.title,
  ...(story.pictureWords ?? []).map((w) => w.word),
  ...story.scenes.flatMap((c) => c.sentences.map((x) => x.text)),
];
