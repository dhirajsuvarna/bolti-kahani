// Takes pictures of a day's animations, to check them by eye. Run after a build: node tools/film-strip.mjs 1
// For another language, add its code: node tools/film-strip.mjs 1 kn
// The pictures go to .shots/hi-day-01.png: one row for each sentence.
import { readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { preview } from 'vite';
const day = Number(process.argv[2] ?? 1);
const language = process.argv[3] ?? 'hi';
const file = String(day).padStart(2, '0');
const name = `${language}-day-${file}`;
const story = JSON.parse(readFileSync(`stories/${language}/day-${file}.json`, 'utf8'));
// Each day and language has its own port, so that several can run at once.
const port = (language === 'hi' ? 4200 : 4300) + day;
const server = await preview({ preview: { port, strictPort: true } });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 900, height: 480 } });
page.on('pageerror', (e) => console.log('ERROR', e.message));
await page.goto(`http://localhost:${port}/sw.js`);
// Open the day from the parent area, where every day is available.
await page.evaluate(
  (l) =>
    localStorage.setItem(
      'bolti-kahani',
      JSON.stringify({ version: 2, language: l, microphone: true, speech: 'browser', progress: {} }),
    ),
  language,
);
await page.goto(`http://localhost:${port}/`);
await page.click('button:has-text("For parents")');
const [a, b] = (await page.innerText('.gate label')).match(/\d+/g).map(Number);
await page.fill('#sum', String(a + b));
await page.keyboard.press('Enter');
await page.click(`[aria-label="Open day ${day}"]`);
await page.click('#start-by-hand');
const rows = [];
for (const s of story.scenes)
  for (const x of s.sentences) {
    await page.waitForSelector(`#stage .scene:last-child[data-scene="${s.scene}"]`);
    await page.waitForTimeout(450);
    const shots = [];
    const shoot = async () =>
      shots.push((await page.locator('#stage').screenshot({ type: 'jpeg', quality: 60 })).toString('base64'));
    await shoot();
    for (let i = 0; i < x.words.length; i++) await page.keyboard.press('Space');
    for (let i = 0; i < 4; i++) {
      await page.waitForTimeout(i ? 380 : 250);
      await shoot();
    }
    rows.push({ label: `${s.scene}. ${x.animation}`, shots });
    await page.waitForTimeout(500);
  }
const sheet = await browser.newPage({ viewport: { width: 1500, height: 100 } });
await sheet.setContent(
  rows
    .map(
      (r) =>
        `<p style="font:14px sans-serif;margin:2px">${r.label}</p><div style="display:flex;gap:4px">${r.shots.map((b) => `<img width="296" src="data:image/jpeg;base64,${b}">`).join('')}</div>`,
    )
    .join(''),
);
await sheet.screenshot({ path: `.shots/${name}.png`, fullPage: true });
await browser.close();
await server.close();
process.exit(0);
