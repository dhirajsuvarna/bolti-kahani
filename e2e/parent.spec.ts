import { byHand, expect, fakeSpeech, openParentArea, savedNow, startWith, test, withMicrophone } from './game';

const helped = (word: string) => ({ word, filledBy: 'help', heard: ['कुर्सी', 'मेज़'], helped: true });
const progress = {
  hi: {
    days: { 1: { finished: 1, last: '2026-12-31T10:00:00Z', results: [helped('ऊपर'), helped('टपका')] } },
    practice: [{ word: 'ऊपर', day: 1 }],
  },
};

test('a wrong sum does not open the parent area', async ({ page }) => {
  await startWith(page);
  await page.getByRole('button', { name: 'For parents' }).click();
  await page.getByRole('textbox').fill('1');
  await page.keyboard.press('Enter');
  await expect(page.getByText('Please try the sum again.')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Parent area' })).toHaveCount(0);
});

test('shows how she did and what the microphone heard', async ({ page }) => {
  await startWith(page, { progress });
  await openParentArea(page);
  await expect(page.getByText('Finished once, last on 31 December. 2 words needed help.')).toBeVisible();
  await page.getByText('What the microphone heard', { exact: true }).click();
  await expect(page.getByRole('row', { name: 'ऊपर help कुर्सी / मेज़' })).toBeVisible();
});

test('opens any day, and can switch the microphone off', async ({ page }) => {
  await fakeSpeech(page);
  await startWith(page);
  await openParentArea(page);
  await page.getByRole('checkbox', { name: 'Listen to her reading' }).uncheck();
  await page.getByRole('button', { name: 'Open day 10' }).click();
  await expect(byHand(page)).toBeVisible();
  await expect(withMicrophone(page)).toHaveCount(0);
});

test('deletes everything, but only after asking', async ({ page }) => {
  await startWith(page, { progress });
  await openParentArea(page);
  await page.getByRole('button', { name: 'Delete everything' }).click();
  await page.getByRole('button', { name: 'Keep it' }).click();
  expect((await savedNow(page)).progress).toEqual(progress);
  await page.getByRole('button', { name: 'Delete everything' }).click();
  await page.getByRole('button', { name: 'Yes, delete everything' }).click();
  await expect(page.locator('.path')).toBeVisible();
  expect(await savedNow(page)).toBeNull();
  await page.reload();
  await expect(page.locator('.stop.finished')).toHaveCount(0);
});
