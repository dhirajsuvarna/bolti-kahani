// Every speech service the game can use. The first is used unless a parent chooses another.
import type { Language } from '../stories/languages';
import { browserService } from './browser-service';
import type { SpeechService } from './service';
import { tinyAsr } from './tinyasr/service';

const services: SpeechService[] = [tinyAsr, browserService];

export const servicesFor = (language: Language): SpeechService[] => services.filter((s) => s.understands(language));
/** The service a parent chose, or the first one if that does not know the language. */
export const serviceFor = (language: Language, id: string): SpeechService => {
  const all = servicesFor(language);
  return all.find((s) => s.id === id) ?? all[0];
};
