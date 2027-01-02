// Checks the tests themselves: breaks the game in one small way at a time, in a copy, and lists the breaks that the logic
// tests do not notice. Takes about a minute. Run: npm run test:strength
import { spawn } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

// Each entry: file, the code to replace, what to put there, and what that breaks.
const breaks = JSON.parse(readFileSync('tests/breaks.json', 'utf8'));
const LANES = 4;
const folder = '.test-strength';

const passes = (dir) =>
  new Promise((done) => {
    const p = spawn('npx', ['vitest', 'run', '--root', dir, '--bail', '1', '--testTimeout', '4000'], {
      shell: true,
      stdio: 'ignore',
    });
    p.on('close', (code) => done(code === 0));
  });

let missed = 0;
const lane = async (n) => {
  const dir = `${folder}/${n}`;
  mkdirSync(dir, { recursive: true });
  for (const part of ['src', 'stories', 'art', 'tools', 'tests', 'vite.config.ts', 'package.json', 'tsconfig.json'])
    cpSync(part, `${dir}/${part}`, { recursive: true });
  if (n === 0 && !(await passes(dir))) throw new Error('The tests fail before anything is broken. Fix them first.');
  for (const [file, from, to, what] of breaks.filter((_, i) => i % LANES === n)) {
    const code = readFileSync(file, 'utf8');
    if (!code.includes(from)) {
      missed++;
      console.log(`OUT OF DATE  ${what} (the code in tests/breaks.json is no longer in ${file})`);
      continue;
    }
    writeFileSync(
      `${dir}/${file}`,
      code.replace(from, () => to),
    );
    const unnoticed = await passes(dir);
    writeFileSync(`${dir}/${file}`, code);
    if (unnoticed) missed++;
    console.log(`${unnoticed ? 'MISSED' : 'caught'}  ${what}`);
  }
};
rmSync(folder, { recursive: true, force: true });
try {
  await Promise.all(Array.from({ length: LANES }, (_, n) => lane(n)));
} finally {
  rmSync(folder, { recursive: true, force: true });
}
console.log(`${breaks.length - missed} of ${breaks.length} breaks noticed.`);
process.exit(missed ? 1 : 0);
