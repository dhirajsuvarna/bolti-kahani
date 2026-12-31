import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { fakeSpeech, hear, hurry } from './fake-speech';

const story = JSON.parse(readFileSync('stories/day-01.json', 'utf8'));
const sentences: string[] = story.scenes.flatMap((s: any) => s.sentences.map((x: any) => x.text));

test('reads Day 1 aloud from start to film, with help on one word', async ({ page }) => {
  const problems: string[] = [];
  const outside: string[] = [];
  page.on('pageerror', (e) => problems.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
  page.on('request', (r) => { if (!/^(http:\/\/localhost:4173|data:|blob:)/.test(r.url())) outside.push(r.url()); });
  await fakeSpeech(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Day 1' , exact: true }).click();
  await expect(page.getByText('may send her voice to its online speech service')).toBeVisible();
  await page.getByRole('button', { name: 'Start with the microphone' }).click();
  const done = page.locator('.word.done');
  await hear(page, 'एक');
  await expect(done).toHaveCount(1);
  await hear(page, 'कुर्सी');
  await expect(done).toHaveCount(1);
  await hear(page, 'मेज़');
  await expect(done).toHaveCount(2, { timeout: 12_000 });
  await hear(page, 'था');
  for (const s of sentences.slice(1)) await hear(page, s);
  await expect(done).toHaveCount(story.wordCount);
  // The film plays by itself, then the last screen appears.
  await expect(page.getByRole('heading', { name: 'वाह!' })).toBeVisible({ timeout: 70_000 });
  await expect(page.getByRole('button', { name: 'Save her voice' })).toBeVisible();
  await expect(page.locator('.chips')).toHaveText('आम');
  await expect(page.getByText(story.parentQuestion)).toBeVisible();
  expect(problems).toEqual([]);
  expect(outside).toEqual([]);
});

test('a parent can fill every word without the microphone', async ({ page }) => {
  await hurry(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Day 1' , exact: true }).click();
  await page.getByRole('button', { name: 'Play without the microphone' }).click();
  for (let i = 1; i <= story.wordCount; i++) {
    await page.keyboard.press('Space');
    await expect(page.locator('.word.done')).toHaveCount(i);
  }
  await expect(page.getByRole('heading', { name: 'वाह!' })).toBeVisible({ timeout: 60_000 });
  await expect(page.getByRole('button', { name: 'Watch her film' })).toHaveCount(0);
});
