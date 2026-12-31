import type { Page } from '@playwright/test';

/** Replaces speech recognition with one that the test controls: `hear(page, 'एक आम')`. */
export const fakeSpeech = (page: Page) => page.addInitScript(() => {
  class Fake {
    results: { isFinal: boolean; 0: { transcript: string }; length: number }[] = [];
    onresult?: (e: unknown) => void;
    start() { (window as any).fakeSpeech = this; }
    abort() { if ((window as any).fakeSpeech === this) (window as any).fakeSpeech = null; }
  }
  Object.assign(window, { SpeechRecognition: Fake, webkitSpeechRecognition: Fake });
});

export const hear = async (page: Page, text: string): Promise<void> => {
  await page.waitForFunction(() => !!(window as any).fakeSpeech);
  await page.evaluate((transcript) => {
    const f = (window as any).fakeSpeech;
    f.results.push({ isFinal: true, 0: { transcript }, length: 1 });
    f.onresult({ resultIndex: f.results.length - 1, results: f.results });
  }, text);
};

/** Shortens the game's waits. Only for tests without sound, since real sound cannot be hurried. */
export const hurry = (page: Page) => page.addInitScript(() => {
  const real = window.setTimeout.bind(window);
  (window as any).setTimeout = (run: () => void, ms = 0, ...rest: unknown[]) => real(run, ms / 5, ...rest);
});
