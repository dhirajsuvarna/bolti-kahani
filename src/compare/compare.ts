// A page for parents: record her once, and see how well each speech service understands the same recording.
import '@fontsource/baloo-2/devanagari-600.css';
import '@fontsource/baloo-2/latin-600.css';
import '@fontsource/baloo-2/latin-800.css';
import '@fontsource/baloo-tamma-2/kannada-600.css';
import '../review/review.css';
import './compare.css';
import { Saved } from '../saved/progress';
import { useAllCores } from '../speech/cores';
import type { Problem } from '../speech/recogniser';
import { Recorder } from '../speech/recorder';
import type { SpeechService } from '../speech/service';
import { servicesFor } from '../speech/services';
import { languages, type Language, type LanguageCode } from '../stories/languages';
import { daysIn, storyOf } from '../stories/library';
import { wordsOf, type Word } from '../stories/words';
import { $, h } from '../ui/dom';
import { listenTo, play, soundOf, type Heard, type Sound } from './trial';
import { totalsOf } from './totals';

const PROBLEMS: Record<Problem, string> = {
  unsupported: 'This browser cannot give it a recording.',
  blocked: 'The browser did not let it listen.',
  offline: 'It did not answer. Check the internet.',
  silent: 'No words came back.',
  stopped: 'It stopped working.',
};

interface Line {
  words: Word[];
  misread: boolean[];
  sound?: Sound;
  /** By service. */
  heard: Map<string, Heard>;
  show(): void;
}

const recorder = new Recorder();
let recording: Line | null = null;
let lines: Line[] = [];
let used = new Set<string>();
const status = h('p', { className: 'progress' });
status.setAttribute('role', 'status');
const main = h('div');

// Recordings are compared one after another, so that the services do not slow each other down.
let queue: Promise<void> = Promise.resolve();
const compare = (line: Line, language: Language): void => {
  const { sound } = line;
  for (const service of servicesFor(language).filter((s) => used.has(s.id)))
    queue = queue.then(async () => {
      // She may have been recorded again, or another language chosen, since this was asked for.
      if (!sound || line.sound !== sound || !lines.includes(line)) return;
      try {
        status.textContent = `${service.name}: getting ready`;
        await service.prepare(language, (percent) => {
          status.textContent = `${service.name}: downloading, ${percent}%`;
        });
        status.textContent = `${service.name}: listening to the recording`;
        const heard = await listenTo(sound, service.recogniser(language, true), line.words);
        if (line.sound === sound) line.heard.set(service.id, heard);
      } catch (e) {
        console.warn(e);
        const nothing = { text: '', words: line.words.map(() => false), wait: null, problem: 'stopped' } as const;
        if (line.sound === sound) line.heard.set(service.id, nothing);
      }
      status.textContent = '';
      line.show();
      showTotals(language);
    });
};

const seconds = (s: number | null) => (s === null ? '–' : `${s.toFixed(1)} s`);

const makeLine = (words: Word[], language: Language): { line: Line; element: HTMLElement } => {
  const results = h('div', { className: 'results' });
  const message = h('p', { className: 'english' });
  message.setAttribute('role', 'alert');
  const record = h('button', { type: 'button' }, 'Record');
  const listen = h('button', { type: 'button', className: 'quiet', hidden: true }, 'Play it');
  const line: Line = {
    words,
    misread: words.map(() => false),
    heard: new Map(),
    show: () => {
      listen.hidden = !line.sound;
      record.textContent = recording === line ? 'Stop' : line.sound ? 'Record again' : 'Record';
      results.replaceChildren(
        ...servicesFor(language).flatMap((service) => {
          const heard = line.heard.get(service.id);
          if (!heard) return [];
          const answer = heard.problem
            ? PROBLEMS[heard.problem]
            : `${heard.words.filter(Boolean).length} of ${words.length} words, after ${seconds(heard.wait)}. It heard: `;
          return h(
            'p',
            { className: 'english' },
            h('b', {}, `${service.name}: `),
            answer,
            h('span', { lang: language.code }, heard.problem ? '' : heard.text || 'nothing'),
          );
        }),
      );
    },
  };
  const marks = words.map((word, i) => {
    const mark = h('button', { type: 'button', className: 'word', lang: language.code }, word.text);
    mark.setAttribute('aria-pressed', 'false');
    mark.onclick = () => {
      line.misread[i] = !line.misread[i];
      mark.setAttribute('aria-pressed', String(line.misread[i]));
      showTotals(language);
    };
    return mark;
  });
  const stop = () => {
    recording = null;
    const taken = recorder.recording;
    recorder.close();
    if (taken?.chunks.length) {
      line.sound = soundOf(taken);
      line.heard.clear();
      compare(line, language);
    }
    line.show();
    showTotals(language);
  };
  record.onclick = async () => {
    if (recording === line) {
      stop();
      return;
    }
    if (recording) return;
    recording = line;
    message.textContent = '';
    try {
      await recorder.open();
      recorder.begin();
    } catch (e) {
      recording = null;
      message.textContent = `The microphone could not be opened (${(e as Error).name}). Allow it for this page from the icon in the address bar.`;
    }
    line.show();
  };
  listen.onclick = async () => {
    const context = new AudioContext();
    if (line.sound) await play(line.sound, context, context.destination);
    void context.close();
  };
  return {
    line,
    element: h(
      'li',
      { className: 'line' },
      h('div', { className: 'words' }, ...marks),
      record,
      listen,
      message,
      results,
    ),
  };
};

