import { describe, expect, it } from 'vitest';
import { totalsOf } from '../src/compare/totals';
import { wordsHeard } from '../src/reading/score';
import { practiceRound } from '../src/stories/words';

const words = practiceRound('hi', ['बंदर', 'पेड़', 'पर', 'कूदा']);
const marks = (...phrases: string[][]) =>
  wordsHeard(phrases, words)
    .map((x) => (x ? '1' : '0'))
    .join('');

describe('words heard', () => {
  it('marks each word by itself, so that one missed word does not hide the rest', () => {
    expect(marks(['बंदर कुर्सी पर कूदा'])).toBe('1011');
    expect(marks(['कुर्सी मेज़ पर'])).toBe('0010');
    expect(marks([''])).toBe('0000');
  });
  it('wants the words in order', () => {
    expect(marks(['कूदा पेड़ बंदर'])).not.toBe('1101');
  });
  it('uses the best spelling of each phrase', () => {
    expect(marks(['कुर्सी', 'बंदर पेड़'], ['मेज़', 'पर कूदा'])).toBe('1111');
  });
  it('accepts words joined or split, as the game does', () => {
    expect(marks(['बंदर पेड़पर कू दा'])).toBe('1111');
  });
});

it('adds up words read well and misread separately, and takes the middle wait', () => {
  const trial = (heard: boolean[], misread: boolean[], wait: number | null) => ({
    heard: { text: '', words: heard, wait },
    misread,
  });
  expect(
    totalsOf([
      trial([true, true, false], [false, true, false], 0.4),
      trial([true, false], [false, true], 3),
      trial([true], [false], 0.6),
      trial([false], [false], null),
    ]),
  ).toEqual({ right: 5, rightAccepted: 3, misread: 2, misreadAccepted: 1, wait: 0.6 });
});
