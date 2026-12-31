import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { fakeSpeech, hear } from './fake-speech';

const story = JSON.parse(readFileSync('stories/kn/day-01.json', 'utf8'));

test('a Kannada draft is closed on the path, and can be read aloud from the parent area', async ({ page }) => {
  await fakeSpeech(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'ಕನ್ನಡ' }).click();
  await expect(page.getByRole('heading', { name: 'ಉಮಾ' })).toBeVisible();
  if (!story.checked) await expect(page.locator('.path button')).toBeDisabled();
  await page.reload();
  await expect(page.getByRole('button', { name: 'ಕನ್ನಡ' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'For parents' }).click();
  const [a, b] = (await page.locator('.gate label').innerText()).match(/\d+/g)!.map(Number);
  await page.getByRole('textbox').fill(String(a + b));
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'Open day 1', exact: true }).click();
  await page.getByRole('button', { name: 'Start with the microphone' }).click();
  await expect.poll(() => page.evaluate(() => (window as any).fakeSpeech?.lang)).toBe('kn-IN');
  // Stuck on the first word: a parent is asked to say it, and the game still moves on.
  await hear(page, 'ಪುಸ್ತಕ');
  await hear(page, 'ಪುಸ್ತಕ');
  await expect(page.getByText('Say it to her')).toBeVisible();
  await expect(page.locator('.word.done')).toHaveCount(1, { timeout: 12_000 });
  const sentences: string[] = story.scenes.flatMap((s: any) => s.sentences.map((x: any) => x.text));
  await hear(page, 'ಉಮಾ');
  for (const s of sentences.slice(1)) await hear(page, s);
  await expect(page.locator('.word.done')).toHaveCount(story.wordCount);
});

test('a Kannada reader can approve and correct sentences, and copy the answers', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/check-kannada.html');
  await page.getByLabel('Good').nth(0).check();
  await page.getByRole('textbox').nth(1).fill('ಇವಳು ಉಮಾ.');
  await expect(page.getByRole('status')).toContainText('2 of');
  await page.reload();
  await expect(page.getByRole('status')).toContainText('2 of');
  await page.getByRole('button', { name: 'Copy my answers' }).click();
  await expect(page.getByText('Copied')).toBeVisible();
  const text = await page.evaluate(() => navigator.clipboard.readText());
  expect(text).toContain(`1.title\t${story.title}\tgood`);
  expect(text).toContain('CHANGE TO: ಇವಳು ಉಮಾ.');
});
