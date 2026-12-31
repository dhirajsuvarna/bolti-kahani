// Shows a story's scenes. Each finished sentence plays its animation; animations queue and never hold up reading.
import { artUrl, type Story, type Word } from '../story';
import { choreography, stillPictures, type Choreography } from './choreography';
import { practiceMoves, practicePicture } from './practice-scene';
import { Scene } from './scene';

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export class Stage {
  private pictures: string[] = [];
  private words: Word[] = [];
  private moves: Choreography = stillPictures;
  private scene: Scene | null = null;
  private shown = 0;
  private queue: Promise<void> = Promise.resolve();
  private run = 0;

  constructor(private box: HTMLElement) {}

  /** Fetches a story's pictures. Nothing changes on the stage until `rewind`. */
  async load(story: Story, words: Word[]): Promise<void> {
    const pictures = await Promise.all(story.scenes.map(async (s) => {
      const answer = await fetch(artUrl(s.art));
      if (!answer.ok) throw new Error(`Could not load ${s.art}`);
      return answer.text();
    }));
    this.pictures = pictures;
    this.words = words;
    this.moves = choreography[story.day] ?? stillPictures;
    this.rewind();
  }

  loadPractice(words: Word[]): void {
    this.pictures = [practicePicture];
    this.words = words;
    this.moves = { 0: practiceMoves(words.length) };
    this.rewind();
  }

  rewind(): void {
    this.run++;
    this.queue = Promise.resolve();
    this.show(0, true);
  }

  /** Stops everything and empties the stage. */
  clear(): void { this.run++; this.scene?.dispose(); this.scene = null; this.box.replaceChildren(); }

  /** Called as each word is read. */
  read(index: number): void {
    const word = this.words[index];
    if (word.finishes < 0) return;
    const run = this.run;
    const stale = () => run !== this.run;
    this.queue = this.queue.then(async () => {
      if (stale()) return;
      if (this.shown !== word.scene) { this.show(word.scene); await wait(350); if (stale()) return; }
      const ms = this.scene ? this.moves[word.scene]?.beats[word.finishes]?.(this.scene) ?? 1300 : 0;
      await wait(ms + (word.endsScene ? 800 : 0));
      if (stale() || !word.endsScene || word.scene + 1 >= this.pictures.length) return;
      this.show(word.scene + 1);
      await wait(250);
    });
  }

  /** Resolves when every queued animation has played. */
  async settled(): Promise<void> { await this.queue; }

  private show(n: number, atOnce = false): void {
    const old = this.scene;
    const holder = old?.svg.parentElement;
    this.shown = n;
    this.scene = new Scene(this.pictures[n]);
    const next = document.createElement('div');
    next.className = 'scene';
    next.dataset.scene = String(n + 1);
    next.append(document.adoptNode(this.scene.svg));
    this.box.append(next);
    this.moves[n]?.setup?.(this.scene);
    if (atOnce || !old) { old?.dispose(); [...this.box.children].forEach((c) => { if (c !== next) c.remove(); }); return; }
    next.animate([{ opacity: 0 }, { opacity: 1 }], 400);
    setTimeout(() => { old.dispose(); holder?.remove(); }, 420);
  }
}
