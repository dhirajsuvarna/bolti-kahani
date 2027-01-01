import { h } from '../dom';
import { say } from '../../speech/say';
import type { SpeechService } from '../../speech/service';
import type { Language } from '../../stories/languages';
import { artUrl, type Story } from '../../stories/library';
import { showScreen } from './screen';

export interface Choice {
  withMicrophone: boolean;
  practise: boolean;
}
export interface IntroActions {
  start: (choice: Choice) => void;
  home: () => void;
}
export interface IntroDetails {
  story: Story;
  language: Language;
  practice: string[];
  microphone: boolean;
  service: SpeechService;
  warning?: string;
}

export const showIntro = (
  { story, language, practice, microphone, service, warning }: IntroDetails,
  { start, home }: IntroActions,
): void => {
  const can = service.works() && microphone;
  const first = h('input', { type: 'checkbox', checked: true });
  const begin = (withMicrophone: boolean) => start({ withMicrophone, practise: practice.length > 0 && first.checked });
  showScreen(
    'intro',
    h('h1', { lang: language.code }, story.title),
    h(
      'div',
      { className: 'pictures', lang: language.code },
      ...story.pictureWords.map(({ word, icon }) => {
        const card = [h('img', { src: artUrl(icon), alt: '' }), word];
        return language.voice
          ? h('button', { type: 'button', className: 'picture', onclick: () => void say(word) }, ...card)
          : h('div', { className: 'picture' }, ...card);
      }),
    ),
    practice.length
      ? h(
          'label',
          { className: 'switch' },
          first,
          ' First practise: ',
          h('span', { lang: language.code }, practice.join(', ')),
        )
      : '',
    can
      ? h(
          'button',
          {
            className: 'go',
            type: 'button',
            id: 'start',
            ariaLabel: 'Start with the microphone',
            onclick: () => begin(true),
          },
          '▶',
        )
      : '',
    h(
      'div',
      { className: 'row' },
      h(
        'button',
        { className: 'alt', type: 'button', id: 'start-by-hand', onclick: () => begin(false) },
        'Play without the microphone',
      ),
      h('button', { className: 'alt', type: 'button', onclick: home }, 'All stories'),
    ),
    story.checked === false
      ? h(
          'p',
          { className: 'note warning' },
          `Draft for parents: a fluent ${language.english} reader has not checked this story yet.`,
        )
      : '',
    warning ? h('p', { className: 'note warning', role: 'alert' }, warning) : '',
    h(
      'p',
      { className: 'note' },
      can
        ? `For parents: choose Allow when the browser asks for the microphone. ${service.leavesDevice ? 'To recognise words, the browser may send her voice to its online speech service.' : 'Her words are recognised on this device, and her voice is not sent anywhere.'} ${service.download ?? ''} The recording for her film stays in this window.`
        : service.works()
          ? 'For parents: the microphone is switched off in the parent area.'
          : 'For parents: this browser cannot recognise speech. Open this page in Chrome, or play without the microphone.',
    ),
    h(
      'p',
      { className: 'note' },
      'Press ',
      h('b', {}, 'Space'),
      ' to fill a word yourself (on a touch screen, use the small ✓ button). ' +
        (language.voice
          ? 'Tap a word to hear it.'
          : 'There is no spoken help in this language yet. When a word is hard, the game asks you to say it.'),
    ),
  );
};
