import '@fontsource/baloo-2/devanagari-600.css';
import '@fontsource/baloo-2/devanagari-800.css';
import '@fontsource/baloo-2/latin-600.css';
import '@fontsource/baloo-2/latin-800.css';
import '@fontsource/baloo-tamma-2/kannada-600.css';
import '@fontsource/baloo-tamma-2/kannada-800.css';
import './ui/style.css';
import { App } from './app/app';
import { Session } from './app/session';
import { Saved } from './saved/progress';
import { Stage } from './stage/stage';
import { $ } from './ui/dom';
import { ReadingBar } from './ui/reading-bar';
import { Strip } from './ui/strip';

const stage = new Stage($('stage'));
const strip: Strip = new Strip($('strip'), () => session.helpWithWord());
const session = new Session(stage, strip, new ReadingBar());
const app = new App(new Saved(), stage, session);

addEventListener('keydown', (e) => {
  if (e.code !== 'Space' || !session.isReading) return;
  e.preventDefault();
  if (!e.repeat) session.fillByHand();
});
$('fill').onclick = () => session.fillByHand();
$('leave').onclick = app.home;

app.home();
