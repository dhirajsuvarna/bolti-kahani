# 0008. Each language has its own stories, rules and progress

Accepted 31 December 2026. Decided by the owner (new Kannada stories, no spoken help for now).

Kannada stories are new, not translations, because each story must use only the letters its reader knows. Everything that differs between languages is in `src/stories/languages.ts`, and code is told which language to use instead of reading it from a shared setting.

**Options not chosen:** translating the Hindi stories, whose letter order does not suit Kannada.

**Consequences:** each new language needs its own stories, a fluent reader, a font and sound rules. Kannada has no spoken help for now, so the game asks the parent to say a hard word.
