import { expect, test, type Page } from '@playwright/test';
import { fakeSpeech, hear } from './fake-speech';

const seed = (page: Page, saved: object) => page.addInitScript((s) => { if (!localStorage.getItem('bolti-kahani') && !sessionStorage.getItem('seeded')) { localStorage.setItem('bolti-kahani', s); sessionStorage.setItem('seeded', '1'); } }, JSON.stringify(saved));
const helped = (word: string) => ({ word, filledBy: 'help', heard: ['कुर्सी', 'मेज़'], helped: true });
const dayOne = { days: { 1: { finished: 1, last: '2026-12-31T10:00:00Z', results: [helped('ऊपर'), helped('टपका')] } }, practice: [{ word: 'ऊपर', day: 1 }, { word: 'टपका', day: 1 }] };
const saved = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('bolti-kahani') ?? 'null'));
const enterParentArea = async (page: Page) => {
  await page.getByRole('button', { name: 'For parents' }).click();
  const [a, b] = (await page.locator('.gate label').innerText()).match(/\d+/g)!.map(Number);
  await page.getByRole('textbox').fill('1');
  await page.keyboard.press('Enter');
  await expect(page.getByText('try the sum again')).toBeVisible();
  await page.getByRole('textbox').fill(String(a + b));
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Parent area' })).toBeVisible();
};

test('help words come back for practice before the next day, then the story follows', async ({ page }) => {
  await seed(page, dayOne);
  await fakeSpeech(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Day 2', exact: true }).click();
  await expect(page.getByText('First practise: ऊपर, टपका')).toBeVisible();
  await page.getByRole('button', { name: 'Start with the microphone' }).click();
  await expect(page.locator('.word')).toHaveCount(2);
  await hear(page, 'ऊपर');
  await page.keyboard.press('Space');
  // She read ऊपर by herself, so it is learnt. A parent filled टपका, so it stays.
  await expect(page.locator('.word')).toHaveCount(41);
  expect((await saved(page)).practice).toEqual([{ word: 'टपका', day: 1 }]);
  await hear(page, 'बादल आया');
  await expect(page.locator('.word.done')).toHaveCount(2);
});

test('parent area shows progress, opens any day, switches the microphone off and deletes everything', async ({ page }) => {
  const problems: string[] = [];
  page.on('pageerror', (e) => problems.push(e.message));
  await seed(page, dayOne);
  await fakeSpeech(page);
  await page.goto('/');
  await enterParentArea(page);
  await expect(page.getByText('Finished once, last on 31 December. 2 words needed help.')).toBeVisible();
  await page.getByText('What the microphone heard', { exact: true }).click();
  await expect(page.getByRole('cell', { name: 'कुर्सी / मेज़' }).first()).toBeVisible();
  await page.getByRole('checkbox').uncheck();
  await page.getByRole('button', { name: 'Open day 9' }).click();
  await expect(page.getByRole('heading', { name: 'मेले की रेल' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Start with the microphone' })).toHaveCount(0);
  await page.getByRole('button', { name: 'All stories' }).click();
  await enterParentArea(page);
  await page.getByRole('button', { name: 'Delete everything' }).click();
  await page.getByRole('button', { name: 'Keep it' }).click();
  expect((await saved(page)).practice).toHaveLength(2);
  await page.getByRole('button', { name: 'Delete everything' }).click();
  await page.getByRole('button', { name: 'Yes, delete everything' }).click();
  expect(await saved(page)).toBeNull();
  await expect(page.locator('.stop.finished')).toHaveCount(0);
  await page.reload();
  await expect(page.locator('.stop.finished')).toHaveCount(0);
  expect(problems).toEqual([]);
});
