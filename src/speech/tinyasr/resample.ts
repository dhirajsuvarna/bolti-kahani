// Changes sound from the microphone's rate to the one TinyASR needs, piece by piece and without gaps.
export class Resampler {
  private step: number;
  private left = new Float32Array(0);
  /** Where the next new sample begins, counted in old samples from the start of `left`. */
  private at = 0;

  constructor(from: number, to: number) {
    this.step = from / to;
  }

  /** Each new sample is the average of the old ones it replaces, which also removes sounds too high to keep. */
  take(piece: Float32Array): Float32Array {
    const all = new Float32Array(this.left.length + piece.length);
    all.set(this.left);
    all.set(piece, this.left.length);
    const out: number[] = [];
    for (; this.at + this.step <= all.length; this.at += this.step) {
      const end = this.at + this.step;
      let sum = 0;
      for (let i = Math.floor(this.at); i < end; i++) sum += all[i] * (Math.min(i + 1, end) - Math.max(i, this.at));
      out.push(sum / this.step);
    }
    const used = Math.floor(this.at);
    this.left = all.slice(used);
    this.at -= used;
    return Float32Array.from(out);
  }
}
