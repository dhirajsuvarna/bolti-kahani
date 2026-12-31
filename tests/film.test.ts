import { describe, expect, it } from 'vitest';
import { filmAsWav, makeFilm } from '../src/film/make-film';
import { FRAME, type Mark, type Recording } from '../src/speech/recorder';
import { practiceRound } from '../src/stories/words';

const RATE = 20480; // ten frames a second
const words = practiceRound('hi', ['एक', 'आम']).map((w) => ({ ...w, finishes: -1 }));

interface Spoken {
  from: number;
  to: number;
  loud: number;
}
/** Each stretch has its own loudness, so that the test can tell which ones are in the film. */
const record = (seconds: number, spoken: Spoken[], marks: Mark[]): Recording => {
  const levels = Array.from(
    { length: seconds * 10 },
    (_, i) => spoken.find((s) => i / 10 >= s.from && i / 10 < s.to)?.loud ?? 0.0006,
  );
  return {
    rate: RATE,
    chunks: levels.map((l) => new Int16Array(FRAME).fill(l * 32767)),
    loudness: levels,
    muted: [],
    marks,
  };
};
const filled = (word: number, time: number, by: Mark['by'] = 'voice'): Mark => ({ type: 'filled', word, time, by });
/** Seconds of the film that are clearly a voice. */
const voiceIn = (samples: Float32Array) => samples.filter((x) => Math.abs(x) > 0.3).length / RATE;

describe('her film', () => {
  it('keeps both phrases that filled words and drops the long pause between them', () => {
    const film = makeFilm(
      record(
        30,
        [
          { from: 2, to: 3, loud: 0.2 },
          { from: 25, to: 26, loud: 0.2 },
        ],
        [filled(0, 3.4), filled(1, 26.4)],
      ),
      words,
    )!;
    expect(voiceIn(film.samples)).toBeCloseTo(2, 0);
    expect(film.length).toBeLessThan(5);
  });

  it('leaves out a missed try', () => {
    const spoken = [
      { from: 2, to: 3, loud: 0.2 },
      { from: 10, to: 11, loud: 0.2 },
      { from: 11.8, to: 12, loud: 0.2 },
    ];
    const marks: Mark[] = [filled(0, 3.4), { type: 'missed', word: 1, time: 11.2 }, filled(1, 12.1, 'key')];
    const without = makeFilm(record(20, spoken, marks), words)!;
    const kept = makeFilm(
      record(
        20,
        spoken,
        marks.filter((m) => m.type !== 'missed'),
      ),
      words,
    )!;
    expect(voiceIn(kept.samples) - voiceIn(without.samples)).toBeCloseTo(1, 0);
  });

  it("leaves out the game's own voice, but still fills the word", () => {
    const recording = record(
      12,
      [
        { from: 1, to: 2, loud: 0.2 },
        { from: 5, to: 6, loud: 0.2 },
      ],
      [filled(0, 2.3), filled(1, 7, 'help')],
    );
    recording.muted.push([4.8, 6.2]);
    const film = makeFilm(recording, words)!;
    expect(voiceIn(film.samples)).toBeCloseTo(1, 0);
    expect(film.cues.map((c) => c.word)).toEqual([0, 1]);
  });

  it('fills each word while she says it', () => {
    const film = makeFilm(
      record(
        30,
        [
          { from: 2, to: 3, loud: 0.2 },
          { from: 25, to: 26, loud: 0.2 },
        ],
        [filled(0, 2.9), filled(1, 25.9)],
      ),
      words,
    )!;
    for (const { time } of film.cues) {
      const around = film.samples.slice((time - 0.1) * RATE, (time + 0.1) * RATE);
      expect(voiceIn(around)).toBeGreaterThan(0.15);
    }
  });

  it('leaves time for the animation at the end of a scene', () => {
    const recording = () => record(8, [{ from: 1, to: 2, loud: 0.2 }], [filled(0, 2.4)]);
    const plain = makeFilm(recording(), words)!;
    const endsScene = makeFilm(
      recording(),
      words.map((w) => ({ ...w, finishes: 0, endsScene: true })),
    )!;
    expect(endsScene.length - plain.length).toBeGreaterThan(1.5);
  });

  it('makes no film when she said nothing', () => expect(makeFilm(record(5, [], []), words)).toBeNull());

  it('saves a sound file that starts with the right header', async () => {
    const film = makeFilm(record(8, [{ from: 1, to: 2, loud: 0.2 }], [filled(0, 2.4)]), words)!;
    const file = new DataView(await filmAsWav(film).arrayBuffer());
    const text = (at: number) => String.fromCharCode(...[0, 1, 2, 3].map((i) => file.getUint8(at + i)));
    expect([text(0), text(8), text(36)]).toEqual(['RIFF', 'WAVE', 'data']);
    expect(file.getUint32(24, true)).toBe(RATE);
    expect(file.getUint32(40, true)).toBe(film.samples.length * 2);
  });
});
