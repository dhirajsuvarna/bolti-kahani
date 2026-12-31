// Whether a day can be played, in one place, so that every screen agrees.
import type { Saved } from '../saved/progress';
import { isAnimated } from '../stage/choreography';
import type { LanguageCode } from '../stories/languages';
import { storyOf } from '../stories/library';

/** draft: the text is not approved. still: it has no animation yet. waiting: the day before is not finished. */
export type DayState = 'draft' | 'still' | 'waiting' | 'ready';

/** Drafts and still stories are closed on the child's path, whatever she has finished. */
export const isPlayable = (language: LanguageCode, day: number): boolean =>
  isAnimated(language, day) && storyOf(language, day).checked !== false;

export const dayState = (saved: Saved, day: number): DayState => {
  const { language } = saved;
  if (storyOf(language, day).checked === false) return 'draft';
  if (!isAnimated(language, day)) return 'still';
  return saved.isOpen(day) ? 'ready' : 'waiting';
};
