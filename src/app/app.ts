// Moves between the home screen, the parent area and the days.
import type { Film } from '../film/make-film';
import type { WordResult } from '../reading/reader';
import type { Saved } from '../saved/progress';
import { Recorder } from '../speech/recorder';
import { serviceFor } from '../speech/services';
import type { Stage } from '../stage/stage';
import { languages, type Language, type LanguageCode } from '../stories/languages';
import { daysIn, storyOf, type Story } from '../stories/library';
import { practiceRound, wordsOf } from '../stories/words';
import type { DeveloperPanel } from '../ui/developer-panel';
import { $ } from '../ui/dom';
import { showFinish } from '../ui/screens/finish';
import { showHome } from '../ui/screens/home';
import { showIntro, type Choice, type IntroDetails } from '../ui/screens/intro';
import { showParentGate } from '../ui/screens/parent';
import { hideScreen, showScreen } from '../ui/screens/screen';
import { isPlayable } from './day-state';
import type { Session } from './session';

export class App {
  private current = new AbortController();
  constructor(
    private saved: Saved,
    private stage: Stage,
    private session: Session,
    private developer: DeveloperPanel,
  ) {}

  home = (): void => {
    this.begin();
    const { code, home } = languages[this.saved.language];
    this.stage.clear();
    document.title = home;
    $('strip').lang = code;
    document.body.style.removeProperty('--story');
    showHome(this.saved, {
      open: this.openDay,
      parents: () => showParentGate(this.saved, { home: this.home, open: this.openDay }),
      choose: (language: LanguageCode) => {
        this.saved.language = language;
        this.home();
      },
    });
  };

  openDay = (day: number): void => {
    const signal = this.begin();
    this.playDay(day, signal).catch((e) => {
      console.error(e);
      if (!signal.aborted)
        showScreen('intro', 'The story could not be loaded. Check the internet and reload the page.');
    });
  };

  /** Stops whatever is playing and gives the next activity its own signal. */
  private begin(): AbortSignal {
    this.current.abort();
    this.developer.clear();
    this.tellDeveloper();
    this.current = new AbortController();
    return this.current.signal;
  }

  /** Developer mode shows which speech service is in use, and what it hears. */
  switchDeveloperMode(): void {
    this.saved.developer = !this.saved.developer;
    this.developer.show(this.saved.developer);
  }
  private tellDeveloper(listening = this.saved.microphone): void {
    const { name } = serviceFor(languages[this.saved.language], this.saved.speech);
    this.developer.listeningWith(listening ? name : undefined);
    this.developer.show(this.saved.developer);
  }

  private async playDay(day: number, signal: AbortSignal): Promise<void> {
    const { saved, session, stage } = this;
    const language = languages[saved.language];
    const story = storyOf(language.code, day);
    const words = wordsOf(language.code, story);
    const practice = saved.practiceBefore(day);
    await stage.loadStory(language.code, story, words);
    if (signal.aborted) return;
    document.body.style.setProperty('--story', story.color);
    document.title = story.title;
    session.showWords(words);

    const service = serviceFor(language, saved.speech);
    const { recorder, practise } = await this.askToStart(
      { story, language, practice, service, microphone: saved.microphone },
      signal,
    );
    if (signal.aborted) return;
    this.tellDeveloper(!!recorder);
    hideScreen();
    const listening = { language, recorder, service, signal };
    if (practise) {
      const practised = await session.practise(practiceRound(language.code, practice), listening);
      if (!practised) return;
      saved.recordPractice(practised);
      await stage.loadStory(language.code, story, words);
      if (signal.aborted) return;
    }
    const done = await session.readStory(words, listening);
    if (!done) return;
    saved.recordDay(day, done.results);
    if (done.film) await session.watch(done.film, signal);
    if (!signal.aborted) this.finish(story, language, done, signal);
  }

  /** Shows the first screen until a parent starts the story, with the microphone open if they chose it. */
  private async askToStart(
    details: IntroDetails,
    signal: AbortSignal,
  ): Promise<{ recorder: Recorder | null; practise: boolean }> {
    const { withMicrophone, practise } = await new Promise<Choice>((start) =>
      showIntro(details, { start, home: this.home }),
    );
    if (!withMicrophone) return { recorder: null, practise };
    const recorder = new Recorder();
    // Leaving at any point also lets go of the microphone.
    signal.addEventListener('abort', () => recorder.close(), { once: true });
    try {
      await recorder.open();
    } catch (e) {
      if (signal.aborted) return { recorder: null, practise };
      const warning = `The microphone could not be opened (${(e as Error).name}). Allow it for this page from the icon in the address bar and try again, or play without it.`;
      return this.askToStart({ ...details, warning }, signal);
    }
    try {
      await details.service.prepare(details.language, (percent) => {
        if (!signal.aborted) showScreen('intro', `Getting ready to listen: ${percent}%`);
      });
    } catch (e) {
      console.warn(e);
      recorder.close();
      if (signal.aborted) return { recorder: null, practise };
      const warning =
        'Speech recognition could not be made ready. Check the internet and try again, choose another speech service in the parent area, or play without the microphone.';
      return this.askToStart({ ...details, warning }, signal);
    }
    if (signal.aborted) recorder.close();
    return { recorder, practise };
  }

  private finish(
    story: Story,
    language: Language,
    done: { results: WordResult[]; film: Film | null },
    signal: AbortSignal,
  ): void {
    const { film, results } = done;
    const next = story.day + 1;
    showFinish(language, story, results, film, {
      watch: async () => {
        if (!film) return;
        hideScreen();
        await this.session.watch(film, signal);
        if (!signal.aborted) this.finish(story, language, done, signal);
      },
      again: () => this.openDay(story.day),
      home: this.home,
      next:
        daysIn(language.code).some((d) => d.day === next) && isPlayable(language.code, next)
          ? () => this.openDay(next)
          : undefined,
    });
  }
}
