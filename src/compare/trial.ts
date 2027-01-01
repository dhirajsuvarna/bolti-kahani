// Plays one recording to one speech service, as if she were reading at that moment, and notes what it hears.
import { wordsHeard } from '../reading/score';
import type { Target } from '../reading/matching';
import type { Problem, Recogniser } from '../speech/recogniser';
import { FRAME, type Recording } from '../speech/recorder';
import { loudnessOf, VoiceDetector } from '../speech/voice';
import { wait } from '../wait';

export interface Sound {
  samples: Float32Array<ArrayBuffer>;
  rate: number;
}
export interface Heard {
  text: string;
  words: boolean[];
  /** Seconds from the end of her voice until the last word it recognised. Null if there was none. */
  wait: number | null;
  problem?: Problem;
}

/** Quiet before the recording, in seconds, so that no service misses the beginning. */
const LEAD = 1;
/** Every service gets at least this long after the recording, and at most the second. */
const AFTER = 1.5;
const LONGEST_AFTER = 6;

export const soundOf = ({ chunks, rate }: Recording): Sound => {
  const samples = new Float32Array(chunks.length * FRAME);
  chunks.forEach((chunk, i) => chunk.forEach((x, k) => (samples[i * FRAME + k] = x / 32768)));
  return { samples, rate };
};

/** When her voice ends, in seconds. */
export const voiceEnd = ({ samples, rate }: Sound): number => {
  const detector = new VoiceDetector();
  let end = 0;
  for (let i = 0; i + FRAME <= samples.length; i += FRAME)
    if (detector.hears(loudnessOf(samples.subarray(i, i + FRAME)))) end = i + FRAME;
  return end / rate;
};

export const play = async (
  { samples, rate }: Sound,
  context: AudioContext,
  to: AudioNode,
  delay = 0,
): Promise<void> => {
  const buffer = context.createBuffer(1, samples.length, rate);
  buffer.copyToChannel(samples, 0);
  const source = new AudioBufferSourceNode(context, { buffer });
  source.connect(to);
  const ended = new Promise((done) => source.addEventListener('ended', done, { once: true }));
  source.start(context.currentTime + delay);
  await ended;
};

export const listenTo = async (sound: Sound, recogniser: Recogniser, words: Target[]): Promise<Heard> => {
  const context = new AudioContext();
  await context.resume();
  const line = context.createMediaStreamDestination();
  const phrases = new Map<string, { alternatives: string[]; final: boolean }>();
  const state: { found: number; at: number; problem?: Problem } = { found: 0, at: 0 };
  const heard = () =>
    wordsHeard(
      [...phrases.values()].map((p) => p.alternatives),
      words,
    );
  recogniser.onWords = ({ id, alternatives, final }) => {
    phrases.set(id, { alternatives, final });
    const found = heard().filter(Boolean).length;
    if (found > state.found) state.at = context.currentTime;
    state.found = found;
  };
  recogniser.onError = (problem) => {
    state.problem = problem;
  };
  const start = context.currentTime;
  recogniser.start(line.stream.getAudioTracks()[0]);
  try {
    await play(sound, context, line, LEAD);
    const ended = context.currentTime;
    const done = () => {
      const after = context.currentTime - ended;
      const settled = phrases.size > 0 && [...phrases.values()].every((p) => p.final);
      return state.problem || after > LONGEST_AFTER || (after > AFTER && settled);
    };
    while (!done()) await wait(100);
  } finally {
    recogniser.stop();
    void context.close();
  }
  return {
    text: [...phrases.values()].map((p) => p.alternatives[0]).join(' '),
    words: heard(),
    wait: state.found ? Math.max(0, state.at - start - LEAD - voiceEnd(sound)) : null,
    problem: state.problem,
  };
};
