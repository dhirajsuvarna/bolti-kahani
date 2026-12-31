// Follows each spoken phrase while the recogniser is still changing its mind about it.
import { align, tokensOf, type Target } from './matching';

export interface HeardPhrase {
  id: string;
  alternatives: string[];
  final: boolean;
}
interface Track {
  from: number;
  skip: number;
  length: number;
  shut: boolean;
}

export class PhraseTracker {
  private seen = new Map<string, Track>();
  constructor(private words: Target[]) {}

  /** Returns the next unread word, whether anything new was said, and what was heard if it did not match. */
  hear(phrase: HeardPhrase, index: number): { next: number; missed?: string; spoke: boolean } {
    let b = this.seen.get(phrase.id);
    if (!b) this.seen.set(phrase.id, (b = { from: index, skip: 0, length: 0, shut: false }));
    const nothing = { next: index, spoke: false };
    if (b.shut) return nothing;
    const heard = phrase.alternatives.map((raw) => ({ raw, tokens: tokensOf(raw) }));
    b.length = heard[0]?.tokens.length ?? 0;
    let best: { next: number; rest: string[]; raw: string; count: number } | undefined;
    for (const h of heard) {
      const a = align(h.tokens.slice(b.skip), this.words, b.from);
      if (!best || a.next > best.next) best = { ...a, raw: h.raw, count: h.tokens.length - b.skip };
    }
    if (!best) return nothing;
    const next = Math.max(index, best.next);
    if (phrase.final) b.shut = true;
    const missed =
      phrase.final && best.count > 0 && best.next >= index && best.rest.length > 0 && next < this.words.length;
    return { next, spoke: best.count > 0, ...(missed ? { missed: best.raw } : {}) };
  }

  /** Everything said so far is dealt with: only count what comes after it. */
  settle(index: number): void {
    for (const b of this.seen.values()) {
      b.skip = b.length;
      b.from = index;
    }
  }
}
