import { day, expect, fakeSpeech, hear, savedNow, startWith, storyFile, test, withMicrophone, wordsDone } from './game';

const progress = {
  hi: {
    days: { 1: { finished: 1, last: '2026-12-31T10:00:00Z', results: [] } },
    practice: [
      { word: 'ऊपर', day: 1 },
      { word: 'टपका', day: 1 },
    ],
  },
};

test('help words come back before the next day, then the story follows', async ({ page }) => {
  await fakeSpeech(page);
  await startWith(page, { progress });
  await day(page, 2).click();
  await expect(page.getByText('First practise: ऊपर, टपका')).toBeVisible();
  await withMicrophone(page).click();
  await expect(page.locator('.word')).toHaveText([/ऊपर/, /टपका/]);
  await hear(page, 'ऊपर');
  await page.keyboard.press('Space');
  await expect(page.locator('.word')).toHaveCount(storyFile('hi', 2).wordCount);
  // She read ऊपर by herself, so it is learnt. A parent filled टपका, so it stays.
  expect((await savedNow(page)).progress.hi.practice).toEqual([{ word: 'टपका', day: 1 }]);
  await hear(page, 'बादल आया');
  await expect(wordsDone(page)).toHaveCount(2);
});

test('a parent can skip the practice', async ({ page }) => {
  await fakeSpeech(page);
  await startWith(page, { progress });
  await day(page, 2).click();
  await page.getByRole('checkbox', { name: 'First practise' }).uncheck();
  await withMicrophone(page).click();
  await expect(page.locator('.word')).toHaveCount(storyFile('hi', 2).wordCount);
  await hear(page, 'बादल');
  await expect(wordsDone(page)).toHaveCount(1);
});