const totals = h('div');
const rows = (language: Language) =>
  servicesFor(language).flatMap((service) => {
    const trials = lines.flatMap((line) => {
      const heard = line.heard.get(service.id);
      return heard && !heard.problem ? [{ heard, misread: line.misread }] : [];
    });
    if (!trials.length) return [];
    const t = totalsOf(trials);
    return [
      [
        service.name,
        `${t.rightAccepted} of ${t.right}`,
        t.misread ? `${t.misreadAccepted} of ${t.misread}` : '–',
        seconds(t.wait),
        service.leavesDevice ? 'May leave' : 'Stays',
      ],
    ];
  });
const HEADINGS = ['Service', 'Read well, accepted', 'Misread, accepted', 'Usual wait', 'Her voice'];

const showTotals = (language: Language): void => {
  const table = rows(language);
  const copied = h('span', { className: 'english' });
  copied.setAttribute('role', 'status');
  totals.replaceChildren(
    table.length
      ? h(
          'section',
          {},
          h('h2', {}, 'So far'),
          h(
            'table',
            {},
            h('thead', {}, h('tr', {}, ...HEADINGS.map((x) => h('th', {}, x)))),
            h('tbody', {}, ...table.map((row) => h('tr', {}, ...row.map((x) => h('td', {}, x))))),
          ),
          h(
            'p',
            { className: 'english' },
            'The best service has a high first number, a low second number and a short wait.',
          ),
          h(
            'button',
            {
              type: 'button',
              onclick: async () => {
                const text = [[language.english], HEADINGS, ...table].map((row) => row.join('\t')).join('\n');
                try {
                  await navigator.clipboard.writeText(text);
                  copied.textContent = ' Copied';
                } catch {
                  copied.textContent = ' The browser did not allow copying. Please select the table instead.';
                }
              },
            },
            'Copy the numbers',
          ),
          copied,
        )
      : '',
  );
};

const serviceRow = (service: SpeechService): HTMLElement => {
  const can = service.hearsRecordings();
  if (can) used.add(service.id);
  const box = h('input', {
    type: 'checkbox',
    checked: can,
    disabled: !can,
    onchange: () => void (box.checked ? used.add(service.id) : used.delete(service.id)),
  });
  return h(
    'label',
    { className: 'service' },
    box,
    h(
      'span',
      {},
      h('b', {}, service.name),
      h('br'),
      can ? service.about : 'Not possible here. It needs Chrome 135 or newer on a computer.',
    ),
  );
};

const show = (code: LanguageCode, day = 1): void => {
  if (recording) {
    recording = null;
    recorder.close();
  }
  const language = languages[code];
  used = new Set();
  const all = wordsOf(code, storyOf(code, day));
  const sentences: Word[][] = [[]];
  for (const word of all) {
    sentences[sentences.length - 1].push(word);
    if (word.finishes >= 0) sentences.push([]);
  }
  const made = sentences.filter((s) => s.length).map((s) => makeLine(s, language));
  lines = made.map((m) => m.line);
  const choose = <T extends string | number>(label: string, options: [T, string][], now: T, pick: (x: T) => void) => {
    const select = h(
      'select',
      { ariaLabel: label, onchange: () => pick(options[select.selectedIndex][0]) },
      ...options.map(([value, text]) => h('option', { selected: value === now }, text)),
    );
    return select;
  };
  main.replaceChildren(
    h(
      'section',
      { className: 'choices' },
      choose(
        'Language',
        Object.values(languages).map((l) => [l.code, l.english]),
        code,
        (c) => show(c),
      ),
      choose(
        'Story',
        daysIn(code).map((d) => [d.day, `Story ${d.day}: ${d.title}`]),
        day,
        (d) => show(code, d),
      ),
    ),
    h('section', {}, h('h2', {}, 'Services'), ...servicesFor(language).map(serviceRow)),
    h('section', {}, h('h2', {}, 'Sentences'), h('ul', {}, ...made.map((m) => m.element))),
    totals,
  );
  showTotals(language);
};

const start = async (): Promise<void> => {
  if (await useAllCores()) return;
  $('compare').append(
    h('h1', {}, 'Compare speech services'),
    h(
      'p',
      {},
      'For parents. Press Record, let her read the sentence, and press Stop. Every service then hears the same recording.',
    ),
    h(
      'p',
      {},
      'If she misread a word, press that word. A good service accepts the words she read well, and not the ones she misread, so record a few mistakes too.',
    ),
    h(
      'p',
      {},
      'Recordings are kept only until you close this page. Each service below says whether it may send her voice online. Untick any you do not want to use.',
    ),
    main,
    h('footer', {}, status, h('a', { href: './' }, 'Back to the game')),
  );
  show(new Saved().language);
};
void start();
