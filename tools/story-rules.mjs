// The rules every story is checked against, in any Indian language. check-stories.mjs runs them on the files.
// A language's stage plan (stories/<language>/stages.json) says which signs each story brings in.

/** Where each script begins in Unicode. They all keep the same sign at the same distance from the start. */
export const SCRIPTS = {
  Devanagari: 0x900,
  Bengali: 0x980,
  Gurmukhi: 0xa00,
  Gujarati: 0xa80,
  Odia: 0xb00,
  Tamil: 0xb80,
  Telugu: 0xc00,
  Kannada: 0xc80,
  Malayalam: 0xd00,
};
/** The signs in everyday use: nasal signs and visarga, nukta, vowel signs and virama. */
const EVERYDAY_SIGNS = [
  1, 2, 3, 0x3c, 0x3e, 0x3f, 0x40, 0x41, 0x42, 0x43, 0x45, 0x46, 0x47, 0x48, 0x49, 0x4a, 0x4b, 0x4c, 0x4d,
];
const PUNCTUATION = ' .।,!?“”‘’';
export const STORIES_IN_A_STAGE = 3;
const SCENES = 6;
const JOBS = ['brings in the first new sign', 'adds the second', 'mixes them'];

export const stageOf = (day) => Math.ceil(day / STORIES_IN_A_STAGE);

/** A text as units to check: one letter or sign each. A letter with a nukta, such as ड़, is one unit, however it is stored. */
export const unitsOf = (text) => text.normalize('NFC').match(/.[\u093c\u09bc\u0a3c\u0abc\u0b3c\u0cbc]|./gsu) ?? [];
/** A letter with a nukta may be taught as it is, or the nukta may be taught for every letter. */
const isTaught = (unit, taught) =>
  taught.has(unit) || ([...unit].length === 2 && [...unit].every((part) => taught.has(part)));

/** What a story may use. `fresh` is what it brings in, and `earlier` is every sign taught before it. */
export const lessonFor = (plan, day) => {
  const stage = plan.stages[stageOf(day) - 1];
  const before = plan.stages.slice(0, stageOf(day) - 1);
  const slot = (day - 1) % STORIES_IN_A_STAGE;
  const list = (stories) => stories.flatMap((s) => s).flatMap(unitsOf);
  const fresh = list([stage.adds[slot]]);
  const earlier = [...before.flatMap((s) => list(s.adds)), ...list(stage.adds.slice(0, slot))];
  return {
    fresh,
    earlier,
    stageSigns: list(stage.adds),
    inStage: list(stage.adds.slice(0, slot + 1)),
    job: stage.adds[1].length || stage.adds[2].length ? JOBS[slot] : 'practises the new sign',
    taught: new Set([...unitsOf(plan.letters), ...PUNCTUATION, ...earlier, ...fresh]),
    joined: stage.joined ?? 'any',
  };
};

const show = (units) => units.map((u) => `${/^\p{M}/u.test(u) ? '◌' : ''}${u}`).join(' ');

/** What is wrong with a stage plan. */
export const problemsInPlan = (plan) => {
  const start = SCRIPTS[plan.script];
  if (!start) return [`"${plan.script}" is not one of: ${Object.keys(SCRIPTS).join(', ')}`];
  const out = [];
  const seen = new Map();
  plan.stages.forEach((stage, i) => {
    if (stage.stage !== i + 1) out.push(`stage ${i + 1} is numbered ${stage.stage}`);
    if (stage.adds?.length !== STORIES_IN_A_STAGE)
      return out.push(`stage ${i + 1} needs ${STORIES_IN_A_STAGE} lists in "adds", one for each story`);
    if (!stage.adds[0].length) out.push(`stage ${i + 1}: its first story brings in nothing new`);
    for (const unit of stage.adds.flat().flatMap(unitsOf)) {
      if (seen.has(unit)) out.push(`${show([unit])} is taught in stage ${seen.get(unit)} and again in stage ${i + 1}`);
      seen.set(unit, i + 1);
    }
  });
  if (out.length) return out;
  const known = new Set([
    ...unitsOf(plan.letters),
    ...seen.keys(),
    ...Object.keys(plan.leftOut ?? {}).flatMap(unitsOf),
  ]);
  const exists = (c) => /\p{Assigned}/u.test(c);
  const missing = (offsets) =>
    offsets.map((o) => String.fromCodePoint(start + o)).filter((c) => exists(c) && !known.has(c));
  // Gurmukhi has two more: tippi and addak.
  const signs = missing(plan.script === 'Gurmukhi' ? [...EVERYDAY_SIGNS, 0x70, 0x71] : EVERYDAY_SIGNS);
  const letters = missing(Array.from({ length: 0x35 }, (_, i) => 5 + i)).filter((c) => /\p{Lo}/u.test(c));
  if (signs.length) out.push(`no stage teaches ${show(signs)}. Add them to a stage, or to "leftOut" with the reason`);
  if (letters.length)
    out.push(`"letters" leaves out ${letters.join(' ')}. Add them there, or to "leftOut" with the reason`);
  const foreign = [...unitsOf(plan.letters), ...seen.keys()].filter((u) =>
    [...u].some((c) => /[\p{L}\p{M}]/u.test(c) && (c.codePointAt(0) < start || c.codePointAt(0) >= start + 0x80)),
  );
  if (foreign.length) out.push(`${show(foreign)} does not belong to ${plan.script}`);
  return out;
};

