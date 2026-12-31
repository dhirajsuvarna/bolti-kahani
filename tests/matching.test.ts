import { describe, expect, it } from 'vitest';
import { align, tokensOf } from '../src/listen/matching';
import { PhraseTracker } from '../src/listen/phrases';
import { days, makeWord, storyOf, wordsOf } from '../src/story';

const day1 = wordsOf(storyOf(1));
const read = (text: string, from = 0, words = day1) => align(tokensOf(text), words, from);
const list = (...w: string[]) => w.map((x) => makeWord(x));

describe('matching', () => {
  it('fills exact words, several in one phrase', () => expect(read('एक आम था आम पका').next).toBe(5));
  it('accepts other spellings of the same sound', () => expect(read('1 aam tha').next).toBe(3));
  it('accepts long and short vowels, and aspirated and plain consonants', () => {
    expect(read('गदा', 0, list('गधा')).next).toBe(1);
    expect(read('पानि', 0, list('पानी')).next).toBe(1);
    expect(read('बाग', 0, list('बाघ')).next).toBe(1);
  });
  it('accepts words joined together or split', () => {
    expect(read('आमपका', 3).next).toBe(5);
    expect(read('छमछमछम', 0, list('छम', 'छम', 'छम')).next).toBe(3);
    expect(read('बा दल', 0, list('बादल')).next).toBe(1);
  });
  it('counts a sung आआआआ as four words', () => {
    expect(read('आआआआ', 0, list('आ', 'आ', 'आ', 'आ')).next).toBe(4);
    expect(read('आ आ', 0, list('आ', 'आ', 'आ', 'आ')).next).toBe(2);
  });
  it('ignores a repeat of the word before', () => expect(read('आम आम', 1)).toEqual({ next: 2, rest: [] }));
  it('lets one misheard word pass in fluent reading, but not two', () => {
    expect(read('एक कुर्सी था').next).toBe(3);
    expect(read('एक कुर्सी मेज़ पका').next).toBe(1);
  });
  it('does not move for stray talk', () => {
    const r = read('चलो बेटा');
    expect(r.next).toBe(0);
    expect(r.rest).toHaveLength(2);
  });
});

describe('Kannada', () => {
  it('accepts long and short vowels, doubled letters and similar consonants', () => {
    expect(read('ಬೆಕು', 0, list('ಬೆಕ್ಕು')).next).toBe(1);
    expect(read('ಕೊತಿ', 0, list('ಕೋತಿ')).next).toBe(1);
    expect(read('ಮನೆಯ ಇಂದೆ', 0, list('ಮನೆಯ', 'ಹಿಂದೆ')).next).toBe(2);
    expect(read('ನಕಲು', 0, list('ನಕ್ಕಳು')).next).toBe(1);
  });
  it('does not move for a different word', () => expect(read('ಪುಸ್ತಕ', 0, list('ಬೆಕ್ಕು')).next).toBe(0));
});

describe('phrases that are still changing', () => {
  const phrase = (text: string, final = false, id = '1.0') => ({ id, alternatives: [text], final });
  it('moves on as words appear, and counts nothing twice', () => {
    const t = new PhraseTracker(day1);
    expect(t.hear(phrase('एक'), 0).next).toBe(1);
    expect(t.hear(phrase('एक आम'), 1).next).toBe(2);
    expect(t.hear(phrase('एक आम था', true), 2)).toMatchObject({ next: 3 });
    expect(t.hear(phrase('एक आम था', true), 3).next).toBe(3);
  });
  it('reports a miss only when the phrase is finished', () => {
    const t = new PhraseTracker(day1);
    expect(t.hear(phrase('कुर्सी'), 0).missed).toBeUndefined();
    expect(t.hear(phrase('कुर्सी', true), 0).missed).toBe('कुर्सी');
  });
  it('uses whichever alternative fits best', () => {
    const t = new PhraseTracker(day1);
    expect(t.hear({ id: '1.0', alternatives: ['कुर्सी', 'एक आम'], final: true }, 0).next).toBe(2);
  });
  it('ignores what is heard while the game is speaking', () => {
    const t = new PhraseTracker(day1);
    expect(t.hear(phrase('एक'), 0, 'ignore').next).toBe(0);
    expect(t.hear(phrase('एक एक'), 0).next).toBe(1);
  });
  it('does not count words from before a parent filled one', () => {
    const t = new PhraseTracker(day1);
    t.hear(phrase('एक'), 0);
    t.settle(2);
    expect(t.hear(phrase('एक था', true), 2).next).toBe(3);
  });
});

describe('a full read of every story', () => {
  it.each((['hi', 'kn'] as const).flatMap((code) => days(code).map((d) => [code, d.day, d.title] as const)))('%s day %i, %s', (code, day) => {
    const story = storyOf(day, code);
    const words = wordsOf(story);
    expect(words.map((w) => w.bare)).toEqual(story.scenes.flatMap((s) => s.sentences.flatMap((x) => x.words)));
    expect(words.every((w) => w.key.length > 0)).toBe(true);
    // One word at a time, and one sentence at a time, both reach the end.
    let index = 0;
    const slow = new PhraseTracker(words);
    words.forEach((w, i) => { index = slow.hear({ id: `a${i}`, alternatives: [w.bare], final: true }, index).next; expect(index).toBeGreaterThan(i); });
    expect(index).toBe(words.length);
    index = 0;
    const fluent = new PhraseTracker(words);
    story.scenes.flatMap((s) => s.sentences).forEach((x, i) => { index = fluent.hear({ id: `b${i}`, alternatives: [x.text], final: true }, index).next; });
    expect(index).toBe(words.length);
  });
});
