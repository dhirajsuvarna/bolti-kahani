// Checks that every picture named in the stories exists, and that each sentence's words match its text. Run: node tools/check-content.mjs
import { existsSync, readFileSync } from 'node:fs';
const read = (f) => JSON.parse(readFileSync(f, 'utf8'));
const problems = [];
const bare = (s) => s.replace(/[^\u0900-\u0963\u0970-\u097f-]/g, '');
const days = read('stories/index.json');
for (const { day, file, title, wordCount } of days) {
  const s = read(file);
  const say = (m) => problems.push(`Day ${day}: ${m}`);
  if (s.day !== day || s.title !== title || s.wordCount !== wordCount) say('the story file and stories/index.json do not agree');
  for (const p of [s.cover, ...s.pictureWords.map((w) => w.icon), ...s.scenes.map((c) => c.art)]) if (!existsSync(p)) say(`missing picture ${p}`);
  let count = 0;
  for (const x of s.scenes.flatMap((c) => c.sentences)) {
    count += x.words.length;
    if (!x.animation) say(`no animation note for: ${x.text}`);
    if (x.text.split(' ').map(bare).join('|') !== x.words.join('|')) say(`the words do not match the text: ${x.text}`);
  }
  if (count !== s.wordCount) say(`wordCount is ${s.wordCount}, but there are ${count} words`);
}
problems.forEach((p) => console.log(p));
console.log(problems.length ? `${problems.length} problems` : `All ${days.length} stories have their pictures, words and animation notes.`);
process.exit(problems.length ? 1 : 0);
