import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { fakeSpeech, hear } from './fake-speech';

// Each day is read aloud one sentence at a time. The film is covered by day-1.spec.ts.
for (const day of [2, 3]) test(`Day ${day} can be read aloud to the last word`, async ({ page }) => {
  const story = JSON.parse(readFileSync(`stories/day-0${day}.json`, 'utf8'));
  await page.addInitScript(() => localStorage.setItem('bolti-kahani', JSON.stringify({ days: { 1: { finished: 1, last: '', results: [] }, 2: { finished: 1, last: '', results: [] } } })));
  await fakeSpeech(page);
  await page.goto('/');
  await page.locator(`.path li:nth-child(${day}) button`).click();
  await page.getByRole('button', { name: 'Start with the microphone' }).click();
  for (const x of story.scenes.flatMap((s: any) => s.sentences)) await hear(page, x.text);
  await expect(page.locator('.word.done')).toHaveCount(story.wordCount);
});
