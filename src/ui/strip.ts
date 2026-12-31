// The strip of large words. The current word waits in the centre.
import type { Word } from '../stories/words';

export class Strip {
  private track: HTMLElement;
  private index = 0;
  private slide?: ReturnType<typeof setTimeout>;

  constructor(
    private box: HTMLElement,
    onTap: () => void,
  ) {
    this.track = document.createElement('div');
    this.track.className = 'track';
    box.replaceChildren(this.track);
    this.track.onclick = (e) => {
      if ((e.target as Element).closest('.word') === this.track.children[this.index]) onTap();
    };
    addEventListener('resize', () => this.centre());
    void document.fonts?.ready.then(() => this.centre());
  }

  load(words: Word[]): void {
    this.track.replaceChildren(
      ...words.map((w) => {
        const span = document.createElement('span');
        const colour = document.createElement('i');
        span.className = 'word';
        colour.textContent = w.text;
        colour.ariaHidden = 'true';
        span.append(w.text, colour);
        return span;
      }),
    );
    this.goTo(0);
  }

  goTo(index: number): void {
    this.index = index;
    this.paint();
    this.centre();
  }

  /** Fills the current word, then brings in the next one. */
  fill(index: number): void {
    this.index = index + 1;
    this.paint();
    clearTimeout(this.slide);
    this.slide = setTimeout(() => this.centre(), 380);
  }

  nudge(): void {
    this.track.children[this.index]?.animate(
      [-50, -68, -50, -60, -50].map((y) => ({ transform: `translateY(${y}%)` })),
      700,
    );
  }

  private paint(): void {
    [...this.track.children].forEach((e, i) => {
      e.classList.toggle('done', i < this.index);
      e.classList.toggle('now', i === this.index);
    });
  }
  private centre(): void {
    const word = this.track.children[Math.min(this.index, this.track.children.length - 1)] as HTMLElement | undefined;
    if (word)
      this.track.style.transform = `translateX(${this.box.clientWidth / 2 - word.offsetLeft - word.offsetWidth / 2}px)`;
  }
}
