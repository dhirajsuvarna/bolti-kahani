// Draws docs/architecture.md from the code: which parts there are, and which part uses which.
//   node tools/draw-architecture.mjs            draws it again
//   node tools/draw-architecture.mjs --check    only says whether it is up to date
//   node tools/draw-architecture.mjs --from X   reads the code from folder X. The commit hook uses this
import { existsSync, globSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, posix } from 'node:path';

const OUT = 'docs/architecture.md';
const args = process.argv.slice(2);
const root = args.includes('--from') ? args[args.indexOf('--from') + 1] : '.';
const read = (path) => readFileSync(join(root, path), 'utf8');
const folders = (path) =>
  readdirSync(join(root, path), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

// What each folder in src/ is, in plain words. A folder that is missing here is drawn with its name only.
const ABOUT = {
  app: 'App and session<br/>runs the day, joins everything',
  compare: 'Speech comparison<br/>one recording, every service',
  film: 'Her film<br/>replays her story',
  reading: 'Reading rules<br/>match, then help',
  review: 'Kannada reader page<br/>checks the story text',
  saved: 'Saved progress<br/>and settings',
  speech: 'Speech<br/>microphone, spoken help',
  stage: 'Stage<br/>moves the scene',
  stories: 'Story loader<br/>and language settings',
  ui: 'Screens<br/>what she sees',
};
const LANGUAGES = { hi: 'Hindi', kn: 'Kannada' };

const arrows = new Set();
const arrow = (from, to) => from !== to && arrows.add(`  ${from} --> ${to}`);
/** The part a file belongs to. A file directly in src/ starts the game, so it counts as the app; small helpers do not count. */
const partOf = (file) => {
  const [top, name, ...rest] = file.split('/');
  if (top === 'art') return 'art';
  if (top !== 'src') return null;
  if (rest.length) return name;
  return name.startsWith('main') ? 'app' : null;
};

// Arrows between parts, from the imports. "import type" is left out, because nothing runs through it.
const IMPORT = /^(?:import|export)\s+(?!type\b)(?:[^;'"]*?\sfrom\s+)?'(\.[^']+)'/gm;
const files = globSync('src/**/*.ts', { cwd: root }).map((f) => f.replaceAll('\\', '/'));
for (const file of files) {
  const code = read(file);
  const from = partOf(file);
  if (!from) continue;
  for (const [, path] of code.matchAll(IMPORT)) {
    const to = path.endsWith('.css') ? null : partOf(posix.join(posix.dirname(file), path));
    if (to) arrow(from, to);
  }
  if (/\blocalStorage\b|\bcaches\.open\b/.test(code)) arrow(from, 'storage');
}
arrow('stories', 'storyFiles');
arrow('stories', 'art');

// The web pages, and the part that each one starts.
const pages = globSync('*.html', { cwd: root }).sort();
pages.forEach((page, i) => {
  const script = read(page).match(/<script type="module" src="\/([^"]+)"/)?.[1];
  const to = script && partOf(script);
  if (to) arrow(`page${i}`, to);
});

// The speech services, from the list in services.ts.
const LIST = 'src/speech/services.ts';
const list = read(LIST);
const names = list.match(/const services[^=]*=\s*\[([^\]]*)\]/)?.[1].match(/\w+/g);
if (!names) throw new Error(`Cannot find the list of services in ${LIST}`);
const services = names.map((name) => {
  const path = list.match(new RegExp(`import \\{[^}]*\\b${name}\\b[^}]*\\} from '([^']+)'`))?.[1];
  const code = path && read(`${posix.join('src/speech', path)}.ts`);
  const title = code?.match(/^\s*name: '([^']+)'/m)?.[1];
  const leaves = code?.match(/^\s*leavesDevice: (true|false)/m)?.[1];
  if (!title || !leaves) throw new Error(`Cannot read the name and leavesDevice of ${name}, listed in ${LIST}`);
  arrow('speech', `service_${name}`);
  if (leaves === 'true') arrow(`service_${name}`, 'outside');
  return { id: `service_${name}`, title };
});

const online = services.some((s) => arrows.has(`  ${s.id} --> outside`));
const languages = folders('stories').map((l) => LANGUAGES[l] ?? l);
const boxes = new Map([
  ...pages.map((page, i) => [`page${i}`, `(["${page}"])`]),
  ...folders('src').map((f) => [f, `["${ABOUT[f] ?? f}"]`]),
  ...services.map((s) => [s.id, `["${s.title}"]:::speech`]),
  ['storyFiles', `["Story files<br/>${languages.join(', ')}"]`],
  ['art', '["Drawings<br/>characters and scenes"]'],
  ['storage', '[("Browser storage")]'],
  ['outside', '["Online speech service<br/>her voice may go here"]:::outside'],
]);

// The game is everything that index.html leads to. The pages for adults get a diagram of their own.
const pairs = [...arrows].sort().map((a) => a.trim().split(' --> '));
const game = new Set([`page${pages.indexOf('index.html')}`]);
for (const id of game) for (const [from, to] of pairs) if (from === id) game.add(to);
const draw = (chosen) => {
  const used = new Set(chosen.flat());
  const line = ([id, label]) => `    ${id}${label}`;
  const shown = [...boxes].filter(([id]) => used.has(id));
  return [
    '```mermaid',
    "%%{init: {'theme': 'neutral'}}%%",
    'flowchart TD',
    '  subgraph device["Inside the browser, on the device"]',
    ...shown.filter(([id]) => id !== 'outside').map(line),
    '  end',
    ...shown.filter(([id]) => id === 'outside').map(line),
    ...chosen.map(([from, to]) => `  ${from} --> ${to}`),
    '  classDef speech fill:#CECBF6,stroke:#534AB7,color:#26215C',
    '  classDef outside fill:#F5C4B3,stroke:#993C1D,color:#4A1B0C',
    '```',
  ].join('\n');
};

const page = `<!-- Made by tools/draw-architecture.mjs. Do not edit: it is written again at every commit. -->

# How the game is built

## The game

${draw(pairs.filter(([from]) => game.has(from)))}

An arrow means "uses". Purple boxes are the speech services, which can be swapped. ${online ? 'The orange box is where her voice may be sent while she reads.' : 'None of them sends her voice anywhere.'}

## The pages for adults

They use the same parts as the game.

${draw(pairs.filter(([from]) => !game.has(from)))}

## Where it runs

\`CLAUDE.md\` says which folder holds each part. The pages are plain files: there is no server of our own, no account and no database. GitHub checks every push to \`main\` and then publishes the files with GitHub Pages.
`;

const before = existsSync(OUT) ? readFileSync(OUT, 'utf8').replaceAll('\r\n', '\n') : '';
if (before === page) console.log('The architecture diagram is up to date.');
else if (args.includes('--check')) {
  console.log(`${OUT} does not match the code. Run: npm run architecture`);
  process.exit(1);
} else {
  writeFileSync(OUT, page);
  console.log(`Drew ${OUT} again, because the architecture changed.`);
}
