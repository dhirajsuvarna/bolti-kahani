import { h } from '../dom';
import { isAnimated } from '../stage/choreography';
import { languages, type LanguageCode } from '../languages';
import { isFinished, isOpen, language } from '../store';
import { artUrl, days, isChecked, storyOf } from '../story';
import { showScreen } from './screen';

/** The path through all the days. Titles stay hidden until a day opens, since they use letters she has not met yet. */
export const showHome = (open: (day: number) => void, parents: () => void, choose: (code: LanguageCode) => void): void => {
  const isReady = (day: number) => isAnimated(day) && isChecked(day);
  const next = days().find((d) => isOpen(d.day) && !isFinished(d.day) && isReady(d.day))?.day;
  const stops = days().map(({ day, title }) => {
    const ready = isOpen(day) && isReady(day);
    const done = isFinished(day);
    const look = storyOf(day);
    const button = h('button', {
      type: 'button', className: `stop${done ? ' finished' : ''}${day === next ? ' next' : ''}`, disabled: !ready, onclick: () => open(day),
      ariaLabel: `Day ${day}${ready ? '' : isReady(day) ? ', opens after the day before' : ', coming later'}${done ? ', finished' : ''}`,
    },
    h('span', { className: 'cover' }, h('img', { src: artUrl(look.cover), alt: '', loading: 'lazy' })),
    h('span', { className: 'number' }, done ? '★' : String(day)));
    button.style.setProperty('--colour', look.color);
    return h('li', {}, button, h('span', { className: 'title', lang: language().code }, ready ? title : ''));
  });
  const choices = Object.values(languages).map((l) => {
    const b = h('button', { className: 'alt', type: 'button', lang: l.code, title: l.english, onclick: () => choose(l.code) }, l.name);
    b.setAttribute('aria-pressed', String(l.code === language().code));
    return b;
  });
  showScreen('home', h('div', { className: 'row languages' }, ...choices), h('h1', { lang: language().code }, language().home), h('ol', { className: 'path' }, ...stops), days().every((d) => !isReady(d.day)) ? h('p', { className: 'note' }, `For parents: the ${language().english} stories are drafts until a fluent reader has checked them. You can try them from the parent area.`) : '',
    h('button', { className: 'alt', type: 'button', onclick: parents }, 'For parents'));
};
