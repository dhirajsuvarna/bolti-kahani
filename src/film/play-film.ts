import type { Film } from './make-film';

/** Plays the film's sound and calls `fill` for each word in time with it. Resolves at the end, or when stopped. */
export const playFilm = async (film: Film, fill: (word: number) => void, signal: AbortSignal): Promise<void> => {
  const context = new AudioContext();
  try {
    await context.resume();
    const buffer = context.createBuffer(1, film.samples.length, film.rate);
    buffer.copyToChannel(film.samples, 0);
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.connect(context.destination);
    const start = context.currentTime + 0.05;
    source.start(start);
    let next = 0;
    while (!signal.aborted && (next < film.cues.length || context.currentTime - start < film.length)) {
      while (next < film.cues.length && context.currentTime - start >= film.cues[next].time)
        fill(film.cues[next++].word);
      await new Promise((r) => setTimeout(r, 30));
    }
  } finally {
    await context.close();
  }
};
