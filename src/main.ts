import '@fontsource/baloo-2/devanagari-600.css';
import '@fontsource/baloo-2/devanagari-800.css';
import '@fontsource/baloo-2/latin-600.css';
import '@fontsource/baloo-2/latin-800.css';
import './style.css';
import { $ } from './dom';
import type { Film } from './film/make-film';
import type { Recorder } from './listen/recorder';
import { fillByHand, helpWithWord, isReading, openMicrophone, playStory, watchFilm } from './play';
import type { WordResult } from './reader';
import { showFinish } from './screens/finish';
import { showIntro } from './screens/intro';
import { hideScreen, showScreen } from './screens/screen';
import { Stage } from './stage/stage';
import { loadStory, wordsOf } from './story';
import { Strip } from './strip';

const stage = new Stage($('stage'));
const strip = new Strip($('strip'), helpWithWord);
let current = new AbortController();

const openDay = async (day: number): Promise<void> => {
  current.abort();
  const signal = (current = new AbortController()).signal;
  const story = await loadStory(day);
  const words = wordsOf(story);
  await stage.load(story, words);
  if (signal.aborted) return;
  document.body.style.setProperty('--story', story.color);
  document.title = story.title;
  strip.load(words);

  const finish = (results: WordResult[], film: Film | null) => showFinish(story, results, film, {
    watch: async () => { hideScreen(); await watchFilm(film!, stage, strip, signal); if (!signal.aborted) finish(results, film); },
    again: () => void openDay(day),
  });
  const read = async (withMicrophone: boolean) => {
    let recorder: Recorder | null = null;
    try { if (withMicrophone) recorder = await openMicrophone(); } catch (e) {
      intro(`The microphone could not be opened (${(e as Error).name}). Allow it for this page from the icon in the address bar and try again, or play without it.`);
      return;
    }
    if (signal.aborted) { recorder?.close(); return; }
    hideScreen();
    const done = await playStory(words, stage, strip, recorder, signal);
    if (!done) return;
    if (done.film) { await watchFilm(done.film, stage, strip, signal); if (signal.aborted) return; }
    finish(done.results, done.film);
  };
  const intro = (warning?: string) => showIntro(story, (mic) => void read(mic), warning);
  intro();
};

addEventListener('keydown', (e) => {
  if (e.code !== 'Space' || !isReading()) return;
  e.preventDefault();
  if (!e.repeat) fillByHand();
});
$('fill').onclick = fillByHand;

openDay(1).catch((e) => { console.error(e); showScreen('intro', 'The story could not be loaded. Check the internet and reload the page.'); });
