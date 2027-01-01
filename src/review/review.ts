// A page for a fluent Kannada reader to approve or correct each sentence. The answers stay in their browser until they copy them.
import '@fontsource/baloo-2/latin-600.css';
import '@fontsource/baloo-2/latin-800.css';
import '@fontsource/baloo-tamma-2/kannada-600.css';
import './review.css';
import { $, h } from '../ui/dom';
import { languages } from '../stories/languages';

interface Draft {
  day: number;
  title: string;
  titleEnglish: string;
  scenes: { sentences: { text: string }[]; roman: string; english: string }[];
}
const files = import.meta.glob<Draft>('../../stories/kn/**/day-*.json', { import: 'default', eager: true });
// A draft replaces the older story of the same day, so the reader sees only the newer text.
const byDay = new Map<number, Draft>();
for (const [path, story] of Object.entries(files))
  if (path.includes('/drafts/') || !byDay.has(story.day)) byDay.set(story.day, story);
const stories = [...byDay.values()].sort((a, b) => a.day - b.day);

interface Answer {
  ok?: boolean;
  change?: string;
}
// Change the number when stories are replaced, so that old answers are not shown beside new sentences.
const KEY = 'bolti-kahani-review-kn-2';
let answers: Record<string, Answer | undefined> = {};
try {
  answers = JSON.parse(localStorage.getItem(KEY) ?? '{}') as typeof answers;
} catch {
  /* start afresh */
}
const items: { id: string; text: string }[] = [];
const progress = h('p', { className: 'progress' });
progress.setAttribute('role', 'status');
const changed = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(answers));
  } catch {
    /* the answers still work until the page is closed */
  }
  const done = items.filter((i) => answers[i.id]?.ok || answers[i.id]?.change?.trim()).length;
  progress.textContent = `${done} of ${items.length} answered`;
};

const line = (id: string, text: string): HTMLElement => {
  items.push({ id, text });
  const saved = answers[id] ?? {};
  const good = h('input', { type: 'checkbox', checked: !!saved.ok });
  const change = h('input', {
    type: 'text',
    value: saved.change ?? '',
    placeholder: 'Or type a better version',
    lang: 'kn',
    ariaLabel: `Better version of: ${text}`,
  });
  const keep = () => {
    answers[id] = { ok: good.checked, change: change.value };
    changed();
  };
  good.onchange = () => {
    if (good.checked) change.value = '';
    keep();
  };
  change.oninput = () => {
    if (change.value.trim()) good.checked = false;
    keep();
  };
  return h('li', {}, h('p', { className: 'kannada', lang: 'kn' }, text), h('label', {}, good, ' Good'), change);
};

const page = [
  h('h1', {}, 'Please check these Kannada stories'),
  h(
    'p',
    {},
    'They are short stories for a 6-year-old who is learning to read Kannada aloud. A computer wrote them, so please be strict. Each sentence should be correct, sound natural to a child, and be easy to read.',
  ),
  h(
    'p',
    {},
    'Tick Good, or type a better version. At the end, copy your answers and send them back. Your answers stay on this device until then.',
  ),
  ...stories.map((s) =>
    h(
      'section',
      {},
      h('h2', {}, `Story ${s.day}: ${s.titleEnglish}`),
      h('ul', {}, line(`${s.day}.title`, s.title)),
      ...s.scenes.map((scene, i) =>
        h(
          'div',
          { className: 'scene' },
          h('p', { className: 'english' }, `${i + 1}. ${scene.english}`),
          h('ul', {}, ...scene.sentences.map((x, n) => line(`${s.day}.${i + 1}.${n + 1}`, x.text))),
        ),
      ),
    ),
  ),
  h(
    'section',
    {},
    h('h2', {}, 'Words in the game'),
    h(
      'div',
      { className: 'scene' },
      h('p', { className: 'english' }, 'Said when she finishes a story, like “Bravo!”'),
      h('ul', {}, line('game.praise', languages.kn.praise)),
    ),
    h(
      'div',
      { className: 'scene' },
      h('p', { className: 'english' }, 'The name of the girl in the stories, Uma'),
      h('ul', {}, line('game.name', languages.kn.home)),
    ),
  ),
];
const answersText = (): string =>
  items
    .map(({ id, text }) => {
      const a = answers[id];
      return `${id}\t${text}\t${a?.change?.trim() ? `CHANGE TO: ${a.change.trim()}` : a?.ok ? 'good' : 'not answered'}`;
    })
    .join('\n');
const output = h('textarea', { readOnly: true, hidden: true, rows: 10, ariaLabel: 'Your answers' });
const copy = h(
  'button',
  {
    type: 'button',
    onclick: async () => {
      output.value = answersText();
      try {
        await navigator.clipboard.writeText(output.value);
        copy.textContent = 'Copied. Now paste them into a message.';
      } catch {
        output.hidden = false;
        output.select();
        copy.textContent = 'Copy the text below';
      }
    },
  },
  'Copy my answers',
);
$('review').append(...page, h('footer', {}, progress, copy, output));
changed();
