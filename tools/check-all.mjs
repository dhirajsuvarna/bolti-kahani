// Runs every check. Those that do not depend on each other run at the same time. Run: npm run check
import { spawn } from 'node:child_process';
const run = (name) =>
  new Promise((done) => {
    const start = Date.now();
    let out = '';
    const p = spawn('npm', ['run', '--silent', name], { shell: true });
    p.stdout.on('data', (d) => (out += d));
    p.stderr.on('data', (d) => (out += d));
    p.on('close', (code) => {
      console.log(`${code ? 'FAILED' : 'passed'}  ${name}  (${((Date.now() - start) / 1000).toFixed(1)}s)`);
      if (code) console.log(out);
      done(code === 0);
    });
  });
const first = await Promise.all(
  ['stories', 'content', 'architecture:check', 'types', 'format', 'test', 'build'].map(run),
);
const ok = first.every(Boolean) && (await run('e2e'));
console.log(ok ? 'Everything passed.' : 'Something needs fixing.');
process.exit(ok ? 0 : 1);
