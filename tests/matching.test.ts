import { describe, expect, it } from 'vitest';
import { align, soundKey, tokensOf } from '../src/reading/matching';

const targets = (...words: string[]) => words.map((w) => ({ key: soundKey(w), also: [] as string[] }));
const heard = (text: string, words: string[], from = 0) => align(tokensOf(text), targets(...words), from);

describe('sounds that count as the same', () => {
  // Compared as keys, because the matcher also forgives one wrong letter and that would hide a broken rule.
  it.each([
    ['long and short vowels', 'पानी', 'पानि'],
    ['long and short vowels', 'जूता', 'जुता'],
    ['े and ै', 'मैना', 'मेना'],
    ['ो and ौ', 'नौका', 'नोका'],
    ['aspirated and plain', 'भाग', 'बाग'],
    ['dental and retroflex', 'टप', 'तप'],
    ['dental and retroflex', 'ठाठ', 'ताट'],
    ['श ष स', 'शेष', 'सेस'],
    ['ब and व', 'वन', 'बन'],
    ['nasal marks', 'चाँद', 'चाद'],
    ['a vowel letter and its sign', 'आई', 'ाी'],
    ['doubled letters', 'बिल्ली', 'बिली'],
    ['Kannada long and short vowels', 'ಕೋತಿ', 'ಕೊತಿ'],
    ['Kannada long and short vowels', 'ಮೇಲೆ', 'ಮೆಲೆ'],
    ['Kannada ಳ and ಲ', 'ಮಳೆ', 'ಮಲೆ'],
    ['Kannada aspirated and plain', 'ಭಾಗ', 'ಬಾಗ'],
    ['Kannada doubled letters', 'ಬೆಕ್ಕು', 'ಬೆಕು'],
  ])('%s: %s and %s', (_, a, b) => expect(soundKey(a)).toBe(soundKey(b)));

  it.each([
    ['गाय', 'गधा'],
    ['आम', 'घर'],
    ['ಮರ', 'ಮನೆ'],
  ])('%s and %s stay different', (a, b) => expect(soundKey(a)).not.toBe(soundKey(b)));
});

describe('one word', () => {
  it('forgives one wrong letter in a longer word', () => expect(heard('बादर', ['बादल']).next).toBe(1));
  it('does not forgive two', () => expect(heard('बाजार', ['बादल']).next).toBe(0));
  it('is strict with very short words, where one letter changes everything', () => {
    expect(heard('आग', ['आम']).next).toBe(0);
    expect(heard('कल', ['घर']).next).toBe(0);
  });
  it('accepts a listed spelling', () => expect(align(['1'], [{ key: soundKey('एक'), also: ['1'] }], 0).next).toBe(1));
});

describe('a phrase', () => {
  const start = ['एक', 'आम', 'था', 'आम', 'पका', 'था'];
  it('fills several words in order', () => expect(heard('एक आम था आम पका', start).next).toBe(5));
  it('accepts words joined together, or one word split', () => {
    expect(heard('आमपका', start, 3).next).toBe(5);
    expect(heard('छमछमछम', ['छम', 'छम', 'छम']).next).toBe(3);
    expect(heard('बा दल', ['बादल']).next).toBe(1);
  });
  it('fills one word for each repeat', () => {
    expect(heard('आ आ', ['आ', 'आ', 'आ', 'आ']).next).toBe(2);
    expect(heard('आआआआ', ['आ', 'आ', 'आ', 'आ']).next).toBe(4);
    expect(heard('ಆಆ', ['ಆ', 'ಆ', 'ಆ']).next).toBe(2);
  });
  it('does not hold it against her when she repeats the word before', () =>
    expect(heard('एक', start, 1)).toMatchObject({ next: 1, rest: [] }));
  it('lets one misheard word pass when the next one matches', () => expect(heard('एक कुर्सी था', start).next).toBe(3));
  it('does not skip two misheard words', () => expect(heard('एक कुर्सी मेज़ पका', start).next).toBe(1));
  it('says what filled each word, and why', () => {
    const why = (text: string, words: string[]) => heard(text, words).matches.map((m) => [m.from, m.to, m.why]);
    expect(why('एक हम', ['एक'])).toEqual([[0, 1, 'same sound']]);
    expect(why('बादर', ['बादल'])).toEqual([[0, 1, 'one sound different']]);
    expect(why('छमछम', ['छम'])).toEqual([[0, 1, 'said twice']]);
    expect(why('बा दल', ['बादल'])).toEqual([[0, 2, 'written as two words']]);
    expect(why('आमपका', ['आम', 'पका'])).toEqual([
      [0, 1, 'several words written as one'],
      [0, 1, 'several words written as one'],
    ]);
    expect(why('कुर्सी था', ['आम', 'था'])).toEqual([
      [0, 1, 'let pass, because the next word matched'],
      [1, 2, 'same sound'],
    ]);
    expect(align(['1'], [{ key: soundKey('एक'), also: ['1'] }], 0).matches[0].why).toBe('accepted spelling');
  });
  it('stays put for stray talk, and reports it', () =>
    expect(heard('चलो बेटा', start)).toMatchObject({ next: 0, rest: tokensOf('चलो बेटा') }));
});
