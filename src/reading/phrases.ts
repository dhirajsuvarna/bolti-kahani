// Follows each spoken phrase while the recogniser is still changing its mind about it.
import { align, spokenIn, type Target, type Why } from './matching';

export interface HeardPhrase {
  id: string;
  alternatives: string[];
  final: boolean;
}
/** What filled a word, as the service wrote it. */
export interface Filling {
  heard: string;
  why: Why;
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

  /**
   * Returns the next unread word, what filled each word up to there, whether anything new was said,
   * and what was heard if it did not match.
   */
  hear(phrase: HeardPhrase, index: number): { next: number; fillings: Filling[]; missed?: string; spoke: boolean } {
    let b = this.seen.get(phrase.id);
    if (!b) this.seen.set(phrase.id, (b = { from: index, skip: 0, length: 0, shut: false }));
    const nothing = { next: index, fillings: [], spoke: false };
    if (b.shut) return nothing;
    const heard = phrase.alternatives.map((raw) => ({
      raw,
      spoken: spokenIn(raw).slice(b.skip),
      all: spokenIn(raw).length,
    }));
    b.length = heard[0]?.all ?? 0;
    let best: { next: number; rest: string[]; raw: string; count: number; fillings: Filling[] } | undefined;
    for (const h of heard) {
      const a = align(
        h.spoken.map((s) => s.key),
        this.words,
        b.from,
      );
      if (!best || a.next > best.next)
        best = {
          ...a,
          raw: h.raw,
          count: h.all - b.skip,
          fillings: a.matches.map(({ from, to, why }) => ({
            heard: h.spoken
              .slice(from, to)
              .map((s) => s.written)
              .join(' '),
            why,
          })),
        };
    }
    if (!best) return nothing;
    const next = Math.max(index, best.next);
    if (phrase.final) b.shut = true;
    const missed =
      phrase.final && best.count > 0 && best.next >= index && best.rest.length > 0 && next < this.words.length;
    return {
      next,
      fillings: best.fillings.slice(index - b.from),
      spoke: best.count > 0,
      ...(missed ? { missed: best.raw } : {}),
    };
  }

  /** Everything said so far is dealt with: only count what comes after it. */
  settle(index: number): void {
    for (const b of this.seen.values()) {
      b.skip = b.length;
      b.from = index;
    }
  }
}
