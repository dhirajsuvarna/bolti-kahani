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
import { useAllCores } from './speech/cores';
import { serviceFor } from './speech/services';
import { Stage } from './stage/stage';
import { languages } from './stories/languages';
import { $ } from './ui/dom';
import { DeveloperPanel } from './ui/developer-panel';
import { ReadingBar } from './ui/reading-bar';
import { Strip } from './ui/strip';

const stage = new Stage($('stage'));
const strip: Strip = new Strip($('strip'), () => session.helpWithWord());
const developer = new DeveloperPanel($('developer'));
const session = new Session(stage, strip, new ReadingBar(), developer);
const saved = new Saved();
const app = new App(saved, stage, session, developer);

addEventListener('keydown', (e) => {
  if (e.code !== 'Space' || !session.isReading) return;
  e.preventDefault();
  if (!e.repeat) session.fillByHand();
});
addEventListener('keydown', (e) => {
  if (e.code !== 'KeyD' || !e.ctrlKey || !e.altKey || e.repeat) return;
  e.preventDefault();
  app.switchDeveloperMode();
});
$('fill').onclick = () => session.fillByHand();
$('leave').onclick = app.home;

app.home();
if (!serviceFor(languages[saved.language], saved.speech).leavesDevice) void useAllCores();
