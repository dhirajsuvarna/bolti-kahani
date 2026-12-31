// Joins the stretches of the recording that filled words, without long pauses, missed tries or the game's own voice.
import { FRAME, type Recording } from '../speech/recorder';
import type { Word } from '../stories/words';

export interface Film {
  samples: Float32Array<ArrayBuffer>;
  rate: number;
  cues: { word: number; time: number }[];
  length: number;
}
interface Stretch {
  start: number;
  end: number;
  words: { word: number; offset: number }[];
  missed: boolean;
  silent: boolean;
}

export const makeFilm = (rec: Recording, words: Word[]): Film | null => {
  const step = FRAME / rec.rate;
  const loud = rec.loudness.slice();
  for (const [a, b] of rec.muted)
    for (let i = Math.floor(a / step); i <= Math.ceil((b + 0.15) / step) && i < loud.length; i++) loud[i] = 0;
  const sorted = loud.filter((x) => x).sort((a, b) => a - b);
  if (!sorted.length) return null;
  const share = (f: number) => sorted[Math.floor(f * (sorted.length - 1))];
  const threshold = Math.min(Math.max(0.005, share(0.2) * 3), Math.max(0.003, share(0.95) * 0.3));

  let stretches: Stretch[] = [];
  loud.forEach((x, i) => {
    if (x <= threshold) return;
    const last = stretches.at(-1);
    if (last && i * step - last.end < 0.7) last.end = (i + 1) * step;
    else stretches.push({ start: i * step, end: (i + 1) * step, words: [], missed: false, silent: false });
  });
  stretches = stretches.filter((s) => s.end - s.start > 0.12);

  // Words filled without her voice nearby still need their moment in the film.
  const alone: Stretch[] = [];
  for (const m of rec.marks) {
    const lag = m.by === 'voice' ? 0.5 : 0.12;
    const s = stretches.findLast((x) => x.start < m.time - lag);
    if (m.type === 'missed') {
      if (s) s.missed = true;
      continue;
    }
    if (s && m.time - s.end < 4)
      s.words.push({ word: m.word, offset: Math.max(0, Math.min(s.end - s.start, m.time - lag - s.start)) });
    else alone.push({ start: m.time, end: m.time, words: [{ word: m.word, offset: 0 }], missed: false, silent: true });
  }
  const filledAt = rec.marks.filter((m) => m.type === 'filled').map((m) => m.time);
  const keep = [
    ...stretches.filter((s) => s.words.length || (!s.missed && filledAt.some((t) => t > s.end && t < s.end + 1.2))),
    ...alone,
  ].sort((a, b) => a.start - b.start);
  if (!keep.some((s) => !s.silent)) return null;

  const all = new Float32Array(rec.chunks.length * FRAME);
  rec.chunks.forEach((c, i) => {
    for (let j = 0; j < FRAME; j++) all[i * FRAME + j] = c[j] / 32768;
  });
  const pieces: { at: number; sound: Float32Array }[] = [];
  const cues: Film['cues'] = [];
  let t = 0.6;
  for (const s of keep) {
    if (s.silent) {
      for (const w of s.words) cues.push({ word: w.word, time: t });
      t += 0.6;
    } else {
      const sound = all.slice(
        Math.max(0, Math.floor((s.start - 0.15) * rec.rate)),
        Math.min(all.length, Math.floor((s.end + 0.2) * rec.rate)),
      );
      const fade = Math.floor(0.02 * rec.rate);
      const peak = sound.reduce((m, x) => Math.max(m, Math.abs(x)), 0);
      const gain = Math.min(6, 0.8 / (peak || 1));
      for (let i = 0; i < sound.length; i++) sound[i] *= gain * Math.min(1, i / fade, (sound.length - i) / fade);
      pieces.push({ at: Math.floor(t * rec.rate), sound });
      for (const w of s.words) cues.push({ word: w.word, time: t + 0.15 + w.offset });
      t += sound.length / rec.rate;
    }
    // Leave time for the animation that the last word starts.
    const last = s.words.at(-1);
    const word = last && words[last.word];
    t += word?.endsScene ? 1.9 : word && word.finishes >= 0 ? 0.7 : 0.1;
  }
  const samples = new Float32Array(Math.ceil((t + 0.5) * rec.rate));
  for (const { at, sound } of pieces)
    for (let i = 0; i < sound.length && at + i < samples.length; i++) samples[at + i] += sound[i];
  cues.sort((a, b) => a.word - b.word);
  for (let i = 1; i < cues.length; i++) cues[i].time = Math.max(cues[i].time, cues[i - 1].time + 0.08);
  return { samples, rate: rec.rate, cues, length: t };
};

export const filmAsWav = ({ samples, rate }: Film): Blob => {
  const v = new DataView(new ArrayBuffer(44 + samples.length * 2));
  const text = (at: number, s: string) => [...s].forEach((c, i) => v.setUint8(at + i, c.charCodeAt(0)));
  text(0, 'RIFF');
  v.setUint32(4, 36 + samples.length * 2, true);
  text(8, 'WAVEfmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, rate, true);
  v.setUint32(28, rate * 2, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  text(36, 'data');
  v.setUint32(40, samples.length * 2, true);
  samples.forEach((x, i) => v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x)) * 32767, true));
  return new Blob([v.buffer], { type: 'audio/wav' });
};
