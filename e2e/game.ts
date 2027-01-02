// What every browser test needs. Import `test` from here: it fails on any page error or request to another site.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test as base, type Page } from '@playwright/test';

export { expect };
export const storyFile = (language: string, day: number) =>
  JSON.parse(readFileSync(`stories/${language}/day-${String(day).padStart(2, '0')}.json`, 'utf8'));
export const sentencesOf = (story: any): string[] =>
  story.scenes.flatMap((s: any) => s.sentences.map((x: any) => x.text));

export const test = base.extend<{ watched: void }>({
  watched: [
    async ({ page, baseURL }, use) => {
      const problems: string[] = [];
      page.on('pageerror', (e) => problems.push(e.message));
      page.on('console', (m) => {
        if (m.type() === 'error') problems.push(m.text());
      });
      page.on('request', (r) => {
        if (!r.url().startsWith(baseURL!) && !/^(data|blob):/.test(r.url()))
          problems.push(`outside request: ${r.url()}`);
      });
      await use();
      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});

/** Replaces speech recognition with one that the test controls with `hear`. */
export const fakeSpeech = (page: Page) =>
  page.addInitScript(() => {
    class Fake {
      results: { isFinal: boolean; 0: { transcript: string }; length: number }[] = [];
      onresult?: (e: unknown) => void;
      start() {
        (window as any).fakeSpeech = this;
      }
      abort() {
        if ((window as any).fakeSpeech === this) (window as any).fakeSpeech = null;
      }
    }
    Object.assign(window, { SpeechRecognition: Fake, webkitSpeechRecognition: Fake });
  });
/** With `final` false the service is still guessing, and what is heard next replaces it. */
export const hear = async (page: Page, text: string, final = true): Promise<void> => {
  await page.waitForFunction(() => !!(window as any).fakeSpeech);
  await page.evaluate(
    ([transcript, isFinal]) => {
      const f = (window as any).fakeSpeech;
      if (f.results.at(-1)?.isFinal === false) f.results.pop();
      f.results.push({ isFinal, 0: { transcript }, length: 1 });
      f.onresult({ resultIndex: f.results.length - 1, results: f.results });
    },
    [text, final] as const,
  );
};

/** Shortens the game's waits. Only for tests without sound, since real sound cannot be hurried. */
export const hurry = (page: Page) =>
  page.addInitScript(() => {
    const real = window.setTimeout.bind(window);
    (window as any).setTimeout = (run: () => void, ms = 0, ...rest: unknown[]) => real(run, ms / 5, ...rest);
  });

/** Starts the game with progress already saved, and the browser's speech service, which `fakeSpeech` stands in for. A reload during the test keeps what the game saved since. */
export const startWith = async (page: Page, saved: object = {}): Promise<void> => {
  // Not the game itself: on a first visit it may load again by itself, in the middle of this.
  await page.goto('/sw.js');
  await page.evaluate(
    (s) => localStorage.setItem('bolti-kahani', s),
    JSON.stringify({ version: 2, language: 'hi', microphone: true, speech: 'browser', progress: {}, ...saved }),
  );
  await page.goto('/');
};
export const savedNow = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('bolti-kahani') ?? 'null'));

export const day = (page: Page, n: number) => page.getByRole('button', { name: new RegExp(`^Day ${n}\\b`) });
export const wordsDone = (page: Page) => page.locator('.word.done');
export const lastScreen = (page: Page) => page.getByRole('button', { name: 'Read the story again' });
export const withMicrophone = (page: Page) => page.getByRole('button', { name: 'Start with the microphone' });
export const byHand = (page: Page) => page.getByRole('button', { name: 'Play without the microphone' });

export const openParentArea = async (page: Page): Promise<void> => {
  await page.getByRole('button', { name: 'For parents' }).click();
  const [a, b] = (await page.locator('.gate label').innerText()).match(/\d+/g)!.map(Number);
  await page.getByRole('textbox').fill(String(a + b));
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Parent area' })).toBeVisible();
};

/** Makes the pretend microphone play a recording, over and over. */
export const microphonePlays = (file: string) => ({
  launchOptions: {
    args: [
      '--use-fake-device-for-media-stream',
      '--use-fake-ui-for-media-stream',
      '--autoplay-policy=no-user-gesture-required',
      `--use-file-for-fake-audio-capture=${resolve('e2e/sounds', file)}`,
    ],
  },
});
