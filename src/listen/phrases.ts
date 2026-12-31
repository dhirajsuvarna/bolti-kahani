// Follows each spoken phrase while the recogniser is still changing its mind about it.
import { align, tokensOf, type Target } from './matching';

export interface HeardPhrase { id: string; alternatives: string[]; final: boolean }
interface Track { from: number; skip: number; length: number; shut: boolean }

export class PhraseTracker {
  private seen = new Map<string, Track>();
  constructor(private words: Target[]) {}

  /**
   * `attend` is 'read' normally, 'ignore' while the game itself is speaking, and 'repeat' while she repeats a word after it.
   * Returns the next unread word, and what was heard if it did not match.
   */
  hear(phrase: HeardPhrase, index: number, attend: 'read' | 'ignore' | 'repeat' = 'read'): { next: number; missed?: string; spoke: boolean } {
    let b = this.seen.get(phrase.id);
    if (!b) this.seen.set(phrase.id, (b = { from: index, skip: 0, length: 0, shut: false }));
    const nothing = { next: index, spoke: false };
    if (b.shut) return nothing;
    const heard = phrase.alternatives.map((raw) => ({ raw, tokens: tokensOf(raw) }));
    b.length = heard[0]?.tokens.length ?? 0;
    if (attend !== 'read') {
      const spoke = attend === 'repeat' && b.length > b.skip;
      b.skip = b.length;
      b.from = index;
      if (attend === 'ignore' && phrase.final) b.shut = true;
      return { next: index, spoke };
    }
    let best: { next: number; rest: string[]; raw: string; count: number } | undefined;
    for (const h of heard) {
      const a = align(h.tokens.slice(b.skip), this.words, b.from);
      if (!best || a.next > best.next) best = { ...a, raw: h.raw, count: h.tokens.length - b.skip };
    }
    if (!best) return nothing;
    const next = Math.max(index, best.next);
    if (phrase.final) b.shut = true;
    const missed = phrase.final && best.count > 0 && best.next >= index && best.rest.length > 0 && next < this.words.length;
    return { next, spoke: best.count > 0, ...(missed ? { missed: best.raw } : {}) };
  }

  /** Everything said so far is dealt with: only count what comes after it. */
  settle(index: number): void {
    for (const b of this.seen.values()) { b.skip = b.length; b.from = index; }
  }
}
