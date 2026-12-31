import {
  expect,
  fakeSpeech,
  hear,
  lastScreen,
  sentencesOf,
  startWith,
  storyFile,
  test,
  withMicrophone,
  wordsDone,
  day,
} from './game';

// The one test that runs at real speed, because it records and plays sound.
test('Day 1 read aloud, with help on one word, becomes her film', async ({ page }) => {
  const story = storyFile('hi', 1);
  await fakeSpeech(page);
  await startWith(page);
  await day(page, 1).click();
  await expect(page.getByText('may send her voice to its online speech service')).toBeVisible();
  await withMicrophone(page).click();
  await hear(page, 'एक');
  await expect(wordsDone(page)).toHaveCount(1);
  await hear(page, 'कुर्सी');
  await expect(wordsDone(page)).toHaveCount(1);
  await hear(page, 'मेज़');
  await expect(wordsDone(page)).toHaveCount(2, { timeout: 12_000 });
  await hear(page, 'था');
  for (const s of sentencesOf(story).slice(1)) await hear(page, s);
  await expect(wordsDone(page)).toHaveCount(story.wordCount);
  // The film starts by itself: the words empty and fill again in time with her voice.
  await expect(wordsDone(page)).toHaveCount(0, { timeout: 40_000 });
  await expect(wordsDone(page)).toHaveCount(story.wordCount, { timeout: 40_000 });
  await expect(lastScreen(page)).toBeVisible({ timeout: 30_000 });
  await expect(page.locator('.chips')).toHaveText('आम');
  await expect(page.getByText(story.parentQuestion)).toBeVisible();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Save her voice' }).click();
  expect((await download).suggestedFilename()).toBe('day-01-her-voice.wav');
});
