import { h } from '../dom';
import { filmAsWav, type Film } from '../../film/make-film';
import type { WordResult } from '../../reading/reader';
import type { Language } from '../../stories/languages';
import type { Story } from '../../stories/library';
import { showScreen } from './screen';

const FILLED: Record<WordResult['filledBy'], string> = { voice: 'her voice', key: 'a parent', help: 'help', '': '' };

export const heardTable = (results: WordResult[]): HTMLElement => {
  const table = h(
    'table',
    {},
    h('tr', {}, ...['Word', 'Filled by', 'Heard instead'].map((t) => h('th', {}, t))),
    ...results.map((r) =>
      h('tr', {}, h('td', {}, r.word), h('td', {}, FILLED[r.filledBy]), h('td', {}, r.heard.join(' / '))),
    ),
  );
  const copy = h(
    'button',
    {
      className: 'alt',
      type: 'button',
      onclick: async () => {
        const text = [...table.rows].map((r) => [...r.cells].map((c) => c.textContent).join('\t')).join('\n');
        try {
          await navigator.clipboard.writeText(text);
          copy.textContent = 'Copied';
        } catch {
          copy.textContent = 'Select the list and press Ctrl+C';
        }
      },
    },
    'Copy this list',
  );
  return h('div', {}, table, h('p', {}, copy));
};

const saveFilm = (film: Film, day: number): void => {
  const a = h('a', {
    href: URL.createObjectURL(filmAsWav(film)),
    download: `day-${String(day).padStart(2, '0')}-her-voice.wav`,
  });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
};

export interface FinishActions {
  watch: () => void;
  again: () => void;
  home: () => void;
  next?: () => void;
}

export const showFinish = (
  language: Language,
  story: Story,
  results: WordResult[],
  film: Film | null,
  on: FinishActions,
): void => {
  const hard = [...new Set(results.filter((r) => r.helped).map((r) => r.word))];
  showScreen(
    'finish',
    h('h1', { lang: language.code }, language.praise),
    film ? h('button', { className: 'go', type: 'button', onclick: on.watch }, '▶ Watch her film') : '',
    on.next ? h('button', { className: 'go', type: 'button', ariaLabel: 'Next story', onclick: on.next }, '→') : '',
    h(
      'div',
      { className: 'row' },
      h('button', { className: 'alt', type: 'button', onclick: on.home }, 'All stories'),
      h('button', { className: 'alt', type: 'button', onclick: on.again }, 'Read the story again'),
      film &&
        h(
          'button',
          { className: 'alt', type: 'button', onclick: () => saveFilm(film, story.day) },
          'Save her voice (.wav)',
        ),
    ),
    hard.length
      ? h(
          'div',
          { className: 'practise' },
          h('p', { className: 'note' }, 'Words to practise together:'),
          h('div', { className: 'chips', lang: language.code }, ...hard.map((w) => h('span', {}, w))),
        )
      : '',
    h('p', { className: 'note' }, h('b', {}, 'Ask her: '), story.parentQuestion),
    h('details', {}, h('summary', {}, 'For parents: what the microphone heard'), heardTable(results)),
  );
};
