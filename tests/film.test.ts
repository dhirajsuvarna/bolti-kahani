import { expect, it } from 'vitest';
import { filmAsWav, makeFilm } from '../src/film/make-film';
import { FRAME, type Recording } from '../src/listen/recorder';
import { makeWord } from '../src/story';

const rate = 20480; // ten frames a second
const words = ['एक', 'आम'].map((w) => makeWord(w));
const record = (seconds: number, voice: [number, number][]): Recording => {
  const r: Recording = { rate, chunks: [], loudness: [], muted: [], marks: [] };
  for (let i = 0; i < seconds * 10; i++) {
    const on = voice.some(([a, b]) => i / 10 >= a && i / 10 < b);
    r.chunks.push(new Int16Array(FRAME).fill(on ? 6000 : 20));
    r.loudness.push(on ? 0.2 : 0.0006);
  }
  return r;
};

it('keeps the phrases that filled words and drops pauses and missed tries', () => {
  const r = record(30, [[2, 3], [10, 11], [25, 26]]);
  r.marks.push({ time: 3.4, type: 'filled', by: 'voice', word: 0 }, { time: 11.3, type: 'missed', word: 1 }, { time: 26.4, type: 'filled', by: 'voice', word: 1 });
  const film = makeFilm(r, words)!;
  expect(film.cues.map((c) => c.word)).toEqual([0, 1]);
  expect(film.length).toBeLessThan(5);
  const loud = film.samples.filter((x) => Math.abs(x) > 0.3).length / rate;
  expect(loud).toBeGreaterThan(1.8);
  expect(loud).toBeLessThan(2.4);
  expect(filmAsWav(film).size).toBe(44 + film.samples.length * 2);
});
it("leaves out the game's own voice, but still fills the word", () => {
  const r = record(12, [[1, 2], [5, 6]]);
  r.muted.push([4.8, 6.2]);
  r.marks.push({ time: 2.3, type: 'filled', by: 'voice', word: 0 }, { time: 11, type: 'filled', by: 'help', word: 1 });
  const film = makeFilm(r, words)!;
  expect(film.cues.map((c) => c.word)).toEqual([0, 1]);
  expect(film.samples.filter((x) => Math.abs(x) > 0.3).length / rate).toBeLessThan(1.2);
});
it('makes no film when nothing was heard', () => expect(makeFilm(record(5, []), words)).toBeNull());
