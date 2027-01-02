// Helps the create-stories skill (.claude/skills/create-stories/) while it writes. Each command takes a language code.
//   node tools/draft-stories.mjs brief mr 1    what each story of stage 1 may use and must do. Without a stage, what is still to write
//   node tools/draft-stories.mjs tidy mr       fills in the words, counts and signs of the drafts from their sentences
//   node tools/draft-stories.mjs blind mr 1    only the text of stage 1, for a reviewer who must not see what it should mean
//   node tools/draft-stories.mjs page mr       writes docs/reading/<language>.md, for a person to read
import { mkdirSync, writeFileSync } from 'node:fs';
import { bare, read, storiesIn } from './stories.mjs';
import { lessonFor, stageOf, STORIES_IN_A_STAGE, usualLength } from './story-rules.mjs';

const [command, language, stage] = process.argv.slice(2);
const plan = language && read(`stories/${language}/stages.json`);
const total = plan && plan.stages.length * STORIES_IN_A_STAGE;
const all = plan && storiesIn(language).sort((a, b) => a.story.day - b.story.day);
const chosen = all?.filter((s) => !stage || stageOf(s.story.day) === Number(stage));
const signs = (list) => list.map((u) => (/^\p{M}/u.test(u) ? `◌${u}` : u)).join(' ') || 'none';

const commands = {
  brief() {
    if (!stage) {
      plan.stages.forEach((s) => {
        const written = all.filter((x) => stageOf(x.story.day) === s.stage);
        console.log(`Stage ${s.stage} (${signs(s.adds.flat())}): ${written.length} of ${STORIES_IN_A_STAGE} written`);
      });
      return;
    }
    console.log(`Letters she knows: ${plan.letters}`);
    for (let day = (stage - 1) * STORIES_IN_A_STAGE + 1; day <= stage * STORIES_IN_A_STAGE; day++) {
      const lesson = lessonFor(plan, day);
      const [low, high] = usualLength(day, total);
      console.log(
        `\nStory ${day} of ${total}: ${lesson.job}\n  new: ${signs(lesson.fresh)}\n  earlier: ${signs(lesson.earlier)}\n  not allowed: every other sign${lesson.joined === 'doubled' ? ', and joined letters that are not doubled' : ''}\n  about ${low} to ${high} words in six scenes`,
      );
      const there = all.find((s) => s.story.day === day);
      if (there) console.log(`  already written: ${there.file} (${there.draft ? 'a draft' : 'in the game'})`);
    }
  },
  tidy() {
    for (const { file, story, draft } of all) {
      if (!draft) continue;
      for (const { sentences } of story.scenes)
        for (const s of sentences) {
          s.text = s.text.normalize('NFC').trim();
          s.words = s.text.split(' ').map(bare);
        }
      const fresh = lessonFor(plan, story.day).fresh;
      Object.assign(story, {
        checked: false,
        newSigns: fresh.join(' ') || 'practice',
        wordCount: story.scenes.flatMap((c) => c.sentences.flatMap((s) => s.words)).length,
      });
      writeFileSync(file, `${JSON.stringify(story, null, 1)}\n`);
      console.log(`${file}: ${story.wordCount} words`);
    }
  },
  blind() {
    for (const { story } of chosen) {
      console.log(`\nStory ${story.day}: ${story.title}`);
      story.scenes.forEach((c, i) =>
        c.sentences.forEach((s, j) => console.log(`${story.day}.${i + 1}.${j + 1}  ${s.text}`)),
      );
    }
  },
  page() {
    const parts = [
      `# ${plan.english} stories to read`,
      `${all.length} of ${total} written. Every story marked "waiting" needs a fluent reader before a child may see it.`,
      `The order of the stages ${plan.confirmed ? 'is confirmed' : 'has not been confirmed by a teacher or fluent reader'}: ${plan.stages.map((s) => `${s.stage}. ${signs(s.adds.flat())}`).join('; ')}.`,
      ...Object.entries(plan.leftOut ?? {}).map(([what, why]) => `- Never used: ${signs([...what])} (${why})`),
    ];
    for (const { story } of all) {
      parts.push(
        `## ${story.day}. ${story.title}`,
        `${story.titleEnglish ? `${story.titleEnglish.replace(/[^.!?]$/, '$&.')} ` : ''}Stage ${stageOf(story.day)}, new: ${story.newSigns}, ${story.wordCount} words, ${story.checked === false ? 'waiting for a reader' : 'not marked as waiting'}.`,
      );
      if (story.doubts?.length) parts.push(`**Please look closely:** ${story.doubts.join(' ')}`);
      const rows = story.scenes.map(
        (c, i) => `| ${i + 1} | ${c.sentences.map((s) => s.text).join(' ')} | ${c.roman} | ${c.english} |`,
      );
      parts.push(
        `| | ${plan.english} | In roman letters | English |\n| --- | --- | --- | --- |\n${rows.join('\n')}`,
        `Ask her: ${story.parentQuestion}`,
      );
    }
    mkdirSync('docs/reading', { recursive: true });
    const file = `docs/reading/${plan.english.toLowerCase()}.md`;
    writeFileSync(file, `${parts.join('\n\n').replace(/\n\n(?=- Never)/g, '\n')}\n`);
    console.log(file);
  },
};
if (!commands[command] || !plan) {
  console.log('Use: node tools/draft-stories.mjs brief|tidy|blind|page <language code> [stage]');
  process.exit(1);
}
commands[command]();
