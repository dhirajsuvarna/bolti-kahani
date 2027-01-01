// Which words of a sentence a service heard. Unlike the game, one missed word does not hold up the rest,
// so services can be compared word by word. What counts as the same sound is the same as in the game.
import { sounds, tokensOf, type Target } from './matching';

/** The best way to lay what was heard along the words, in order. */
const inOrder = (tokens: string[], words: Target[]): boolean[] => {
  // best[i][j]: how many words can still be found from token i and word j on, and the step that does it.
  const best = Array.from({ length: tokens.length + 1 }, () =>
    Array.from({ length: words.length + 1 }, () => ({ found: 0, tokens: 1, words: 0, match: false })),
  );
  for (let i = tokens.length - 1; i >= 0; i--)
    for (let j = words.length - 1; j >= 0; j--) {
      const choices = [
        { tokens: 1, words: 0, match: false },
        { tokens: 0, words: 1, match: false },
      ];
      if (sounds(tokens[i], words[j])) choices.push({ tokens: 1, words: 1, match: true });
      // One word written as two, or several written as one.
      if (i + 1 < tokens.length && tokens[i] + tokens[i + 1] === words[j].key)
        choices.push({ tokens: 2, words: 1, match: true });
      for (let n = 2, joined = words[j].key; j + n <= words.length; n++) {
        joined += words[j + n - 1].key;
        if (joined === tokens[i]) choices.push({ tokens: 1, words: n, match: true });
      }
      for (const c of choices) {
        const found = best[i + c.tokens][j + c.words].found + (c.match ? c.words : 0);
        if (found > best[i][j].found) best[i][j] = { ...c, found };
      }
    }
  const heard = words.map(() => false);
  for (let i = 0, j = 0; i < tokens.length && j < words.length && best[i][j].found;) {
    const step = best[i][j];
    if (step.match) heard.fill(true, j, j + step.words);
    i += step.tokens;
    j += step.words;
  }
  return heard;
};
const count = (heard: boolean[]) => heard.filter(Boolean).length;

/** `phrases` has the possible spellings of each phrase, in the order they were said. The most helpful of each is used. */
export const wordsHeard = (phrases: string[][], words: Target[]): boolean[] => {
  const said: string[] = [];
  for (const alternatives of phrases) {
    const spellings = alternatives.map(tokensOf);
    const scores = spellings.map((s) => count(inOrder([...said, ...s], words)));
    said.push(...(spellings[scores.indexOf(Math.max(...scores))] ?? []));
  }
  return inOrder(said, words);
};
