import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Reader } from '../src/reading/reader';
import type { Recogniser } from '../src/speech/recogniser';
import { practiceRound } from '../src/stories/words';

const setup = ({ sayTakes = 0 } = {}) => {
  const recogniser: Recogniser = { start: vi.fn(), stop: vi.fn(), voiceHeard: vi.fn(), onWords() {}, onError() {} };
  const recorder = {
    begin: vi.fn(),
    now: () => Date.now() / 1000,
    mark: vi.fn(),
    mute: vi.fn(),
    track: undefined,
    onSound: (_loudness: number, _voice: boolean, _seconds: number) => {},
  };
  const events = { heard: vi.fn(), filled: vi.fn(), nudge: vi.fn(), sound: vi.fn(), problem: vi.fn() };
  const say = vi.fn(() => new Promise<void>((r) => setTimeout(r, sayTakes)));
  const reader = new Reader(practiceRound('hi', ['एक', 'आम', 'था']), { recogniser, recorder, say, events });
  const ended = vi.fn();
  void reader.read().then(ended);
  let n = 0;
  return {
    reader,
    recogniser,
    recorder,
    events,
    say,
    ended,
    speak: (text: string) => recogniser.onWords({ id: `1.${n++}`, alternatives: [text], final: true }),
    /** Sound from the microphone, in tenths of a second. */
    sound: async (voice: boolean, tenths: number) => {
      for (let i = 0; i < tenths; i++) {
        recorder.onSound(voice ? 0.2 : 0.001, voice, 0.1);
        await vi.advanceTimersByTimeAsync(100);
      }
    },
  };
};

describe('reader', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('fills each word once, then finishes', async () => {
    const { reader, events, ended, speak } = setup();
    speak('एक आम');
    await vi.advanceTimersByTimeAsync(0);
    expect(ended).not.toHaveBeenCalled();
    speak('था');
    await vi.advanceTimersByTimeAsync(0);
    expect(events.filled.mock.calls.flat()).toEqual([0, 1, 2]);
    expect(ended).toHaveBeenCalledExactlyOnceWith(true);
    expect(reader.results.map((r) => r.filledBy)).toEqual(['voice', 'voice', 'voice']);
  });

  it('nudges after the first miss and says the word after the second', () => {
    const { events, say, speak } = setup();
    speak('कुर्सी');
    expect(events.nudge).toHaveBeenCalledTimes(1);
    expect(say).not.toHaveBeenCalled();
    speak('मेज़');
    expect(say).toHaveBeenCalledExactlyOnceWith('एक');
  });

  it('reports everything that was heard, and what came of it', async () => {
    const { events, speak } = setup({ sayTakes: 1000 });
    speak('एक कुर्सी');
    speak('मेज़');
    speak('आम');
    expect(events.heard.mock.calls.map(([r]) => [r.phrase.alternatives[0], r.filled, r.missed, r.helping])).toEqual([
      ['एक कुर्सी', [{ word: 'एक', heard: 'एक', why: 'exact' }], { word: 'आम', tries: 1 }, false],
      ['मेज़', [], { word: 'आम', tries: 2 }, false],
      ['आम', [], undefined, true],
    ]);
  });

  it('moves on 6 seconds after helping, even if she says nothing', async () => {
    const { reader } = setup();
    void reader.help();
    await vi.advanceTimersByTimeAsync(6000);
    expect(reader.index).toBe(0);
    await vi.advanceTimersByTimeAsync(600);
    expect(reader.index).toBe(1);
    expect(reader.results[0]).toMatchObject({ helped: true, filledBy: 'help' });
  });

  it('moves on soon after she repeats the word, whatever was heard', async () => {
    const { reader, sound } = setup();
    void reader.help();
    await vi.advanceTimersByTimeAsync(400);
    await sound(true, 4);
    expect(reader.index).toBe(0);
    await sound(false, 8);
    expect(reader.index).toBe(1);
  });

  it("does not take the game's own voice for hers, and keeps it out of the film", async () => {
    const { reader, recogniser, recorder, events, speak, sound } = setup({ sayTakes: 2000 });
    void reader.help();
    speak('एक');
    await sound(true, 15);
    expect(reader.index).toBe(0);
    expect(recogniser.voiceHeard).not.toHaveBeenCalled();
    expect(events.sound).not.toHaveBeenCalledWith(0.2);
    await vi.advanceTimersByTimeAsync(1000);
    expect(recorder.mute).toHaveBeenCalledOnce();
    // She has not repeated the word yet, so the game is still waiting for her.
    await sound(false, 10);
    expect(reader.index).toBe(0);
  });

  it('lets a parent fill the word, and cut help short', async () => {
    const { reader } = setup();
    reader.fillByHand();
    expect(reader.index).toBe(1);
    void reader.help();
    await vi.advanceTimersByTimeAsync(500);
    reader.fillByHand();
    await vi.advanceTimersByTimeAsync(200);
    expect(reader.index).toBe(2);
    expect(reader.results.map((r) => r.filledBy)).toEqual(['key', 'help', '']);
  });

  it('nudges after 8 quiet seconds, but not while she is speaking', async () => {
    const { events, sound } = setup();
    await sound(true, 70);
    await sound(false, 75);
    expect(events.nudge).not.toHaveBeenCalled();
    await sound(false, 15);
    expect(events.nudge).toHaveBeenCalledOnce();
  });

  it('does nothing more once it is stopped', async () => {
    const { reader, recogniser, events, ended, speak } = setup();
    reader.stop();
    speak('एक');
    reader.fillByHand();
    await vi.advanceTimersByTimeAsync(20_000);
    expect(ended).toHaveBeenCalledExactlyOnceWith(false);
    expect(recogniser.stop).toHaveBeenCalled();
    expect(events.filled).not.toHaveBeenCalled();
    expect(events.nudge).not.toHaveBeenCalled();
  });
});
