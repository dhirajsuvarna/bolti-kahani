// Everything that differs from one language to another, apart from the stories themselves.
export type LanguageCode = 'hi' | 'kn';
export interface Language {
  code: LanguageCode;
  name: string;
  english: string;
  /** What the speech recogniser listens for. */
  speech: string;
  /** Uma's name, on the home screen. */
  home: string;
  praise: string;
  /** Whether the game can say a word aloud. If not, it asks the parent to say it. */
  voice: boolean;
}
export const languages: Record<LanguageCode, Language> = {
  hi: { code: 'hi', name: 'हिन्दी', english: 'Hindi', speech: 'hi-IN', home: 'उमा', praise: 'वाह!', voice: true },
  kn: { code: 'kn', name: 'ಕನ್ನಡ', english: 'Kannada', speech: 'kn-IN', home: 'ಉಮಾ', praise: 'ಭಲೇ!', voice: false },
};
export const isLanguage = (code: unknown): code is LanguageCode => typeof code === 'string' && Object.hasOwn(languages, code);