const sentencesOf = (story) => story.scenes.flatMap((scene) => scene.sentences);
const wordsOf = (story) => sentencesOf(story).flatMap(({ text }) => text.split(' ').map(bare).filter(Boolean));
/** A word without its punctuation. */
export const bare = (word) => word.replace(/[^\p{L}\p{M}-]/gu, '');

/** About how many words a story should have. Stories grow slowly from the first to the last. */
export const usualLength = (day, total) => {
  const middle = 32 + (75 * (day - 1)) / Math.max(1, total - 1);
  return [Math.round(middle * 0.7), Math.round(middle * 1.45)];
};
/** The most words she should read in one go. */
const longestSentence = (day, total) => Math.round(6 + (8 * day) / total);

/** `problems` must be fixed. `suggestions` are for the writer to weigh: the story comes first. */
export const checkStory = (plan, story, { draft = false } = {}) => {
  const problems = [];
  const suggestions = [];
  const total = plan.stages.length * STORIES_IN_A_STAGE;
  if (!Number.isInteger(story.day) || story.day < 1 || story.day > total)
    return { problems: [`there is no place ${story.day} among the ${total} stories in the plan`], suggestions };
  const lesson = lessonFor(plan, story.day);
  const sentences = sentencesOf(story);
  const texts = [story.title, ...(story.pictureWords ?? []).map((w) => w.word), ...sentences.map((s) => s.text)];

  for (const text of texts) {
    const strange = [...new Set(unitsOf(text).filter((u) => !isTaught(u, lesson.taught)))];
    if (strange.length) problems.push(`not taught yet: ${show(strange)}, in: ${text}`);
    if (lesson.joined === 'doubled')
      for (const [pair, a, b] of text
        .normalize('NFC')
        .matchAll(/(\p{L})[\u094d\u09cd\u0a4d\u0acd\u0b4d\u0bcd\u0c4d\u0ccd\u0d4d](\p{L}?)/gu))
        if (a !== b) problems.push(`"${pair}" is not a doubled letter, in: ${text}`);
  }
  if (story.scenes.length !== SCENES) problems.push(`it has ${story.scenes.length} scenes instead of ${SCENES}`);
  story.scenes.forEach((scene, i) => {
    if (!scene.sentences.length) problems.push(`scene ${i + 1} has nothing to read`);
    if (!scene.english?.trim() || !scene.roman?.trim())
      problems.push(`scene ${i + 1} has no English meaning or no roman letters`);
  });
  if (!story.parentQuestion?.trim()) problems.push('it has no question for the parent to ask');
  for (const s of sentences) if (/ {2}|^ | $/.test(s.text)) problems.push(`spaces in the wrong place, in: "${s.text}"`);

  const words = wordsOf(story);
  const count = (unit) => words.filter((w) => unitsOf(w).some((u) => u === unit || u.includes(unit))).length;
  for (const unit of lesson.fresh.filter((u) => /[\p{L}\p{M}]/u.test(u)))
    if (!count(unit)) problems.push(`${show([unit])} is new in this story, but no word uses it`);
  if (!draft) return { problems, suggestions: fadedSigns(lesson, count) };

  // The rest helps a writer, and is not repeated for stories that are already in the game.
  const least = Math.min(...lesson.inStage.filter((u) => /\p{M}/u.test(u)).map(count));
  if (least < 4)
    suggestions.push(
      `the signs of this stage are used in few words (${lesson.inStage.map((u) => `${show([u])} ${count(u)}`).join(', ')})`,
    );
  suggestions.push(...fadedSigns(lesson, count));
  const [low, high] = usualLength(story.day, total);
  if (words.length < low || words.length > high)
    suggestions.push(`${words.length} words; about ${low} to ${high} is usual here`);
  const limit = longestSentence(story.day, total);
  for (const { text } of sentences)
    if (text.split(' ').length > limit) suggestions.push(`more than ${limit} words to read in one go: ${text}`);
  const different = new Set(words).size;
  if (words.length > 15 && different / words.length > 0.85)
    suggestions.push(`${different} of its ${words.length} words appear only once; repeat more`);
  const absent = (story.pictureWords ?? []).map((w) => w.word).filter((w) => !words.some((x) => x.startsWith(stem(w))));
  if (absent.length) suggestions.push(`picture words that the story never uses: ${absent.join(', ')}`);
  return { problems, suggestions };
};

/** The part of a word that stays when it gets an ending: गाळ in गाळात, उम in उमाचा. */
const stem = (word) => word.replace(/\p{M}+$/u, '');

/** Earlier signs are worth bringing back where they fit. One or two words with each is enough. */
const fadedSigns = ({ earlier }, count) => {
  const faded = earlier.filter((u) => /\p{M}/u.test(u) && [...u].length === 1 && count(u) < 1);
  return faded.length ? [`earlier signs that could come back, if they fit: ${show(faded)}`] : [];
};
