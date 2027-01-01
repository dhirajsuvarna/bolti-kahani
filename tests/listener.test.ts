import { expect, it, vi } from 'vitest';
import type { HeardPhrase } from '../src/reading/phrases';
import { Listener, RATE } from '../src/speech/tinyasr/listener';
import { Resampler } from '../src/speech/tinyasr/resample';
import type { HeardWord } from '../src/speech/tinyasr/messages';

/** Her words, each half a second long. The recogniser writes those that are in the sound it is given. */
const setup = () => {
  const phrases: HeardPhrase[] = [];
  const given: number[] = [];
  const recognise = vi.fn(async (theirs: Float32Array): Promise<HeardWord[]> => {
    // Takes the sound away, as sending it to a worker does.
    const sound = structuredClone(theirs, { transfer: [theirs.buffer as ArrayBuffer] });
    given.push(sound.length / RATE);
    const words: HeardWord[] = [];
    // A word is a run of one loudness, which is its number.
    for (let i = 0; i < sound.length;) {
      const level = sound[i];
      let end = i;
      while (end < sound.length && sound[end] === level) end++;
      if (level) words.push({ text: `w${Math.round(level * 100)}`, start: i / RATE, end: end / RATE });
      i = end;
    }
    return words;
  });
  const listener = new Listener(recognise);
  listener.onPhrase = (p) => phrases.push(p);
  const sound = async (level: number, seconds: number) => {
    for (let t = 0; t < Math.round(seconds * 20); t++) {
      listener.add(new Float32Array(RATE / 20).fill(level / 100));
      await new Promise((r) => setImmediate(r));
    }
  };
  const finals = () => phrases.filter((p) => p.final).map((p) => p.alternatives[0]);
  return { listener, recognise, phrases, given, sound, finals };
};

it('tells words while she is still speaking, and finishes the phrase after a pause', async () => {
  const { sound, phrases, finals } = setup();
  await sound(0, 1);
  await sound(20, 0.5);
  await sound(30, 0.5);
  expect(phrases.at(-1)).toMatchObject({ alternatives: ['w20 w30'], final: false });
  await sound(0, 0.8);
  expect(finals()).toEqual([]);
  await sound(0, 0.5);
  expect(finals()).toEqual(['w20 w30']);
  await sound(40, 0.5);
  await sound(0, 1.5);
  expect(finals()).toEqual(['w20 w30', 'w40']);
  expect(new Set(phrases.map((p) => p.id)).size).toBe(2);
});

it('does no work while the room is quiet', async () => {
  const { sound, recognise } = setup();
  await sound(0, 5);
  expect(recognise).not.toHaveBeenCalled();
  await sound(20, 0.5);
  await sound(0, 3);
  const soFar = recognise.mock.calls.length;
  await sound(0, 5);
  expect(recognise).toHaveBeenCalledTimes(soFar);
});

it('splits a long reading between words, and loses and repeats none', async () => {
  const { sound, finals, given } = setup();
  const all = Array.from({ length: 30 }, (_, i) => 20 + i);
  for (const level of all) await sound(level, 0.5);
  await sound(0, 1.5);
  expect(finals().join(' ').split(' ')).toEqual(all.map((n) => `w${n}`));
  expect(Math.max(...given)).toBeLessThan(9);
});

it('says nothing more once it is stopped', async () => {
  const { sound, listener, phrases } = setup();
  await sound(20, 0.5);
  listener.stop();
  const before = phrases.length;
  await sound(20, 1);
  await sound(0, 2);
  expect(phrases).toHaveLength(before);
});

it('changes the rate of the sound without gaps between pieces', () => {
  const tone = Float32Array.from({ length: 44_100 }, (_, i) => Math.sin((2 * Math.PI * 200 * i) / 44_100));
  const resampler = new Resampler(44_100, RATE);
  const out: number[] = [];
  for (let i = 0; i < tone.length; i += 2048) out.push(...resampler.take(tone.subarray(i, i + 2048)));
  expect(Math.abs(out.length - RATE)).toBeLessThan(3);
  // Each new sample stands for the middle of the old ones it replaces.
  out.forEach((x, i) => expect(Math.abs(x - Math.sin((2 * Math.PI * 200 * (i + 0.5)) / RATE))).toBeLessThan(0.02));
});
