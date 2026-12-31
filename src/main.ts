import '@fontsource/baloo-2/devanagari-600.css';
import '@fontsource/baloo-2/devanagari-800.css';
import '@fontsource/baloo-2/latin-600.css';
import '@fontsource/baloo-2/latin-800.css';
import '@fontsource/baloo-tamma-2/kannada-600.css';
import '@fontsource/baloo-tamma-2/kannada-800.css';
import './style.css';
import { $ } from './dom';
import type { Film } from './film/make-film';
import type { Recorder } from './listen/recorder';
import { fillByHand, helpWithWord, isReading, openMicrophone, playPractice, playStory, watchFilm } from './play';
import type { WordResult } from './reader';
import { showFinish } from './screens/finish';
import { showHome } from './screens/home';
import { showIntro } from './screens/intro';
import { showParentGate } from './screens/parent';
import { hideScreen, showScreen } from './screens/screen';
import { isAnimated } from './stage/choreography';
import { Stage } from './stage/stage';
import { chooseLanguage, language, practiceBefore, recordDay, recordPractice } from './store';
import { isChecked, storyOf, wordsOf } from './story';
import { Strip } from './strip';

const stage = new Stage($('stage'));
const strip = new Strip($('strip'), helpWithWord);
let current = new AbortController();

/** Stops whatever is playing and gives the next activity its own signal. */
const begin = (): AbortSignal => { current.abort(); return (current = new AbortController()).signal; };

const home = (): void => {
  begin();
  stage.clear();
  document.title = language().home;
  $('strip').lang = language().code;
  document.body.style.removeProperty('--story');
  showHome((day) => void openDay(day), () => showParentGate({ home, open: (day) => void openDay(day) }), (code) => { chooseLanguage(code); home(); });
};

const openDay = async (day: number): Promise<void> => {
  const signal = begin();
  try {
    const story = storyOf(day);
    const words = wordsOf(story);
    await stage.load(story, words);
    if (signal.aborted) return;
    document.body.style.setProperty('--story', story.color);
    document.title = story.title;
    strip.load(words);

    const finish = (results: WordResult[], film: Film | null) => showFinish(story, results, film, {
      watch: async () => { hideScreen(); await watchFilm(film!, stage, strip, signal); if (!signal.aborted) finish(results, film); },
      again: () => void openDay(day),
      home,
      next: isAnimated(day + 1) && isChecked(day + 1) ? () => void openDay(day + 1) : undefined,
    });
    const practice = practiceBefore(day);
    const read = async (withMicrophone: boolean, practise: boolean) => {
      let recorder: Recorder | null = null;
      try { if (withMicrophone) recorder = await openMicrophone(); } catch (e) {
        intro(`The microphone could not be opened (${(e as Error).name}). Allow it for this page from the icon in the address bar and try again, or play without it.`);
        return;
      }
      if (signal.aborted) { recorder?.close(); return; }
      hideScreen();
      if (practise) {
        const practised = await playPractice(practice, stage, strip, recorder, signal);
        if (!practised) { recorder?.close(); return; }
        recordPractice(practised);
        await stage.load(story, words);
        if (signal.aborted) { recorder?.close(); return; }
      }
      const done = await playStory(words, stage, strip, recorder, signal);
      if (!done) return;
      recordDay(day, done.results);
      if (done.film) { await watchFilm(done.film, stage, strip, signal); if (signal.aborted) return; }
      finish(done.results, done.film);
    };
    const intro = (warning?: string) => showIntro(story, practice, { start: (mic, practise) => void read(mic, practise), home }, warning);
    intro();
  } catch (e) {
    console.error(e);
    if (!signal.aborted) showScreen('intro', 'The story could not be loaded. Check the internet and reload the page.');
  }
};

addEventListener('keydown', (e) => {
  if (e.code !== 'Space' || !isReading()) return;
  e.preventDefault();
  if (!e.repeat) fillByHand();
});
$('fill').onclick = fillByHand;
$('leave').onclick = home;

home();
