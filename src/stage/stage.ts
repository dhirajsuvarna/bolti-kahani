// Shows a story's scenes. Each finished sentence plays its animation; animations queue and never hold up reading.
import type { LanguageCode } from '../stories/languages';
import { artUrl, type Story } from '../stories/library';
import type { Word } from '../stories/words';
import { wait } from '../wait';
import { movesFor, type Choreography } from './choreography';
import { practiceMoves, practicePicture } from './practice-scene';
import { Scene } from './scene';

/** How long a sentence without an animation stays on screen. */
const STILL = 1300;

export class Stage {
  private pictures: string[] = [];
  private words: Word[] = [];
  private moves: Choreography = [];
  private scene: Scene | null = null;
  private shown = 0;
  private queue: Promise<void> = Promise.resolve();
  private run = 0;

  constructor(private box: HTMLElement) {}

  /** Fetches a story's pictures, then shows the first one. */
  async loadStory(language: LanguageCode, story: Story, words: Word[]): Promise<void> {
    const pictures = await Promise.all(
      story.scenes.map(async (s) => {
        const answer = await fetch(artUrl(s.art));
        if (!answer.ok) throw new Error(`Could not load ${s.art}`);
        return answer.text();
      }),
    );
    this.set(pictures, words, movesFor(language, story.day));
  }

  loadPractice(words: Word[]): void {
    this.set([practicePicture], words, [practiceMoves(words.length)]);
  }

  rewind(): void {
    this.run++;
    this.queue = Promise.resolve();
    this.show(0, true);
  }

  /** Stops everything and empties the stage. */
  clear(): void {
    this.run++;
    this.scene?.dispose();
    this.scene = null;
    this.box.replaceChildren();
  }

  /** Called as each word is read. */
  read(index: number): void {
    const word = this.words[index];
    const run = this.run;
    if (word.finishes >= 0) this.queue = this.queue.then(() => this.finishSentence(word, run));
  }

  /** Resolves when every queued animation has played. */
  settled(): Promise<void> {
    return this.queue;
  }

  private set(pictures: string[], words: Word[], moves: Choreography): void {
    this.pictures = pictures;
    this.words = words;
    this.moves = moves;
    this.rewind();
  }

  private async finishSentence(word: Word, run: number): Promise<void> {
    const stale = () => run !== this.run;
    if (stale() || !this.scene) return;
    if (this.shown !== word.scene) {
      this.show(word.scene);
      await wait(350);
      if (stale()) return;
    }
    const beat = this.moves[word.scene]?.beats[word.finishes];
    await wait((beat ? beat(this.scene) : STILL) + (word.endsScene ? 800 : 0));
    if (stale() || !word.endsScene || word.scene + 1 >= this.pictures.length) return;
    this.show(word.scene + 1);
    await wait(250);
  }

  private show(n: number, atOnce = false): void {
    const old = this.scene;
    const oldBox = old?.svg.parentElement;
    const next = document.createElement('div');
    next.className = 'scene';
    next.dataset.scene = String(n + 1);
    this.shown = n;
    this.scene = new Scene(this.pictures[n]);
    next.append(document.adoptNode(this.scene.svg));
    this.box.append(next);
    this.moves[n]?.setup?.(this.scene);
    if (atOnce || !old) {
      old?.dispose();
      this.box.replaceChildren(next);
      return;
    }
    next.animate([{ opacity: 0 }, { opacity: 1 }], 400);
    setTimeout(() => {
      old.dispose();
      oldBox?.remove();
    }, 420);
  }
}
