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

export const tokensOf = (transcript: string): string[] =>
  transcript.split(/[\s,.।!?|-]+/).flatMap((part) => {
    const k = soundKey(part);
    // A sung "आआआआ" is written as one word but is four of them.
    return /^आ{2,}$/.test(toDevanagari(part)) ? Array<string>(part.length).fill(k) : k ? [k] : [];
  });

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

export const sounds = (token: string, w: Target): boolean =>
  token === w.key || w.also.includes(token) || (w.key.length > 2 && token.length > 1 && distance(token, w.key) <= 1);

/** Walks through what was heard, matching it to the words that come next. */
export const align = (tokens: string[], words: Target[], from: number): { next: number; rest: string[] } => {
  let p = from;
  let rest: string[] = [];
  const readTo = (n: number) => {
    p = n;
    rest = [];
  };
  for (let i = 0; i < tokens.length && p < words.length; i++) {
    const t = tokens[i];
    if (sounds(t, words[p]) || t === words[p].key + words[p].key) {
      readTo(p + 1);
      continue;
    }
    // One word written as two.
    if (i + 1 < tokens.length && t + tokens[i + 1] === words[p].key) {
      readTo(p + 1);
      i++;
      continue;
    }
    // Several words written as one.
    let n = 0;
    let joined = '';
    while (p + n < words.length && joined.length < t.length) joined += words[p + n++].key;
    if (n > 1 && joined === t) {
      readTo(p + n);
      continue;
    }
    const repeat = p > 0 && sounds(t, words[p - 1]);
    // One word misheard in the middle of fluent reading: let it pass.
    if (!repeat && i + 1 < tokens.length && p + 1 < words.length && sounds(tokens[i + 1], words[p + 1])) {
      readTo(p + 2);
      i++;
      continue;
    }
    if (!repeat) rest.push(t);
  }
  return { next: p, rest };
};
