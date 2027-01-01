// Tells a voice from a quiet room, by loudness alone.

export const loudnessOf = (sound: Float32Array): number => {
  let sum = 0;
  for (const x of sound) sum += x * x;
  return Math.sqrt(sum / sound.length);
};

export class VoiceDetector {
  private floor = 0.004;

  /** Learns how loud the quiet room is, and calls anything clearly above it a voice. */
  hears(loudness: number): boolean {
    this.floor = loudness < this.floor ? this.floor * 0.9 + loudness * 0.1 : this.floor * 1.002;
    return loudness > Math.max(0.006, Math.min(0.03, this.floor * 3));
  }
}
