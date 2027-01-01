import { expect, microphonePlays, openParentArea, startWith, test, withMicrophone, wordsDone } from './game';

// Real recorded speech goes through the real recogniser on the device. See sounds/README.md.
test.use(microphonePlays('kannada.wav'));

test('a parent can choose recognition on the device, and the game then listens with it', async ({ page }) => {
  await startWith(page, { language: 'kn' });
  await openParentArea(page);
  await page.getByRole('radio', { name: 'TinyASR' }).check();
  await expect(page.getByText('Ready.')).toBeVisible({ timeout: 60_000 });
  await page.getByRole('button', { name: 'Back to the stories' }).click();
  // The page loads once more here, to use several cores.
  await page.waitForFunction(() => crossOriginIsolated);
  await openParentArea(page);
  await expect(page.getByRole('radio', { name: 'TinyASR' })).toBeChecked();
  await page.getByRole('button', { name: 'Open day 1', exact: true }).click();
  await expect(page.getByText('her voice is not sent anywhere')).toBeVisible();
  await withMicrophone(page).click();
  // The recording is not the story, so after two tries the game helps. Only words that were heard count as tries.
  await expect(page.getByText('Say it to her')).toBeVisible({ timeout: 60_000 });
  await expect(wordsDone(page)).toHaveCount(1, { timeout: 15_000 });
});
