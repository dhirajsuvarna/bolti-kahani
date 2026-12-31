import {
  day,
  expect,
  fakeSpeech,
  hear,
  openParentArea,
  startWith,
  storyFile,
  test,
  withMicrophone,
  wordsDone,
} from './game';

test('the language can be changed, is remembered, and keeps drafts closed', async ({ page }) => {
  await startWith(page);
  await page.getByRole('button', { name: 'ಕನ್ನಡ' }).click();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'ಉಮಾ' })).toBeVisible();
  expect(storyFile('kn', 1).checked, 'when a reader approves story 1, change this test to expect an open day').toBe(
    false,
  );
  await expect(day(page, 1)).toBeDisabled();
});

test('listens for Kannada, and asks the parent to say a hard word', async ({ page }) => {
  await fakeSpeech(page);
  await startWith(page, { language: 'kn' });
  await openParentArea(page);
  await page.getByRole('button', { name: 'Open day 1', exact: true }).click();
  await withMicrophone(page).click();
  await expect.poll(() => page.evaluate(() => (window as any).fakeSpeech?.lang)).toBe('kn-IN');
  await hear(page, 'ಪುಸ್ತಕ');
  await hear(page, 'ಪುಸ್ತಕ');
  await expect(page.getByText('Say it to her')).toBeVisible();
  await expect(wordsDone(page)).toHaveCount(1, { timeout: 12_000 });
  await expect(page.getByText('Say it to her')).toBeHidden();
  await hear(page, 'ಉಮಾ ಇದು ಉಮಾಳ ಬೆಕ್ಕು');
  await expect(wordsDone(page)).toHaveCount(5);
});

test('a reader can approve and correct sentences, and copy the answers', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/check-kannada.html');
  await page.getByRole('checkbox', { name: 'Good' }).nth(0).check();
  await page.getByRole('textbox', { name: 'Better version of: ಇದು ಉಮಾ.' }).fill('ಇವಳು ಉಮಾ.');
  await page.reload();
  await expect(page.getByRole('status')).toContainText('2 of');
  await page.getByRole('button', { name: 'Copy my answers' }).click();
  await expect(page.getByText('Copied')).toBeVisible();
  const lines = (await page.evaluate(() => navigator.clipboard.readText())).split(/\r?\n/);
  expect(lines[0]).toBe(`1.title\t${storyFile('kn', 1).title}\tgood`);
  expect(lines[1]).toBe('1.1.1\tಇದು ಉಮಾ.\tCHANGE TO: ಇವಳು ಉಮಾ.');
  expect(lines[2]).toMatch(/not answered$/);
});
