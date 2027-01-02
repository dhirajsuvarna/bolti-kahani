// The one checker for every language. Run: node tools/check-stories.mjs            (every language)
//                                          node tools/check-stories.mjs mr 1       (Marathi, stage 1, with advice for the writer)
// It fails on a broken rule. Suggestions never make it fail.
import { existsSync } from 'node:fs';
import { languages, read, storiesIn } from './stories.mjs';
import { checkStory, problemsInPlan, stageOf, STORIES_IN_A_STAGE } from './story-rules.mjs';

const [only, stage] = process.argv.slice(2);
if (only && !languages.includes(only)) {
  console.log(`There is no folder stories/${only}/. Languages so far: ${languages.join(', ')}`);
  process.exit(1);
}
let bad = 0;
for (const language of only ? [only] : languages) {
  const file = `stories/${language}/stages.json`;
  const planProblems = existsSync(file) ? problemsInPlan(read(file)) : [`there is no stage plan`];
  planProblems.forEach((p) => console.log(`${file}: ${p}`));
  bad += planProblems.length;
  if (planProblems.length) continue;
  const plan = read(file);
  const total = plan.stages.length * STORIES_IN_A_STAGE;
  const all = storiesIn(language).sort((a, b) => a.story.day - b.story.day);
  const suggestions = [];
  const twice = all.filter((s, i) => i && all[i - 1].story.day === s.story.day);
  for (const { file: f, story } of twice) problem(f, `there are two stories for place ${story.day}`);
  for (const { file: f, story, draft } of all) {
    if (stage && stageOf(story.day) !== Number(stage)) continue;
    const found = checkStory(plan, story, { draft });
    found.problems.forEach((p) => problem(f, p));
    found.suggestions.forEach((s) => suggestions.push(`  ${f}: ${s}`));
  }
  const approved = all.filter((s) => !s.draft && s.story.checked !== false).length;
  console.log(
    `${plan.english}: ${all.length} of ${total} stories written, ${all.filter((s) => s.draft).length} of them drafts without pictures, ${approved} not marked as waiting for a reader.` +
      (plan.confirmed ? '' : ' Nobody has confirmed the order of its stages yet.'),
  );
  if (suggestions.length) console.log(`Only suggestions, if they fit the story:\n${suggestions.join('\n')}`);
}
function problem(file, text) {
  bad++;
  console.log(`${file}: ${text}`);
}
console.log(bad ? `${bad} problems` : 'Every story keeps the rules.');
process.exit(bad ? 1 : 0);
