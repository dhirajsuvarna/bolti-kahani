import { expect, test, type Page } from '@playwright/test';
import { hurry } from './fake-speech';

const readByHand = async (page: Page) => {
  await page.getByRole('button', { name: 'Play without the microphone' }).click();
  const total = await page.locator('.word').count();
  for (let i = 1; i <= total; i++) await page.keyboard.press('Space');
  await expect(page.locator('.word.done')).toHaveCount(total);
  await expect(page.getByRole('heading', { name: 'वाह!' })).toBeVisible({ timeout: 40_000 });
};

test('Days 1 to 3 play one after another, and progress survives a restart', async ({ page }) => {
  const problems: string[] = [];
  page.on('pageerror', (e) => problems.push(e.message));
  await hurry(page);
  await page.goto('/');
  const day = (n: number) => page.locator(`.path li:nth-child(${n}) button`);
  await expect(day(1)).toBeEnabled();
  await expect(day(2)).toBeDisabled();
  await day(1).click();
  await expect(page.locator('.picture')).toHaveCount(4);
  await readByHand(page);
  await page.getByRole('button', { name: 'Next story' }).click();
  await expect(page.getByRole('heading', { name: 'लाल छाता' })).toBeVisible();
  await readByHand(page);
  await page.reload();
  await expect(page.locator('.stop.finished')).toHaveCount(2);
  await day(3).click();
  await readByHand(page);
  await page.getByRole('button', { name: 'All stories' }).click();
  await expect(page.locator('.stop.finished')).toHaveCount(3);
  await expect(day(4)).toBeDisabled();
  expect(problems).toEqual([]);
});

test('leaving a story half way does not mark it finished', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Day 1', exact: true }).click();
  await page.getByRole('button', { name: 'Play without the microphone' }).click();
  await page.keyboard.press('Space');
  await page.getByRole('button', { name: 'Leave the story' }).click();
  await expect(page.locator('.stop.finished')).toHaveCount(0);
  await expect(page.locator('.path')).toBeVisible();
});
