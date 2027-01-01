// Decides whether what the recogniser wrote sounds like the words she is reading.

/** Letters that a young reader or the recogniser may swap are folded into one. */
const FOLD: Record<string, string> = {
  आ: 'ा',
  इ: 'ि',
  ई: 'ि',
  'ी': 'ि',
  उ: 'ु',
  ऊ: 'ु',
  'ू': 'ु',
  ए: 'े',
  ऐ: 'े',
  'ै': 'े',
  ओ: 'ो',
  औ: 'ो',
  'ौ': 'ो',
  'ॉ': 'ा',
  // Kannada also has a short e and o, and a second l.
  ऎ: 'े',
  'ॆ': 'े',
  ऒ: 'ो',
  'ॊ': 'ो',
  ळ: 'ल',
  ठ: 'त',
  ट: 'त',
  थ: 'त',
  ड: 'द',
  ढ: 'द',
  ध: 'द',
  ख: 'क',
  घ: 'ग',
  छ: 'च',
  झ: 'ज',
  फ: 'प',
  भ: 'ब',
  व: 'ब',
  ण: 'न',
  श: 'स',
  ष: 'स',
};

/** Kannada letters are in the same order as Devanagari ones, 0x380 further on, so one set of rules serves both. */
const toDevanagari = (s: string): string =>
  s.normalize('NFC').replace(/[\u0c80-\u0cff]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x380));

export const soundKey = (s: string): string =>
  [
    ...toDevanagari(s)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[^\u0900-\u0963\u0966-\u096fa-z0-9]/g, '')
      .replace(/[\u093c\u0901\u0902\u094d]/g, ''),
  ]
    .map((c) => FOLD[c] ?? c)
    .join('')
    .replace(/(.)\1+/g, '$1');

/** Each word of a transcript, as it was written and as it sounds. */
export const spokenIn = (transcript: string): { written: string; key: string }[] =>
  transcript.split(/[\s,.।!?|-]+/).flatMap((written) => {
    const key = soundKey(written);
    // A sung "आआआआ" is written as one word but is four of them.
    return /^आ{2,}$/.test(toDevanagari(written))
      ? [...written].map((one) => ({ written: one, key }))
      : key
        ? [{ written, key }]
        : [];
  });
export const tokensOf = (transcript: string): string[] => spokenIn(transcript).map((s) => s.key);

const distance = (a: string, b: string): number => {
  let prev = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++)
      row[j] = Math.min(row[j - 1] + 1, prev[j] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = row;
  }
  return prev[b.length];
};

export interface Target {
  key: string;
  also: string[];
}

/** Why a word was accepted, in words for the developer panel. */
export type Why =
  | 'exact'
  | 'same sound'
  | 'accepted spelling'
  | 'one sound different'
  | 'said twice'
  | 'written as two words'
  | 'several words written as one'
  | 'let pass, because the next word matched';

const whyItSounds = (token: string, w: Target): Why | undefined => {
  if (token === w.key) return 'same sound';
  if (w.also.includes(token)) return 'accepted spelling';
  return w.key.length > 2 && token.length > 1 && distance(token, w.key) <= 1 ? 'one sound different' : undefined;
};
export const sounds = (token: string, w: Target): boolean => !!whyItSounds(token, w);

/** Which tokens filled a word. */
export interface Match {
  from: number;
  to: number;
  why: Why;
}

/** Walks through what was heard, matching it to the words that come next. There is one match for each word it passes. */
export const align = (
  tokens: string[],
  words: Target[],
  from: number,
): { next: number; rest: string[]; matches: Match[] } => {
  let p = from;
  const matches: Match[] = [];
  let rest: string[] = [];
  const read = (why: Why, token: number, tokens = 1) => {
    matches.push({ from: token, to: token + tokens, why });
    p++;
    rest = [];
  };
  for (let i = 0; i < tokens.length && p < words.length; i++) {
    const t = tokens[i];
    const why = whyItSounds(t, words[p]) ?? (t === words[p].key + words[p].key ? 'said twice' : undefined);
    if (why) {
      read(why, i);
      continue;
    }
    // One word written as two.
    if (i + 1 < tokens.length && t + tokens[i + 1] === words[p].key) {
      read('written as two words', i, 2);
      i++;
      continue;
    }
    // Several words written as one.
    let n = 0;
    let joined = '';
    while (p + n < words.length && joined.length < t.length) joined += words[p + n++].key;
    if (n > 1 && joined === t) {
      while (n--) read('several words written as one', i);
      continue;
    }
    const repeat = p > 0 && sounds(t, words[p - 1]);
    // One word misheard in the middle of fluent reading: let it pass.
    const nextWhy =
      !repeat && i + 1 < tokens.length && p + 1 < words.length ? whyItSounds(tokens[i + 1], words[p + 1]) : undefined;
    if (nextWhy) {
      read('let pass, because the next word matched', i);
      read(nextWhy, ++i);
      continue;
    }
    if (!repeat) rest.push(t);
  }
  return { next: p, rest, matches };
};
