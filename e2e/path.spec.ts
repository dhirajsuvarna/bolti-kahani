import { byHand, day, expect, hurry, startWith, storyFile, test, wordsDone } from './game';

test('finishing a day opens the next one, and a restart remembers it', async ({ page }) => {
  await hurry(page);
  await startWith(page);
  await expect(day(page, 2)).toBeDisabled();
  await day(page, 1).click();
  await byHand(page).click();
  for (let i = 0; i < storyFile('hi', 1).wordCount; i++) await page.keyboard.press('Space');
  await page.getByRole('button', { name: 'Next story' }).click({ timeout: 30_000 });
  await expect(page.getByRole('heading', { name: storyFile('hi', 2).title })).toBeVisible();
  await page.reload();
  await expect(page.locator('.stop.finished')).toHaveCount(1);
  await expect(day(page, 2)).toBeEnabled();
  await expect(day(page, 3)).toBeDisabled();
});

test('a story that no reader has approved stays closed even after the one before it', async ({ page }) => {
  const done = { finished: 1, last: '2026-12-31T10:00:00Z', results: [] };
  await startWith(page, {
    progress: { hi: { days: { 1: done, 2: done, 3: done, 4: done, 5: done }, practice: [] } },
  });
  await expect(page.locator('.stop.finished')).toHaveCount(5);
  expect(storyFile('hi', 6).checked, 'when story 6 is approved, use a later story in this test').toBe(false);
  await expect(day(page, 6)).toBeDisabled();
});

test('leaving half way stops the story and does not count as finished', async ({ page }) => {
  await startWith(page);
  await day(page, 1).click();
  await byHand(page).click();
  await page.keyboard.press('Space');
  await expect(wordsDone(page)).toHaveCount(1);
  await page.getByRole('button', { name: 'Leave the story' }).click();
  await expect(day(page, 1)).toBeVisible();
  await page.keyboard.press('Space');
  await expect(page.locator('.stop.finished')).toHaveCount(0);
  await day(page, 1).click();
  await expect(wordsDone(page)).toHaveCount(0);
});

test.describe('on a touch screen', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 780 } });
  test('a parent can fill a word with the small button', async ({ page }) => {
    await startWith(page);
    await day(page, 1).tap();
    await byHand(page).tap();
    await page.getByRole('button', { name: 'Parent: fill this word' }).tap();
    await expect(wordsDone(page)).toHaveCount(1);
  });
});
