import {
  byHand,
  day,
  expect,
  fakeSpeech,
  hear,
  openParentArea,
  startWith,
  test,
  withMicrophone,
  wordsDone,
} from './game';

test('if the microphone is refused, the parent is told and can still play', async ({ page }) => {
  await page.addInitScript(() => {
    navigator.mediaDevices.getUserMedia = async () => {
      throw new DOMException('no', 'NotAllowedError');
    };
  });
  await fakeSpeech(page);
  await startWith(page);
  await day(page, 1).click();
  await withMicrophone(page).click();
  await expect(page.getByRole('alert')).toContainText('The microphone could not be opened (NotAllowedError)');
  await byHand(page).click();
  await page.keyboard.press('Space');
  await expect(wordsDone(page)).toHaveCount(1);
});

test('leaving a story lets go of the microphone and stops listening', async ({ page }) => {
  await page.addInitScript(() => {
    const open = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
    navigator.mediaDevices.getUserMedia = async (c) => ((window as any).stream = await open(c));
  });
  await fakeSpeech(page);
  await startWith(page);
  await day(page, 1).click();
  await withMicrophone(page).click();
  await hear(page, 'एक');
  await expect(wordsDone(page)).toHaveCount(1);
  const state = () =>
    page.evaluate(() => [(window as any).stream.getAudioTracks()[0].readyState, !!(window as any).fakeSpeech]);
  expect(await state()).toEqual(['live', true]);
  await page.getByRole('button', { name: 'Leave the story' }).click();
  await expect.poll(state).toEqual(['ended', false]);
});

test('a hot key shows the speech service and what it hears, and hides them again', async ({ page, context }) => {
  const label = page.locator('#developer');
  const hotKey = () => page.keyboard.press('Control+Alt+KeyD');
  await fakeSpeech(page);
  await startWith(page);
  await day(page, 1).click();
  await withMicrophone(page).click();
  await hear(page, 'एक');
  await expect(wordsDone(page)).toHaveCount(1);
  await hear(page, 'हम', false);
  await hear(page, 'कुर्सी');
  await hear(page, 'मेज़');
  await expect(label).toBeHidden();
  await hotKey();
  await expect(label).toBeVisible();
  await expect(label).toContainText('Listening with: Built into the browser');
  await expect(label).toContainText('Word to read now: था');
  await expect(label.getByRole('cell')).toHaveText([
    'एक',
    '✓ Filled एक (exact)',
    'कुर्सीearly guesses: हम',
    '✓ Filled आमआम: heard “हम”, accepted spelling, in the early guess “हम”',
    'मेज़',
    '✗ Not था. First try',
  ]);
  await context.grantPermissions(['clipboard-read', 'clipboard-write', 'microphone']);
  await label.getByRole('button', { name: 'Copy log' }).click();
  await expect(label.getByRole('button', { name: 'Copied' })).toBeVisible();
  const log = (await page.evaluate(() => navigator.clipboard.readText())).replaceAll('\r', '');
  expect(log).toContain('Listening with: Built into the browser');
  expect(log).toContain('1. It heard: एक\n   ✓ एक: heard “एक”, exact');
  expect(log).toContain('Early guesses: हम');
  await page.getByRole('button', { name: 'Leave the story' }).click();
  await openParentArea(page);
  await page.getByRole('radio', { name: 'TinyASR' }).check();
  await page.reload();
  await expect(label).toBeVisible();
  await expect(label).toHaveText('Listening with: TinyASR, on this device', { useInnerText: true });
  await day(page, 1).click();
  await byHand(page).click();
  await expect(label).toContainText('Not listening: the microphone is off');
  await hotKey();
  await expect(label).toBeHidden();
});

test('on a first visit her voice stays on the device, and the parent is told of the download', async ({ page }) => {
  await page.goto('/');
  // The page loads once more by itself, to use several cores.
  await page.waitForFunction(() => crossOriginIsolated);
  await day(page, 1).click();
  await expect(page.getByText('her voice is not sent anywhere. The first time, it downloads')).toBeVisible();
});

test('if the download fails, the parent is told and can try again', async ({ page }) => {
  await page.addInitScript(() => {
    (window as any).Worker = class {
      postMessage() {
        setTimeout(() => (this as any).onmessage({ data: { type: 'failed', why: 'no internet' } }));
      }
      terminate() {}
    };
  });
  await startWith(page, { speech: 'tinyasr' });
  await openParentArea(page);
  await page.getByRole('button', { name: 'Open day 1', exact: true }).click();
  await withMicrophone(page).click();
  await expect(page.getByRole('alert')).toContainText('Speech recognition could not be made ready');
  await expect(withMicrophone(page)).toBeVisible();
});
