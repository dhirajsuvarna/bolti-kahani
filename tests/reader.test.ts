import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { HeardPhrase } from '../src/listen/phrases';
import type { Recogniser } from '../src/listen/recogniser';
import { Reader } from '../src/reader';
import { makeWord } from '../src/story';

const setup = () => {
  const recogniser: Recogniser = { start() {}, stop() {}, voiceHeard() {}, onWords: () => {}, onError: () => {} };
  const events = { filled: vi.fn(), nudge: vi.fn(), sound: vi.fn(), problem: vi.fn(), finished: vi.fn() };
  const say = vi.fn(async () => {});
  const reader = new Reader(['एक', 'आम', 'था'].map((w) => makeWord(w)), { recogniser, say, events });
  let n = 0;
  const speak = (text: string, final = true) => recogniser.onWords({ id: `1.${n++}`, alternatives: [text], final } satisfies HeardPhrase);
  reader.start();
  return { reader, events, say, speak };
};

describe('reader', () => {
  beforeEach(() => { vi.useFakeTimers(); });
  afterEach(() => { vi.useRealTimers(); });

  it('fills what she reads and finishes', () => {
    const { reader, events, speak } = setup();
    speak('एक आम'); speak('था');
    expect(events.filled.mock.calls.flat()).toEqual([0, 1, 2]);
    expect(events.finished).toHaveBeenCalledOnce();
    expect(reader.results.map((r) => r.filledBy)).toEqual(['voice', 'voice', 'voice']);
    reader.stop();
  });
  it('nudges after the first miss, helps after the second, and always moves on', async () => {
    const { reader, events, say, speak } = setup();
    speak('कुर्सी');
    expect(events.nudge).toHaveBeenCalledTimes(1);
    expect(say).not.toHaveBeenCalled();
    speak('मेज़');
    expect(say).toHaveBeenCalledWith('एक');
    await vi.advanceTimersByTimeAsync(10_000);
    expect(reader.index).toBe(1);
    expect(reader.results[0]).toMatchObject({ helped: true, filledBy: 'help', heard: ['कुर्सी', 'मेज़'] });
    reader.stop();
  });
  it('lets a parent fill a word, also during help', async () => {
    const { reader, speak } = setup();
    reader.fillByHand();
    expect(reader.index).toBe(1);
    void reader.help();
    await vi.advanceTimersByTimeAsync(500);
    reader.fillByHand();
    await vi.advanceTimersByTimeAsync(200);
    expect(reader.index).toBe(2);
    speak('था');
    expect(reader.index).toBe(3);
    reader.stop();
  });
  it('nudges gently after about 8 quiet seconds', async () => {
    const { reader, events } = setup();
    await vi.advanceTimersByTimeAsync(7000);
    expect(events.nudge).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1600);
    expect(events.nudge).toHaveBeenCalledOnce();
    reader.stop();
  });
});
