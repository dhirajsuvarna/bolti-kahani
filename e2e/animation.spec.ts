import { byHand, expect, hurry, lastScreen, openParentArea, startWith, storyFile, test } from './game';

// Plays every animated story to its end. A movement that names something missing from its picture is a page error, which fails the test.
for (const [language, n] of [
  ['hi', 1],
  ['hi', 2],
  ['hi', 3],
  ['kn', 1],
  ['kn', 2],
  ['kn', 3],
  ['kn', 4],
  ['kn', 5],
  ['kn', 6],
] as const)
  test(`${language} day ${n}: every scene plays`, async ({ page }) => {
    const story = storyFile(language, n);
    await hurry(page);
    await startWith(page, { language });
    await openParentArea(page);
    await page.getByRole('button', { name: `Open day ${n}`, exact: true }).click();
    await byHand(page).click();
    await page.evaluate(() => {
      const seen = ((window as any).scenesSeen = new Set(['1']));
      new MutationObserver((changes) =>
        changes.forEach((c) => c.addedNodes.forEach((e) => seen.add((e as HTMLElement).dataset.scene!))),
      ).observe(document.getElementById('stage')!, { childList: true });
    });
    for (let i = 0; i < story.wordCount; i++) await page.keyboard.press('Space');
    await expect(lastScreen(page)).toBeVisible({ timeout: 40_000 });
    expect(await page.evaluate(() => [...(window as any).scenesSeen])).toEqual(
      story.scenes.map((s: any) => String(s.scene)),
    );
  });
