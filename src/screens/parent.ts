import { h } from '../dom';
import { isAnimated } from '../stage/choreography';
import { allowMicrophone, dayRecord, deleteEverything, language, microphoneAllowed, practiceWords } from '../store';
import { days, isChecked } from '../story';
import { heardTable } from './finish';
import { showScreen } from './screen';

export interface ParentActions { home: () => void; open: (day: number) => void }

/** A small sum, so that a child does not wander in. */
export const showParentGate = (on: ParentActions): void => {
  const a = 6 + Math.floor(Math.random() * 4);
  const b = 5 + Math.floor(Math.random() * 5);
  const answer = h('input', { type: 'text', inputMode: 'numeric', autocomplete: 'off', id: 'sum', maxLength: 3 });
  const hint = h('p', { className: 'note', role: 'status' });
  const form = h('form', { className: 'gate', onsubmit: (e) => {
    e.preventDefault();
    if (Number(answer.value) === a + b) showParentArea(on);
    else { answer.value = ''; hint.textContent = 'Please try the sum again.'; answer.focus(); }
  } }, h('label', { htmlFor: 'sum' }, `For parents: ${a} + ${b} = `), answer, h('button', { className: 'alt', type: 'submit' }, 'Open'));
  showScreen('parent', form, hint, h('button', { className: 'alt', type: 'button', onclick: on.home }, 'Back to the stories'));
  answer.focus();
};

const dayRow = (day: number, title: string, open: ParentActions['open']): HTMLElement => {
  const record = dayRecord(day);
  const helped = record?.results.filter((r) => r.helped).length ?? 0;
  const state = record
    ? `Finished ${record.finished === 1 ? 'once' : `${record.finished} times`}, last on ${new Date(record.last).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })}. ${helped ? `${helped} ${helped === 1 ? 'word' : 'words'} needed help.` : 'No help needed.'}`
    : !isChecked(day) ? 'Draft, waiting for a fluent reader to check it. It stays closed on her path until then.'
    : isAnimated(day) ? 'Not finished yet.' : 'Still pictures for now. The animation is coming later.';
  return h('li', {},
    h('div', { className: 'day' },
      h('div', {}, h('b', {}, `Day ${day}: `), h('span', { lang: language().code }, title), h('p', { className: 'state' }, state)),
      h('button', { className: 'alt', type: 'button', ariaLabel: `Open day ${day}`, onclick: () => open(day) }, 'Open')),
    record ? h('details', {}, h('summary', {}, 'What the microphone heard'), heardTable(record.results)) : '');
};

const showParentArea = (on: ParentActions): void => {
  const microphone = h('input', { type: 'checkbox', checked: microphoneAllowed(), onchange: () => allowMicrophone(microphone.checked) });
  const words = practiceWords();
  const erase = h('div', { className: 'row' });
  const ask = () => erase.replaceChildren(h('button', { className: 'alt', type: 'button', onclick: confirm }, 'Delete everything'));
  const confirm = () => erase.replaceChildren(
    h('p', { className: 'note', role: 'alert' }, 'This deletes all progress, practice words and settings on this device, in every language. It cannot be undone.'),
    h('button', { className: 'alt danger', type: 'button', onclick: () => { deleteEverything(); on.home(); } }, 'Yes, delete everything'),
    h('button', { className: 'alt', type: 'button', onclick: ask }, 'Keep it'));
  ask();
  showScreen('parent',
    h('div', { className: 'panel' },
      h('div', { className: 'day' }, h('h2', {}, 'Parent area'), h('button', { className: 'alt', type: 'button', onclick: on.home }, 'Back to the stories')),
      h('section', {}, h('h3', {}, `${language().english} practice words`),
        words.length ? h('div', { className: 'chips', lang: language().code }, ...words.map((w) => h('span', {}, w.word))) : h('p', {}, 'None yet. Words that need help in a story are kept here.'),
        words.length ? h('p', {}, 'A few of these come before the next new story. A word leaves the list when she reads it by herself.') : ''),
      h('section', {}, h('h3', {}, 'Microphone'),
        h('label', { className: 'switch' }, microphone, ' Listen to her reading. When this is off, you fill each word with Space or ✓.')),
      h('section', {}, h('h3', {}, `${language().english} stories`), h('p', {}, 'You can open any day here, even before the earlier ones are finished.'),
        h('ul', { className: 'days' }, ...days().map((d) => dayRow(d.day, d.title, on.open)))),
      h('section', {}, h('h3', {}, 'Saved on this device'), h('p', {}, 'Progress, practice words and what the microphone heard are kept only in this browser. Her film is gone when you leave the story, unless you save it.'), erase)));
};
