import { beforeEach, describe, expect, it } from 'vitest';
import type { WordResult } from '../src/reading/reader';
import { Saved } from '../src/saved/progress';

const byHerself = (word: string): WordResult => ({ word, filledBy: 'voice', heard: [], helped: false });
const helped = (word: string): WordResult => ({ word, filledBy: 'help', heard: ['?', '?'], helped: true });
const byParent = (word: string): WordResult => ({ word, filledBy: 'key', heard: [], helped: false });

let disk: Map<string, string>;
const open = () =>
  new Saved({
    getItem: (k) => disk.get(k) ?? null,
    setItem: (k, v) => void disk.set(k, v),
    removeItem: (k) => void disk.delete(k),
  });
beforeEach(() => {
  disk = new Map();
});

describe('saved progress', () => {
  it('opens a day only after the one before it', () => {
    const saved = open();
    expect([1, 2, 3].map((d) => saved.isOpen(d))).toEqual([true, false, false]);
    saved.recordDay(1, [byHerself('आम')]);
    expect([1, 2, 3].map((d) => saved.isOpen(d))).toEqual([true, true, false]);
  });

  it('is still there after a restart', () => {
    const saved = open();
    saved.recordDay(1, [helped('आम')]);
    saved.recordDay(1, [byHerself('आम')]);
    saved.microphone = false;
    saved.speech = 'tinyasr';
    saved.developer = true;
    const again = open();
    expect(again.day(1)).toMatchObject({ finished: 2, results: [byHerself('आम')] });
    expect(again.microphone).toBe(false);
    expect(again.speech).toBe('tinyasr');
    expect(again.developer).toBe(true);
  });

  it('keeps each word that needed help once, and practises it on later days only', () => {
    const saved = open();
    saved.recordDay(1, [helped('आम'), byHerself('घर'), helped('आम'), byParent('था')]);
    expect(saved.practiceBefore(1)).toEqual([]);
    expect(saved.practiceBefore(2)).toEqual(['आम']);
  });

  it('practises five words at a time, and brings unlearnt ones round again', () => {
    const saved = open();
    saved.recordDay(1, ['क', 'ख', 'ग', 'घ', 'च', 'छ'].map(helped));
    expect(saved.practiceBefore(2)).toEqual(['क', 'ख', 'ग', 'घ', 'च']);
    saved.recordPractice([byHerself('क'), helped('ख'), byParent('ग'), byHerself('घ'), byHerself('च')]);
    expect(saved.practiceBefore(2)).toEqual(['छ', 'ख', 'ग']);
  });

  it('keeps the languages apart', () => {
    const saved = open();
    saved.recordDay(1, [helped('आम')]);
    saved.language = 'kn';
    expect(saved.isFinished(1)).toBe(false);
    expect(saved.practice).toEqual([]);
    saved.recordDay(1, [helped('ಮರ')]);
    saved.language = 'hi';
    expect(saved.practiceBefore(2)).toEqual(['आम']);
  });

  it('keeps progress that was saved by the first version of the game', () => {
    const day = { finished: 1, last: '2026-12-31T10:00:00Z', results: [helped('आम')] };
    disk.set(
      'bolti-kahani',
      JSON.stringify({
        days: { 1: day },
        practice: [{ word: 'आम', day: 1 }],
        microphone: false,
        language: 'kn',
        others: { kn: { days: { 1: day }, practice: [{ word: 'ಮರ', day: 1 }] } },
      }),
    );
    const saved = open();
    expect(saved.microphone).toBe(false);
    expect(saved.practiceBefore(2)).toEqual(['ಮರ']);
    saved.language = 'hi';
    expect(open().day(1)).toEqual(day);
    expect(open().practiceBefore(2)).toEqual(['आम']);
  });

  it('deletes every language and the settings', () => {
    const saved = open();
    saved.recordDay(1, [helped('आम')]);
    saved.language = 'kn';
    saved.deleteEverything();
    expect(disk.size).toBe(0);
    expect(saved.language).toBe('hi');
    expect(saved.isFinished(1)).toBe(false);
  });

  it('plays on when what was saved is damaged or storage is refused', () => {
    disk.set('bolti-kahani', '{oops');
    expect(open().isOpen(1)).toBe(true);
    const refuse = () => {
      throw new Error('refused');
    };
    const saved = new Saved({ getItem: refuse, setItem: refuse, removeItem: refuse });
    saved.recordDay(1, [byHerself('आम')]);
    expect(saved.isOpen(2)).toBe(true);
  });
});
