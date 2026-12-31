// Checks that each day's story uses only the signs taught up to that day. Run from the project root: node tools/check-letters.mjs
import { readFileSync, readdirSync } from 'node:fs';
const read = (f) => JSON.parse(readFileSync(f, 'utf8'));
const textsOf = (s) => [s.title, ...(s.pictureWords ?? []).map((w) => w.word), ...s.scenes.flatMap((c) => c.sentences.map((x) => x.text))];
let bad = 0;
const problem = (m) => { bad++; console.log(m); };

// Hindi adds one matra or sign at a time.
const add = ['ा', '', '', 'ि', 'ी', 'ु', 'ू', 'ृ', 'े', 'ै', 'ो', 'ौ', 'ंँ', '्ड़ढ़\u093c', 'ः-'];
const ok = new Set('अआइईउऊऋएऐओऔ।“”!,? ' + Array.from({ length: 37 }, (_, i) => String.fromCharCode(0x915 + i)).join(''));
for (const e of read('stories/index.json')) {
  for (const c of add[e.day - 1]) ok.add(c);
  for (const t of textsOf(read(e.file))) for (const c of t) if (!ok.has(c)) problem(`Hindi day ${e.day}: "${c}" is not taught yet, in: ${t}`);
}

// Kannada readers know the letters and vowel signs. For now, the only joined letters are doubled ones, such as ಕ್ಕ.
const drafts = readdirSync('stories/kn/drafts').map((f) => `stories/kn/drafts/${f}`);
for (const file of [...read('stories/kn/index.json').map((e) => e.file), ...drafts]) for (const t of textsOf(read(file))) {
  for (const c of t) if (!/[\u0c82\u0c83\u0c85-\u0cb9\u0cbe-\u0ccd.“”!,? ]/.test(c)) problem(`${file}: "${c}" does not belong in: ${t}`);
  for (const [pair, a, b] of t.matchAll(/(.)\u0ccd(.?)/g)) if (a !== b) problem(`${file}: "${pair}" is not a doubled letter, in: ${t}`);
}
console.log(bad ? `${bad} problems` : 'All stories use only the signs taught so far.');
process.exit(bad ? 1 : 0);
