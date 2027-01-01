// Checks that each day's story uses only the signs taught up to that day. Run from the project root: node tools/check-letters.mjs
import { languages, storiesIn, textsOf } from './stories.mjs';

let bad = 0;
const problem = (m) => {
  bad++;
  console.log(m);
};

const checks = {
  // Hindi adds one matra or sign at a time.
  hi() {
    const add = ['ा', '', '', 'ि', 'ी', 'ु', 'ू', 'ृ', 'े', 'ै', 'ो', 'ौ', 'ंँ', '्ड़ढ़\u093c', 'ः-'];
    const ok = new Set(
      'अआइईउऊऋएऐओऔ।“”!,? ' + Array.from({ length: 37 }, (_, i) => String.fromCharCode(0x915 + i)).join(''),
    );
    for (const { file, story } of storiesIn('hi')) {
      for (const c of add[story.day - 1]) ok.add(c);
      for (const t of textsOf(story))
        for (const c of t) if (!ok.has(c)) problem(`${file}: "${c}" is not taught yet, in: ${t}`);
    }
  },
  // The first three Kannada stories use only the letters and ಾ. After them, the only joined letters are doubled ones, such as ಕ್ಕ.
  kn() {
    const all = storiesIn('kn');
    for (const { file, story, draft } of all) {
      // A story that is about to be replaced by a draft for the same day keeps the older, wider rule.
      const replaced = !draft && all.some((other) => other.draft && other.story.day === story.day);
      const first = story.day <= 3 && !replaced;
      for (const t of textsOf(story)) {
        if (first)
          for (const c of t)
            if (/[\u0c81-\u0c83\u0cbc\u0cbf-\u0ce3]/.test(c)) problem(`${file}: "${c}" is not taught yet, in: ${t}`);
        for (const c of t)
          if (!/[\u0c82\u0c83\u0c85-\u0cb9\u0cbe-\u0ccd.“”!,? ]/.test(c))
            problem(`${file}: "${c}" does not belong in: ${t}`);
        for (const [pair, a, b] of t.matchAll(/(.)\u0ccd(.?)/g))
          if (a !== b) problem(`${file}: "${pair}" is not a doubled letter, in: ${t}`);
      }
    }
  },
};
for (const language of languages)
  if (checks[language]) checks[language]();
  else problem(`tools/check-letters.mjs has no rule for "${language}"`);
console.log(bad ? `${bad} problems` : 'All stories use only the signs taught so far.');
process.exit(bad ? 1 : 0);
