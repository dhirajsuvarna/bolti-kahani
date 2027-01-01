// Fetches TinyASR, the speech recognition that runs on the device, into public/tinyasr/. Files already there are kept.
// It runs by itself before `npm run dev` and `npm run build`. The files are large, so they are not in git.
// To move to another version: change the commit here, the fingerprints, and FOLDER in src/speech/tinyasr/files.ts.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';

const COMMIT = '388ffb2eb7d3ba39d9c6b39272f2d6a47b1dc454';
const folder = `public/tinyasr/${COMMIT.slice(0, 7)}`;
/** Our name, their name, and the fingerprint (SHA-256) that the file must have. */
const files = [
  ['one-core.wasm', 'web/tinyasr.wasm', 'feaf674f85b66ff80243397f3c10f103d5eef92ffae277490601ea45af2eb0e7'],
  [
    'one-core-fast.wasm',
    'web/tinyasr-relaxed.wasm',
    '02f5b68c069a71596817992adfdfeb1657e979b39fdb9463c48ecbef7acf1e1d',
  ],
  ['cores.wasm', 'web/tinyasr-mt.wasm', '80207fee72bef4b7302531f47707c33529e33c2d49f2e6cb9b9f227e8c91676e'],
  [
    'cores-fast.wasm',
    'web/tinyasr-mt-relaxed.wasm',
    'a129bb4e1eb5beabd3bdf544fc0491c7d3231d2f01aad5d1273eeb960dc4923f',
  ],
  ['hi-mr-ur.bin', 'models/hi-mr-ur.tzf.gz', '5f537351717b1770462a9d5b5c073e02a8f861b7610afcf517f7b7127cff3840'],
  ['ta-te-kn-ml.bin', 'models/ta-te-kn-ml.tzf.gz', '650a602c38c3472f0edc7aed79419fa059dc1b8887dc2e49e2333503add04853'],
  ['voice.bin', 'models/silero_vad.onnx.gz', '4f4fd094f7d05a852d037c5c190c91fd2c0b87047f4f788da63ad7322e7fbc13'],
  ['LICENSE.txt', 'LICENSE', 'cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30'],
];
const fingerprint = (bytes) => createHash('sha256').update(bytes).digest('hex');

mkdirSync(folder, { recursive: true });
await Promise.all(
  files.map(async ([name, from, expected]) => {
    const to = `${folder}/${name}`;
    if (existsSync(to) && fingerprint(readFileSync(to)) === expected) return;
    console.log(`Fetching ${name}`);
    const answer = await fetch(`https://raw.githubusercontent.com/dkaraush/tinyasr/${COMMIT}/${from}`);
    if (!answer.ok) throw new Error(`${from}: ${answer.status}`);
    const bytes = Buffer.from(await answer.arrayBuffer());
    if (fingerprint(bytes) !== expected) throw new Error(`${from} is not the file we checked`);
    writeFileSync(`${to}.part`, bytes);
    renameSync(`${to}.part`, to);
  }),
);
