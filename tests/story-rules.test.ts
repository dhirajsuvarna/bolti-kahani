import { describe, expect, it } from 'vitest';
import hindi from '../stories/hi/stages.json';
import kannada from '../stories/kn/stages.json';
import { checkStory, problemsInPlan, type StagePlan } from '../tools/story-rules.mjs';

/** A story with these sentences, one in each scene, and nothing else wrong with it. */
const story = (day: number, sentences: string[], more = {}) => ({
  day,
  title: 'आम',
  parentQuestion: 'Who?',
  scenes: sentences.map((text) => ({ sentences: [{ text }], roman: 'x', english: 'x' })),
  ...more,
});
const fine = ['आम था।', 'आम पका।', 'उमा आई।', 'हवा आई।', 'आम टपका।', 'उमा आम लाई।'];
const swap = (at: number, text: string) => fine.map((s, i) => (i === at ? text : s));
const problems = (day: number, sentences: string[], more = {}, plan: StagePlan = hindi) =>
  checkStory(plan, story(day, sentences, more)).problems;

describe('a story', () => {
  it('passes when it uses only what has been taught', () => expect(problems(1, fine)).toEqual([]));

  it.each([
    ['a sign of a later stage', 1, 'दिन था।', 'ि'],
    ['the second sign of its stage, in the first story', 4, 'नदी थी।', 'ी'],
    ['a letter with a dot, though its plain letter is known', 19, 'पेड़ था।', 'ड़'],
    ['a letter of another script', 1, 'ಆम था।', 'ಆ'],
    ['a Latin letter', 1, 'a आम था।', 'a'],
    ['an invisible character', 1, 'आ\u200dम था।', '\u200d'],
  ])('may not use %s', (_, day, text, sign) => {
    const found = problems(day, swap(0, text)).filter((p) => p.startsWith('not taught yet'));
    expect(found).toHaveLength(1);
    expect(found[0]).toContain(sign);
  });

  it('may use the same letter however it is stored', () => {
    const sentences = swap(0, 'बड़ा बच्चा ढूँढ़ता था।');
    expect(problems(22, sentences)).toEqual([]);
    expect(
      problems(
        22,
        sentences.map((s) => s.normalize('NFD')),
      ),
    ).toEqual([]);
  });

  it('must use the sign it brings in', () => {
    expect(problems(4, fine).join()).toContain('ि is new in this story, but no word uses it');
    expect(problems(4, swap(0, 'दिन था।'))).toEqual([]);
  });

  it('keeps to the rule in its title and picture words', () => {
    expect(problems(1, fine, { title: 'दिन' })).toHaveLength(1);
    expect(problems(1, fine, { pictureWords: [{ word: 'नदी' }] })).toHaveLength(1);
  });

  it('needs six scenes with something to read, a meaning and a question', () => {
    expect(problems(1, fine.slice(1)).join()).toContain('5 scenes');
    expect(problems(1, fine, { parentQuestion: '' }).join()).toContain('no question');
    const silent = story(1, fine);
    silent.scenes[2].english = '';
    expect(checkStory(hindi, silent).problems.join()).toContain('scene 3 has no English');
  });

  it('has only doubled letters where the plan says so', () => {
    const lines = ['ಅಕ್ಕ ಇದೆ.', 'ಉಮಾ ಬಂದಳು.', 'ಅವಳು ಓಡಿದಳು.', 'ಅವನು ಓಡಿದ.', 'ಅವರು ಬಂದರು.', 'ಮನೆ ಇದೆ.'];
    expect(problems(22, lines, { title: 'ಅಕ್ಕ' }, kannada as StagePlan)).toEqual([]);
    const joined = lines.with(5, 'ಪುಸ್ತಕ ಇದೆ.');
    expect(problems(22, joined, { title: 'ಅಕ್ಕ' }, kannada as StagePlan).join()).toContain('not a doubled letter');
  });

  it('gets advice, not a failure, when it is long or an earlier sign has faded', () => {
    const long = swap(0, Array(20).fill('दिन').join(' ') + '।');
    const found = checkStory(hindi, story(6, long), { draft: true });
    expect(found.problems).toEqual([]);
    expect(found.suggestions.join()).toContain('to read in one go');
    expect(checkStory(hindi, story(10, swap(0, 'मृग था।'))).suggestions.join()).toContain('could come back');
  });
});

describe('a stage plan', () => {
  const plan = (change: (p: StagePlan) => void): string => {
    const copy = structuredClone(hindi) as StagePlan;
    change(copy);
    return problemsInPlan(copy).join();
  };
  it('is complete for the languages we have', () => {
    expect(problemsInPlan(hindi)).toEqual([]);
    expect(problemsInPlan(kannada as StagePlan)).toEqual([]);
  });
  it('may not forget a sign, or teach one twice', () => {
    expect(plan((p) => p.stages.splice(3, 1, { stage: 4, adds: [['ऽ'], [], []] }))).toContain('no stage teaches ◌ृ');
    expect(plan((p) => p.stages[3].adds[1].push('ा'))).toContain('taught in stage 1 and again');
  });
  it('may not forget a letter, or borrow one from another script', () => {
    expect(plan((p) => (p.letters = p.letters.replace('घ', '')))).toContain('leaves out घ');
    expect(plan((p) => (p.letters += 'ಕ'))).toContain('ಕ does not belong');
  });
  it('needs a script we know', () => expect(plan((p) => (p.script = 'Arabic'))).toContain('is not one of'));
});
