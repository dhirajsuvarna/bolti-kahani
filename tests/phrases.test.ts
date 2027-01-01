import { beforeEach, describe, expect, it } from 'vitest';
import { soundKey } from '../src/reading/matching';
import { PhraseTracker } from '../src/reading/phrases';

const words = ['एक', 'आम', 'था', 'आम', 'पका', 'था'].map((w) => ({ key: soundKey(w), also: [] }));
const phrase = (text: string, { final = false, id = '1.0', others = [] as string[] } = {}) => ({
  id,
  alternatives: [text, ...others],
  final,
});
const done = { final: true };

describe('phrases that the recogniser is still changing', () => {
  let t: PhraseTracker;
  beforeEach(() => {
    t = new PhraseTracker(words);
  });

  it('moves on as words appear, without counting any twice', () => {
    expect(t.hear(phrase('एक'), 0).next).toBe(1);
    expect(t.hear(phrase('एक आम'), 1).next).toBe(2);
    expect(t.hear(phrase('एक आम था', done), 2)).toEqual({
      next: 3,
      spoke: true,
      fillings: [{ heard: 'था', why: 'same sound' }],
    });
  });
  it('ignores more news about a phrase that was finished', () => {
    t.hear(phrase('एक', done), 0);
    expect(t.hear(phrase('एक आम था', done), 1)).toEqual({ next: 1, spoke: false, fillings: [] });
  });
  it('waits for the end of the phrase before calling it a miss', () => {
    expect(t.hear(phrase('कुर्सी'), 0).missed).toBeUndefined();
    expect(t.hear(phrase('कुर्सी', done), 0).missed).toBe('कुर्सी');
  });
  it('uses whichever alternative reads furthest', () => {
    expect(t.hear(phrase('कुर्सी', { ...done, others: ['एक', 'एक आम'] }), 0)).toMatchObject({
      next: 2,
      spoke: true,
      fillings: [{ heard: 'एक' }, { heard: 'आम' }],
    });
  });
  it('does not call it a miss when a parent has already filled the word it was about', () => {
    t.hear(phrase('कुर्सी'), 0);
    expect(t.hear(phrase('कुर्सी', done), 1).missed).toBeUndefined();
  });
  it('tells whether anything new was said since the last word was settled', () => {
    expect(t.hear(phrase('कुछ'), 0).spoke).toBe(true);
    t.settle(0);
    expect(t.hear(phrase('कुछ'), 0).spoke).toBe(false);
    expect(t.hear(phrase('कुछ और'), 0).spoke).toBe(true);
  });
  it('counts only what comes after the point where a word was filled by hand', () => {
    t.hear(phrase('एक आम'), 0);
    t.settle(3);
    expect(t.hear(phrase('एक आम आम', done), 3)).toMatchObject({ next: 4 });
  });
});
