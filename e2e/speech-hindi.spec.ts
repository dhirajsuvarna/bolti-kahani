import { expect, fakeSpeech, hear, microphonePlays, storyFile, test } from './game';

// Real recorded speech goes through the real recogniser on the device. See sounds/README.md.
test.use(microphonePlays('hindi.wav'));

test('one recording is heard by every service, and the numbers add up', async ({ page }) => {
  await fakeSpeech(page);
  await page.goto('/compare-speech.html');
  const line = page.getByRole('listitem').first();
  await line.getByRole('button', { name: 'Record' }).click();
  await page.waitForTimeout(6500);
  await line.getByRole('button', { name: 'Stop' }).click();
  // The browser's recognition is a stand-in, which "hears" the whole sentence.
  const sentence = storyFile('hi', 1).scenes[0].sentences[0];
  await hear(page, sentence.text);
  const n = sentence.words.length;
  await expect(line.getByRole('paragraph').filter({ hasText: 'Built into the browser:' })).toContainText(
    `${n} of ${n} words`,
    {
      timeout: 30_000,
    },
  );
  await expect(line.getByRole('paragraph').filter({ hasText: 'TinyASR, on this device:' })).toContainText('गाँव में', {
    timeout: 60_000,
  });
  expect(await page.evaluate(() => crossOriginIsolated), 'several cores can be used').toBe(true);
  await line.getByRole('button', { name: sentence.words[0] }).first().click();
  await expect(page.getByRole('row', { name: 'Built into the browser' })).toContainText(`${n - 1} of ${n - 1}`);
  await expect(page.getByRole('row', { name: 'Built into the browser' })).toContainText('1 of 1');
});
