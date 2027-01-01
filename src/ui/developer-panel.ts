// Developer mode: a small panel that says which speech service is in use, what it hears and what the game does with it.
// It is for testing, and hidden until Ctrl + Alt + D is pressed. Nothing in it is saved or sent. "Copy log" only copies.
import type { HeardReport } from '../reading/reader';
import { h } from './dom';

const KEEP = 5;
const KEEP_GUESSES = 3;

interface Entry extends HeardReport {
  row: HTMLTableRowElement;
  /** Each text the service sent for this phrase, in order. The last one is the newest. */
  texts: string[];
  /** Every word this phrase filled, with the text that the service had sent by then. */
  words: (HeardReport['filled'][number] & { during: string })[];
}

const newest = (e: Entry) => e.texts[e.texts.length - 1];
const others = (e: Entry) =>
  [...new Set(e.phrase.alternatives.map((t) => t.trim()))].filter((t) => t && t !== newest(e));
/** The service took back what filled this word. */
const takenBack = (e: Entry, w: Entry['words'][number]) => !newest(e).includes(w.heard);
const reason = (e: Entry, w: Entry['words'][number]) =>
  `${w.word}: heard “${w.heard}”, ${w.why}${takenBack(e, w) && w.during !== newest(e) ? `, in the early guess “${w.during}”` : ''}`;
const notFilled = (e: Entry): string | undefined => {
  if (e.missed)
    return `✗ Not ${e.missed.word}. ${e.missed.tries === 1 ? 'First try' : 'Second try, so the game helps'}`;
  if (e.helping) return 'Ignored: the game was helping';
  if (!e.phrase.final) return '… still listening';
  return e.words.length ? undefined : 'Nothing: no new word';
};

export class DeveloperPanel {
  private service = h('div');
  private word = h('b');
  private target = h('div', { className: 'target', hidden: true }, 'Word to read now: ', this.word);
  private rows = h('tbody');
  private table = h(
    'table',
    {},
    h('thead', {}, h('tr', {}, h('th', {}, 'It heard'), h('th', {}, 'What the game did'))),
    this.rows,
  );
  private copy = h('button', { type: 'button', onclick: () => void this.copyLog() }, 'Copy log');
  private results = h('div', { hidden: true }, this.table, this.copy);
  /** Every phrase since the story started. The table shows only the last few. */
  private phrases = new Map<string, Entry>();

  constructor(private panel: HTMLElement) {
    panel.append(this.service, this.target, this.results);
  }

  show(on: boolean): void {
    this.panel.hidden = !on;
  }
  /** The name of the speech service, or nothing if the microphone is off. */
  listeningWith(service?: string): void {
    this.service.textContent = service ? `Listening with: ${service}` : 'Not listening: the microphone is off';
  }
  waitingFor(word?: string): void {
    this.word.textContent = word ?? '';
    this.target.hidden = !word;
  }
  clear(): void {
    this.waitingFor();
    this.phrases.clear();
    this.rows.replaceChildren();
    this.results.hidden = true;
  }

  /** A phrase is reported again each time the service changes its mind, so its row is rewritten. */
  heard(report: HeardReport): void {
    const text = report.phrase.alternatives[0]?.trim();
    if (!text) return;
    let entry = this.phrases.get(report.phrase.id);
    if (!entry) {
      entry = { ...report, row: this.rows.appendChild(h('tr')), texts: [], words: [] };
      this.phrases.set(report.phrase.id, entry);
      if (this.rows.rows.length > KEEP) this.rows.deleteRow(0);
      this.results.hidden = false;
    }
    Object.assign(entry, report);
    if (newest(entry) !== text) entry.texts.push(text);
    entry.words.push(...report.filled.map((w) => ({ ...w, during: text })));
    this.draw(entry);
  }

  private draw(e: Entry): void {
    const early = e.texts.slice(0, -1).slice(-KEEP_GUESSES);
    const reasons = e.words.filter((w) => w.why !== 'exact' || takenBack(e, w));
    const not = notFilled(e);
    e.row.replaceChildren(
      h(
        'td',
        {},
        e.phrase.final ? newest(e) : `${newest(e)} …`,
        early.length > 0 && h('small', {}, `early guesses: ${early.join(' → ')}`),
        others(e).length > 0 && h('small', {}, `or: ${others(e).join(' / ')}`),
      ),
      h(
        'td',
        {},
        e.words.length > 0 &&
          h(
            'div',
            { className: 'yes' },
            `✓ Filled ${e.words.map((w) => w.word).join(' ')}`,
            !reasons.length && ' (exact)',
          ),
        ...reasons.map((w) => h('small', {}, reason(e, w))),
        not && h('div', { className: e.missed ? 'no' : '' }, not),
      ),
    );
  }

  private get log(): string {
    const phrases = [...this.phrases.values()].map((e, i) =>
      [
        `${i + 1}. It heard: ${newest(e)}`,
        e.texts.length > 1 && `Early guesses: ${e.texts.slice(0, -1).join(' → ')}`,
        others(e).length > 0 && `Other guesses: ${others(e).join(' / ')}`,
        ...e.words.map((w) => `✓ ${reason(e, w)}`),
        notFilled(e),
      ]
        .filter((line) => !!line)
        .join('\n   '),
    );
    return [document.title, this.service.textContent, '', ...phrases].join('\n');
  }

  private async copyLog(): Promise<void> {
    // So that Space goes on filling words.
    this.copy.blur();
    try {
      await navigator.clipboard.writeText(this.log);
      this.copy.textContent = 'Copied';
    } catch {
      this.copy.textContent = 'The browser did not allow copying';
    }
    setTimeout(() => (this.copy.textContent = 'Copy log'), 2000);
  }
}
