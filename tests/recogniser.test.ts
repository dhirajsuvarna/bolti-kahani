import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BrowserRecogniser } from '../src/speech/recogniser';

/** Stands in for the browser's own speech recognition. */
class FakeApi {
  static all: FakeApi[] = [];
  lang = '';
  onresult: ((e: unknown) => void) | null = null;
  onerror: ((e: { error: string }) => void) | null = null;
  onend: (() => void) | null = null;
  start = vi.fn();
  abort = vi.fn();
  constructor() {
    FakeApi.all.push(this);
  }
}
const latest = () => FakeApi.all.at(-1)!;
const track = {} as MediaStreamTrack;
const setup = (withTrack = false, onlyTrack = false) => {
  const r = new BrowserRecogniser('kn-IN', onlyTrack);
  r.onWords = vi.fn();
  r.onError = vi.fn();
  r.start(withTrack ? track : undefined);
  return r;
};
const fail = async (error: string) => {
  latest().onerror!({ error });
  latest().onend!();
  await vi.advanceTimersByTimeAsync(2000);
};

describe('browser recogniser', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    FakeApi.all = [];
    vi.stubGlobal('window', { SpeechRecognition: FakeApi });
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('listens for the language it was given', () => {
    setup();
    expect(latest().lang).toBe('kn-IN');
  });

  it('passes on every alternative, and gives each phrase its own name even after a restart', async () => {
    const r = setup();
    const result = Object.assign([{ transcript: 'a' }, { transcript: 'b' }], { isFinal: true });
    latest().onresult!({ resultIndex: 0, results: [result] });
    latest().onend!();
    await vi.advanceTimersByTimeAsync(200);
    latest().onresult!({ resultIndex: 0, results: [result] });
    const phrases = vi.mocked(r.onWords).mock.calls.flat();
    expect(phrases[0]).toMatchObject({ alternatives: ['a', 'b'], final: true });
    expect(phrases[1].id).not.toBe(phrases[0].id);
  });

  it('starts again when the browser stops listening, but not after stop()', async () => {
    const r = setup();
    latest().onend!();
    await vi.advanceTimersByTimeAsync(200);
    expect(FakeApi.all).toHaveLength(2);
    const last = latest();
    r.stop();
    last.onend!();
    await vi.advanceTimersByTimeAsync(5000);
    expect(FakeApi.all).toHaveLength(2);
  });

  it('listens to the recorded track, and falls back to the microphone if the browser cannot', async () => {
    const r = setup(true);
    expect(latest().start).toHaveBeenCalledWith(track);
    await fail('audio-capture');
    expect(latest().start).toHaveBeenCalledWith();
    expect(r.onError).not.toHaveBeenCalled();
  });

  it('never turns to the microphone when it is given a recording', async () => {
    const r = setup(true, true);
    await fail('audio-capture');
    expect(FakeApi.all).toHaveLength(1);
    expect(r.onError).toHaveBeenCalledExactlyOnceWith('unsupported');
  });

  it('reports being offline once, after three failures in a row', async () => {
    const r = setup();
    await fail('network');
    await fail('network');
    expect(r.onError).not.toHaveBeenCalled();
    await fail('network');
    await fail('network');
    expect(r.onError).toHaveBeenCalledExactlyOnceWith('offline');
  });

  it('reports being blocked, and stops trying', async () => {
    const r = setup();
    await fail('not-allowed'); // the first refusal may be about the track
    await fail('not-allowed');
    expect(r.onError).toHaveBeenCalledExactlyOnceWith('blocked');
    const tries = FakeApi.all.length;
    await vi.advanceTimersByTimeAsync(10_000);
    expect(FakeApi.all).toHaveLength(tries);
  });

  it('says so when she speaks but no words come back', () => {
    const r = setup();
    for (let i = 0; i < 6; i++) r.voiceHeard(1); // gives up on the track
    for (let i = 0; i < 10; i++) r.voiceHeard(1);
    expect(r.onError).not.toHaveBeenCalled();
    r.voiceHeard(1);
    expect(r.onError).toHaveBeenCalledExactlyOnceWith('silent');
  });

  it('reports a browser without speech recognition', () => {
    vi.stubGlobal('window', {});
    expect(setup().onError).toHaveBeenCalledExactlyOnceWith('unsupported');
  });
});
