import { h } from '../dom';
import { isAnimated } from '../stage/choreography';
import { isFinished, isOpen } from '../store';
import { artUrl, days, storyOf } from '../story';
import { showScreen } from './screen';

/** The path through all the days. Titles stay hidden until a day opens, since they use letters she has not met yet. */
export const showHome = (open: (day: number) => void, parents: () => void): void => {
  const next = days.find((d) => isOpen(d.day) && !isFinished(d.day) && isAnimated(d.day))?.day;
  const stops = days.map(({ day, title }) => {
    const ready = isOpen(day) && isAnimated(day);
    const done = isFinished(day);
    const look = storyOf(day);
    const button = h('button', {
      type: 'button', className: `stop${done ? ' finished' : ''}${day === next ? ' next' : ''}`, disabled: !ready, onclick: () => open(day),
      ariaLabel: `Day ${day}${ready ? '' : isAnimated(day) ? ', opens after the day before' : ', coming later'}${done ? ', finished' : ''}`,
    },
    h('span', { className: 'cover' }, h('img', { src: artUrl(look.cover), alt: '', loading: 'lazy' })),
    h('span', { className: 'number' }, done ? '★' : String(day)));
    button.style.setProperty('--colour', look.color);
    return h('li', {}, button, h('span', { className: 'title', lang: 'hi' }, ready ? title : ''));
  });
  showScreen('home', h('h1', { lang: 'hi' }, 'उमा'), h('ol', { className: 'path' }, ...stops), h('button', { className: 'alt', type: 'button', onclick: parents }, 'For parents'));
};
