import { h } from '../dom';
import { dayState, type DayState } from '../../app/day-state';
import type { Saved } from '../../saved/progress';
import { useAllCores } from '../../speech/cores';
import type { SpeechService } from '../../speech/service';
import { serviceFor, servicesFor } from '../../speech/services';
import { languages, type Language } from '../../stories/languages';
import { daysIn, type DayEntry } from '../../stories/library';
import { heardTable } from './finish';
import { showScreen } from './screen';

export interface ParentActions {
  home: () => void;
  open: (day: number) => void;
}

/** A small sum, so that a child does not wander in. */
export const showParentGate = (saved: Saved, on: ParentActions): void => {
  const a = 6 + Math.floor(Math.random() * 4);
  const b = 5 + Math.floor(Math.random() * 5);
  const answer = h('input', { type: 'text', inputMode: 'numeric', autocomplete: 'off', id: 'sum', maxLength: 3 });
  const hint = h('p', { className: 'note', role: 'status' });
  const form = h(
    'form',
    {
      className: 'gate',
      onsubmit: (e) => {
        e.preventDefault();
        if (Number(answer.value) === a + b) showParentArea(saved, on);
        else {
          answer.value = '';
          hint.textContent = 'Please try the sum again.';
          answer.focus();
        }
      },
    },
    h('label', { htmlFor: 'sum' }, `For parents: ${a} + ${b} = `),
    answer,
    h('button', { className: 'alt', type: 'submit' }, 'Open'),
  );
  showScreen(
    'parent',
    form,
    hint,
    h('button', { className: 'alt', type: 'button', onclick: on.home }, 'Back to the stories'),
  );
  answer.focus();
};

const NOT_READ: Record<DayState, string> = {
  draft: 'Draft, waiting for a fluent reader to check it. It stays closed on her path until then.',
  still: 'Still pictures for now. The animation is coming later.',
  waiting: 'Not finished yet.',
  ready: 'Not finished yet.',
};

const dayRow = (saved: Saved, { day, title }: DayEntry, open: ParentActions['open']): HTMLElement => {
  const record = saved.day(day);
  const helped = record?.results.filter((r) => r.helped).length ?? 0;
  const state = record
    ? `Finished ${record.finished === 1 ? 'once' : `${record.finished} times`}, last on ${new Date(record.last).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })}. ${helped ? `${helped} ${helped === 1 ? 'word' : 'words'} needed help.` : 'No help needed.'}`
    : NOT_READ[dayState(saved, day)];
  return h(
    'li',
    {},
    h(
      'div',
      { className: 'day' },
      h(
        'div',
        {},
        h('b', {}, `Day ${day}: `),
        h('span', { lang: saved.language }, title),
        h('p', { className: 'state' }, state),
      ),
      h('button', { className: 'alt', type: 'button', ariaLabel: `Open day ${day}`, onclick: () => open(day) }, 'Open'),
    ),
    record ? h('details', {}, h('summary', {}, 'What the microphone heard'), heardTable(record.results)) : '',
  );
};

/** Lets a parent choose who recognises her words. A choice that needs a download starts it at once. */
const speechChoice = (saved: Saved, language: Language): HTMLElement => {
  const state = h('p', { className: 'note', role: 'status' });
  const choose = async (service: SpeechService) => {
    saved.speech = service.id;
    const mine = () => saved.speech === service.id && state.isConnected;
    state.textContent = '';
    try {
      await service.prepare(language, (percent) => {
        if (mine()) state.textContent = `Downloading: ${percent}%`;
      });
      if (mine()) state.textContent = service.leavesDevice ? '' : 'Ready.';
    } catch (e) {
      console.warn(e);
      if (mine()) state.textContent = 'The download did not finish. It will be tried again when a story starts.';
    }
  };
  const chosen = serviceFor(language, saved.speech);
  return h(
    'section',
    {},
    h('h3', {}, 'Speech service'),
    ...servicesFor(language).map((service) =>
      h(
        'label',
        { className: 'switch' },
        h('input', {
          type: 'radio',
          name: 'speech',
          checked: service === chosen,
          disabled: !service.works(),
          onchange: () => void choose(service),
        }),
        h('span', {}, h('b', {}, service.name), h('br'), service.about),
      ),
    ),
    state,
    h('p', {}, h('a', { href: './compare-speech.html' }, 'Compare them with a recording of her')),
  );
};

const showParentArea = (saved: Saved, on: ParentActions): void => {
  const microphone = h('input', {
    type: 'checkbox',
    checked: saved.microphone,
    onchange: () => {
      saved.microphone = microphone.checked;
    },
  });
  const language = languages[saved.language];
  const words = saved.practice;
  const erase = h('div', { className: 'row' });
  const ask = () =>
    erase.replaceChildren(h('button', { className: 'alt', type: 'button', onclick: confirm }, 'Delete everything'));
  const confirm = () =>
    erase.replaceChildren(
      h(
        'p',
        { className: 'note', role: 'alert' },
        'This deletes all progress, practice words and settings on this device, in every language. It cannot be undone.',
      ),
      h(
        'button',
        {
          className: 'alt danger',
          type: 'button',
          onclick: () => {
            saved.deleteEverything();
            on.home();
          },
        },
        'Yes, delete everything',
      ),
      h('button', { className: 'alt', type: 'button', onclick: ask }, 'Keep it'),
    );
  ask();
  // Recognition on the device wants all the cores, and for that the page may have to load again.
  const leave = async () => {
    if (serviceFor(language, saved.speech).leavesDevice || !(await useAllCores())) on.home();
  };
  showScreen(
    'parent',
    h(
      'div',
      { className: 'panel' },
      h(
        'div',
        { className: 'day' },
        h('h2', {}, 'Parent area'),
        h('button', { className: 'alt', type: 'button', onclick: leave }, 'Back to the stories'),
      ),
      h(
        'section',
        {},
        h('h3', {}, `${language.english} practice words`),
        words.length
          ? h('div', { className: 'chips', lang: language.code }, ...words.map((w) => h('span', {}, w.word)))
          : h('p', {}, 'None yet. Words that need help in a story are kept here.'),
        words.length
          ? h(
              'p',
              {},
              'A few of these come before the next new story. A word leaves the list when she reads it by herself.',
            )
          : '',
      ),
      h(
        'section',
        {},
        h('h3', {}, 'Microphone'),
        h(
          'label',
          { className: 'switch' },
          microphone,
          ' Listen to her reading. When this is off, you fill each word with Space or ✓.',
        ),
      ),
      speechChoice(saved, language),
      h(
        'section',
        {},
        h('h3', {}, `${language.english} stories`),
        h('p', {}, 'You can open any day here, even before the earlier ones are finished.'),
        h('ul', { className: 'days' }, ...daysIn(saved.language).map((d) => dayRow(saved, d, on.open))),
      ),
      h(
        'section',
        {},
        h('h3', {}, 'Saved on this device'),
        h(
          'p',
          {},
          'Progress, practice words and what the microphone heard are kept only in this browser. Her film is gone when you leave the story, unless you save it.',
        ),
        erase,
      ),
    ),
  );
};
