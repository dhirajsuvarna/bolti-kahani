// What is on screen while she reads, besides the scene and the words: the microphone sign, messages and the parent's button.
import type { Problem } from '../speech/recogniser';
import { $ } from './dom';

const BY_HAND = 'press Space (or ✓) each time she reads a word.';
const PROBLEMS: Record<Problem, string> = {
  unsupported: `This browser cannot recognise speech. To go on, ${BY_HAND}`,
  blocked: `The browser is not letting the game recognise speech. To go on, ${BY_HAND}`,
  offline: `The online speech service is not answering. Check the internet, or ${BY_HAND}`,
  stopped: `Listening has stopped working. To go on, ${BY_HAND}`,
  silent: `The microphone hears sound, but no words are coming back. To go on, ${BY_HAND}`,
};

export class ReadingBar {
  private ear = $('ear');
  private message = $('say');
  /** A lasting problem stays on screen. Other messages go when the next word is read. */
  private lasting = false;

  open(listening: boolean): void {
    this.lasting = false;
    this.ear.hidden = !listening;
    this.ear.classList.remove('off');
    this.tell('');
    document.body.classList.add('reading');
  }
  close(): void {
    this.ear.hidden = true;
    this.tell('');
    document.body.classList.remove('reading');
  }
  tell(message: string): void {
    this.message.textContent = message;
    this.message.hidden = !message;
  }
  wordRead(): void {
    if (!this.lasting) this.tell('');
  }
  loudness(loudness: number): void {
    this.ear.style.setProperty('--loud', String(1 + Math.min(0.9, loudness * 9)));
  }
  problem(problem: Problem): void {
    this.lasting = problem !== 'offline';
    this.ear.classList.add('off');
    this.tell(PROBLEMS[problem]);
  }
}
