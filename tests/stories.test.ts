import { describe, expect, it } from 'vitest';
import { PhraseTracker } from '../src/reading/phrases';
import { isAnimated, movesFor } from '../src/stage/choreography';
import { languages, type LanguageCode } from '../src/stories/languages';
import { daysIn, storyOf } from '../src/stories/library';
import { wordsOf } from '../src/stories/words';

const everyStory = (Object.keys(languages) as LanguageCode[]).flatMap((code) =>
  daysIn(code).map(({ day, title }) => [code, day, title] as const),
);

describe.each(everyStory)('%s day %i, %s', (code, day) => {
  const story = storyOf(code, day);
  const words = wordsOf(code, story);
  const sentences = story.scenes.flatMap((s) => s.sentences);

  it('can be read to the end, a sentence at a time or a word at a time', () => {
    const readAll = (parts: string[]) => {
      const tracker = new PhraseTracker(words);
      return parts.reduce(
        (index, text, i) => tracker.hear({ id: String(i), alternatives: [text], final: true }, index).next,
        0,
      );
    };
    expect(readAll(sentences.map((x) => x.text))).toBe(words.length);
    expect(readAll(words.map((w) => w.bare))).toBe(words.length);
  });

  it('starts one animation for each sentence, and changes scene after each scene', () => {
    expect(words.filter((w) => w.finishes >= 0)).toHaveLength(sentences.length);
    expect(words.filter((w) => w.endsScene).map((w) => w.scene)).toEqual(story.scenes.map((_, i) => i));
  });
});

it.each(everyStory.filter(([code, day]) => isAnimated(code, day)))(
  '%s day %i, %s, has a movement for every sentence',
  (code, day) => {
    expect(movesFor(code, day).map((m) => m.beats.length)).toEqual(
      storyOf(code, day).scenes.map((s) => s.sentences.length),
    );
  },
);
