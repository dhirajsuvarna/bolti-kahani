// Adds up how a service did over all the recordings.
import type { Heard } from './trial';

export interface Trial {
  heard: Heard;
  /** For each word, whether a parent says she misread it. */
  misread: boolean[];
}
export interface Totals {
  right: number;
  rightAccepted: number;
  misread: number;
  misreadAccepted: number;
  /** The middle value, in seconds. */
  wait: number | null;
}

export const totalsOf = (trials: Trial[]): Totals => {
  const words = trials.flatMap(({ heard, misread }) =>
    misread.map((wrong, i) => ({ wrong, accepted: heard.words[i] })),
  );
  const count = (wrong: boolean, accepted?: boolean) =>
    words.filter((w) => w.wrong === wrong && (accepted === undefined || w.accepted === accepted)).length;
  const waits = trials.flatMap((t) => t.heard.wait ?? []).sort((a, b) => a - b);
  return {
    right: count(false),
    rightAccepted: count(false, true),
    misread: count(true),
    misreadAccepted: count(true, true),
    wait: waits.length ? waits[Math.floor((waits.length - 1) / 2)] : null,
  };
};
