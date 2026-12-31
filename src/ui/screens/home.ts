import { dayState, isPlayable, type DayState } from '../../app/day-state';
import type { Saved } from '../../saved/progress';
import { languages, type LanguageCode } from '../../stories/languages';
import { artUrl, daysIn, storyOf, type DayEntry } from '../../stories/library';
import { h } from '../dom';
import { showScreen } from './screen';

export interface HomeActions {
  open: (day: number) => void;
  parents: () => void;
  choose: (language: LanguageCode) => void;
}

const SPOKEN: Record<DayState, string> = {
  ready: '',
  waiting: ', opens after the day before',
  still: ', coming later',
  draft: ', coming later',
};

/** One day on the path. Its title stays hidden until it opens, since it may use letters she has not met yet. */
const dayStop = (saved: Saved, { day, title }: DayEntry, isNext: boolean, open: HomeActions['open']): HTMLElement => {
  const state = dayState(saved, day);
  const done = saved.isFinished(day);
  const { cover, color } = storyOf(saved.language, day);
  const button = h(
    'button',
    {
      type: 'button',
      className: ['stop', done && 'finished', isNext && 'next'].filter(Boolean).join(' '),
      disabled: state !== 'ready',
      onclick: () => open(day),
      ariaLabel: `Day ${day}${SPOKEN[state]}${done ? ', finished' : ''}`,
    },
    h('span', { className: 'cover' }, h('img', { src: artUrl(cover), alt: '', loading: 'lazy' })),
    h('span', { className: 'number' }, done ? '★' : String(day)),
  );
  button.style.setProperty('--colour', color);
  return h('li', {}, button, h('span', { className: 'title', lang: saved.language }, state === 'ready' ? title : ''));
};

const languageButton = (code: LanguageCode, chosen: boolean, choose: HomeActions['choose']): HTMLElement => {
  const { name, english } = languages[code];
  const button = h(
    'button',
    { className: 'alt', type: 'button', lang: code, title: english, onclick: () => choose(code) },
    name,
  );
  button.setAttribute('aria-pressed', String(chosen));
  return button;
};

export const showHome = (saved: Saved, { open, parents, choose }: HomeActions): void => {
  const { code, english, home } = languages[saved.language];
  const days = daysIn(code);
  const next = days.find(({ day }) => dayState(saved, day) === 'ready' && !saved.isFinished(day));
  const nothingYet = !days.some(({ day }) => isPlayable(code, day));
  showScreen(
    'home',
    h(
      'div',
      { className: 'row languages' },
      ...Object.values(languages).map((l) => languageButton(l.code, l.code === code, choose)),
    ),
    h('h1', { lang: code }, home),
    h('ol', { className: 'path' }, ...days.map((d) => dayStop(saved, d, d === next, open))),
    nothingYet
      ? h(
          'p',
          { className: 'note' },
          `For parents: the ${english} stories are drafts until a fluent reader has checked them. You can try them from the parent area.`,
        )
      : '',
    h('button', { className: 'alt', type: 'button', onclick: parents }, 'For parents'),
  );
};
