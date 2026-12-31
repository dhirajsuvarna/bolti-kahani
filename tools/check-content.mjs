// Checks that every picture named in the stories exists, and that each sentence's words match its text. Run: node tools/check-content.mjs
import { existsSync } from 'node:fs';
import { languages, storiesIn } from './stories.mjs';

const problems = [];
const bare = (s) => s.replace(/[^\u0900-\u0963\u0970-\u097f\u0c80-\u0cff-]/g, '');
const all = languages.flatMap(storiesIn);
for (const { file, story, draft, ...entry } of all) {
  const say = (m) => problems.push(`${file}: ${m}`);
  if (!draft && ['day', 'title', 'wordCount', 'newSigns'].some((k) => entry[k] !== story[k]))
    say('the story file and its index.json do not agree');
  // Drafts get their pictures once the text is approved.
  if (!draft)
    for (const p of [story.cover, ...story.pictureWords.map((w) => w.icon), ...story.scenes.map((c) => c.art)])
      if (!existsSync(p)) say(`missing picture ${p}`);
  const sentences = story.scenes.flatMap((c) => c.sentences);
  for (const { text, words, animation } of sentences) {
    if (!animation) say(`no animation note for: ${text}`);
    if (text.split(' ').map(bare).join('|') !== words.join('|')) say(`the words do not match the text: ${text}`);
  }
  const count = sentences.flatMap((x) => x.words).length;
  if (count !== story.wordCount) say(`wordCount is ${story.wordCount}, but there are ${count} words`);
}
problems.forEach((p) => console.log(p));
console.log(problems.length ? `${problems.length} problems` : `All ${all.length} stories have what they need.`);
process.exit(problems.length ? 1 : 0);
