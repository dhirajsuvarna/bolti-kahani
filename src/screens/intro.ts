import { h } from '../dom';
import { canRecognise } from '../listen/recogniser';
import { say } from '../listen/say';
import { artUrl, type Story } from '../story';
import { microphoneAllowed } from '../store';
import { showScreen } from './screen';

export interface IntroActions { start: (withMicrophone: boolean, practise: boolean) => void; home: () => void }

export const showIntro = (story: Story, practice: string[], { start, home }: IntroActions, warning = ''): void => {
  const can = canRecognise() && microphoneAllowed();
  const first = h('input', { type: 'checkbox', checked: true });
  const begin = (withMicrophone: boolean) => start(withMicrophone, practice.length > 0 && first.checked);
  showScreen('intro',
    h('h1', { lang: 'hi' }, story.title),
    h('div', { className: 'pictures', lang: 'hi' }, ...story.pictureWords.map(({ word, icon }) =>
      h('button', { type: 'button', className: 'picture', onclick: () => void say(word) }, h('img', { src: artUrl(icon), alt: '' }), word))),
    practice.length ? h('label', { className: 'switch' }, first, ' First practise: ', h('span', { lang: 'hi' }, practice.join(', '))) : '',
    can ? h('button', { className: 'go', type: 'button', id: 'start', ariaLabel: 'Start with the microphone', onclick: () => begin(true) }, '▶') : '',
    h('div', { className: 'row' },
      h('button', { className: 'alt', type: 'button', id: 'start-by-hand', onclick: () => begin(false) }, 'Play without the microphone'),
      h('button', { className: 'alt', type: 'button', onclick: home }, 'All stories')),
    warning ? h('p', { className: 'note warning', role: 'alert' }, warning) : '',
    h('p', { className: 'note' }, can
      ? 'For parents: choose Allow when the browser asks for the microphone. To recognise words, the browser may send her voice to its online speech service. The recording for her film stays in this window.'
      : canRecognise() ? 'For parents: the microphone is switched off in the parent area.' : 'For parents: this browser cannot recognise speech. Open this page in Chrome, or play without the microphone.'),
    h('p', { className: 'note' }, 'Press ', h('b', {}, 'Space'), ' to fill a word yourself (on a touch screen, use the small ✓ button). Tap a word to hear it.'));
};
