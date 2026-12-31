// Takes pictures of a day's animations, to check them by eye. Run after a build: node tools/film-strip.mjs 1
// The pictures go to .shots/day-01.png: one row for each sentence.
import { readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { preview } from 'vite';
const day = Number(process.argv[2] ?? 1);
const file = String(day).padStart(2, '0');
const story = JSON.parse(readFileSync(`stories/day-${file}.json`, 'utf8'));
const server = await preview({ preview: { port: 4200 + day, strictPort: true } });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 900, height: 480 } });
page.on('pageerror', (e) => console.log('ERROR', e.message));
await page.goto(`http://localhost:${4200 + day}/`);
await page.evaluate((d) => { const days = {}; for (let i = 1; i < d; i++) days[i] = { finished: 1, last: '', results: [] }; localStorage.setItem('bolti-kahani', JSON.stringify({ days })); }, day);
await page.reload();
await page.click(`.path li:nth-child(${day}) button`);
await page.click('#start-by-hand');
const rows = [];
for (const s of story.scenes) for (const x of s.sentences) {
  await page.waitForSelector(`#stage .scene:last-child[data-scene="${s.scene}"]`);
  await page.waitForTimeout(450);
  const shots = [];
  const shoot = async () => shots.push((await page.locator('#stage').screenshot({ type: 'jpeg', quality: 60 })).toString('base64'));
  await shoot();
  for (let i = 0; i < x.words.length; i++) await page.keyboard.press('Space');
  for (let i = 0; i < 4; i++) { await page.waitForTimeout(i ? 380 : 250); await shoot(); }
  rows.push({ label: `${s.scene}. ${x.animation}`, shots });
  await page.waitForTimeout(500);
}
const sheet = await browser.newPage({ viewport: { width: 1500, height: 100 } });
await sheet.setContent(rows.map((r) => `<p style="font:14px sans-serif;margin:2px">${r.label}</p><div style="display:flex;gap:4px">${r.shots.map((b) => `<img width="296" src="data:image/jpeg;base64,${b}">`).join('')}</div>`).join(''));
await sheet.screenshot({ path: `.shots/day-${file}.png`, fullPage: true });
await browser.close();
await server.close();
process.exit(0);
