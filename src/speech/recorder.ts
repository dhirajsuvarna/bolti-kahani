// Records her voice for the film. The sound stays in this window's memory.
import { loudnessOf, VoiceDetector } from './voice';

export const FRAME = 2048;
export interface Mark {
  time: number;
  type: 'filled' | 'missed';
  by?: 'voice' | 'key' | 'help';
  word: number;
}
export interface Recording {
  rate: number;
  chunks: Int16Array[];
  loudness: number[];
  muted: [number, number][];
  marks: Mark[];
}

export class Recorder {
  recording: Recording | null = null;
  /** Called about 20 times a second with the loudness, and whether it sounds like a voice. */
  onSound: (loudness: number, voice: boolean, seconds: number) => void = () => {};
  private context: AudioContext | null = null;
  private stream: MediaStream | null = null;
  private node: ScriptProcessorNode | null = null;
  private voice = new VoiceDetector();

  get track(): MediaStreamTrack | undefined {
    return this.stream?.getAudioTracks()[0];
  }

  /** Throws if the microphone is refused or missing. */
  async open(): Promise<void> {
    this.close();
    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
    });
    const context = (this.context ??= new AudioContext());
    await context.resume();
    const node = (this.node = context.createScriptProcessor(FRAME, 1, 1));
    const silent = context.createGain();
    silent.gain.value = 0;
    context.createMediaStreamSource(this.stream).connect(node).connect(silent).connect(context.destination);
    node.onaudioprocess = (e) => this.take(e.inputBuffer.getChannelData(0), context.sampleRate);
  }

  begin(): void {
    this.recording =
      this.context && this.stream
        ? { rate: this.context.sampleRate, chunks: [], loudness: [], muted: [], marks: [] }
        : null;
  }
  now(): number {
    return this.recording ? (this.recording.chunks.length * FRAME) / this.recording.rate : 0;
  }
  mark(mark: Omit<Mark, 'time'>): void {
    this.recording?.marks.push({ time: this.now(), ...mark });
  }
  mute(from: number): void {
    this.recording?.muted.push([from, this.now()]);
  }

  close(): void {
    this.stream?.getTracks().forEach((t) => t.stop());
    this.stream = null;
    if (this.node) {
      this.node.onaudioprocess = null;
      this.node.disconnect();
      this.node = null;
    }
  }

  private take(sound: Float32Array, rate: number): void {
    const copy = new Int16Array(FRAME);
    for (let i = 0; i < FRAME; i++) copy[i] = Math.max(-1, Math.min(1, sound[i])) * 32767;
    const loudness = loudnessOf(sound);
    this.recording?.chunks.push(copy);
    this.recording?.loudness.push(loudness);
    this.onSound(loudness, this.voice.hears(loudness), FRAME / rate);
  }
}
