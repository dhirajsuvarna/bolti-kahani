import { h } from '../dom';
import { canRecognise } from '../listen/recogniser';
import type { Story } from '../story';
import { showScreen } from './screen';

export const showIntro = (story: Story, start: (withMicrophone: boolean) => void, warning = ''): void => {
  const can = canRecognise();
  showScreen('intro',
    h('h1', { lang: 'hi' }, story.title),
    can ? h('button', { className: 'go', type: 'button', id: 'start', ariaLabel: 'Start with the microphone', onclick: () => start(true) }, '▶') : '',
    h('button', { className: 'alt', type: 'button', id: 'start-by-hand', onclick: () => start(false) }, 'Play without the microphone'),
    warning ? h('p', { className: 'note warning', role: 'alert' }, warning) : '',
    h('p', { className: 'note' }, can
      ? 'For parents: choose Allow when the browser asks for the microphone. To recognise words, the browser may send her voice to its online speech service. The recording for her film stays in this window.'
      : 'For parents: this browser cannot recognise speech. Open this page in Chrome, or play without the microphone.'),
    h('p', { className: 'note' }, 'Press ', h('b', {}, 'Space'), ' to fill a word yourself (on a touch screen, use the small ✓ button). Tap the word to hear it.'));
};
