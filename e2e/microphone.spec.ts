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
