# Uma's Hindi reading game

A hosted web game in which a 6-year-old reads Hindi stories aloud. Each word she reads fills with colour and moves the animated story forward. `REQUIREMENTS.md` is the source of truth. `prototype/day-01-prototype.html` is a working Day 1 and the reference for behaviour.

## Rules that must not be broken

- Encouragement comes first. No timers, lives, scores, red marks, buzzers or "wrong" messages.
- She is never stuck. After two tries that do not match, the game says the word, lets her repeat it and moves on.
- A parent can always fill the current word (Space on a keyboard, a small button on touch).
- Her voice recording never leaves the device unless a parent chooses to save or share it.
- Do not add analytics, ads, third-party trackers or accounts without asking the owner.

## Content

- Story text comes from `stories/hi/day-XX.json`. Do not retype or reword Hindi in code.
- Each story may use only the letters and matras taught so far. `stories/<language>/stages.json` is the plan: stages of three stories, and the signs each story brings in. Run `npm run stories` after any change to a story or a plan.
- Each language has its own folder: `stories/hi/` for Hindi and `stories/kn/` for Kannada. Kannada's stories 1 to 3 are stage 1, and 22 to 24 use every sign and doubled letters (ಕ್ಕ). The stories between are still to write.
- To write stories for a language, use the skill `/create-stories <language> [stage]`. There is one checker for all languages (`tools/check-stories.mjs`, with its rules in `tools/story-rules.mjs`). Never change a rule to let a story pass.
- A story with `"checked": false` stays closed on the child's path. Set it to true only when the owner says a fluent reader has approved the text. A draft that has no pictures yet goes in `stories/<language>/drafts/`.
- Hindi has 24 stories in eight sets of three. `npm run stories` also suggests earlier matras that have faded from a story; use them only where they fit.
- Never publish a story as text alone. Before a story is pushed to `main`, draw its scenes, animate every sentence and look at it with `npm run pictures` (the owner's rule, 1 January 2027). `"checked": false` still keeps it closed until a reader approves it.
- Text the child must read in the game's own screens follows the same limit. Instructions for parents are in English.

## Artwork

- All art is SVG drawn by `art/art.mjs`. Reuse its characters so that Uma looks the same everywhere.
- In `art/scenes/hi/*.svg` and `art/scenes/kn/*.svg`, each character and object is a `<g>` with an id such as `uma-1` or `tree-2`. Animate that group with a CSS transform or the Web Animations API. Its parent holds its position, so do not change the parent's transform.
- To change a pose, call the character with other options, for example `characters.uma({l:20,r:150,m:'happy'})`, and swap the two poses. The options are explained at the top of `art/art.mjs`.
- Devanagari outlines need `paint-order: stroke fill`; without it, lines show where the strokes of a letter overlap.

## Working style

- Follow `docs/project-plan.md`. Build one milestone at a time, and let the owner try it before the next. Update its status as work is finished.
- Speech recognition cannot be proven with automated tests. For logic tests, replace `window.SpeechRecognition` with a fake that sends results, and ask the owner to test with a real voice.
- The owner may not be a programmer. Explain choices in plain words.

## Commands

| Command | What it does |
| --- | --- |
| `npm install`, then `npx playwright install chromium` | First-time setup (Node 22 or newer) |
| `npm run dev` | Starts the game on this computer and opens it |
| `npm run check` | Runs every check: letters, content, types, layout of the code, logic tests, build, and full reads in a real browser |
| `npm run speech-files` | Fetches TinyASR's files (about 75 MB) into `public/tinyasr/`. It runs by itself before `dev` and `build` |
| `npm run format:fix` | Lays out the code in the standard way, which `npm run check` expects |
| `npm run architecture` | Draws the diagram in `docs/architecture.md` again from the code. A hook does this at every commit, once `npm install` has been run |
| `npm run test:strength` | Breaks the game on purpose in small ways and lists what the logic tests miss. Run it after changing tests or logic |
| `npm run pictures 2` | After a build, photographs Day 2's animations to `.shots/hi-day-02.png`, to check by eye. `npm run pictures 1 kn` does Kannada |

Work is finished only when `npm run check` passes and any new animation has been looked at with `npm run pictures`. Every push to `main` runs the same checks on GitHub and publishes the site only if they pass.

## Where things are

| Folder | What is in it |
| --- | --- |
| `src/app/` | `app.ts` moves between screens and days, `session.ts` plays a story, practice or film, `day-state.ts` decides which days are open |
| `src/reading/` | Matching what was heard, and the rules for tries, help and moving on. It knows nothing about the screen |
| `src/speech/` | Microphone, spoken help, and the speech services: `service.ts` is what each must offer, `services.ts` lists them, `tinyasr/` runs on the device |
| `src/compare/` and `compare-speech.html` | The page where a parent plays one recording to every speech service |
| `src/stage/` | Scenes and movement. `effects.ts` has shared moves: walking in, speaking, flying, hearts, notes. Each story's animation is `days/<language>/day-XX.ts`, listed in `choreography.ts`. Distances are in scene units (800 x 400) |
| `src/stories/` | Loading stories, and `languages.ts`: everything that differs between languages |
| `src/film/`, `src/saved/`, `src/ui/` | Her film; what is remembered on the device; the screens, the word strip and the styles |
| `src/review/` and `check-kannada.html` | The page for the Kannada reader |
| `stories/<language>/` | The stories, their `index.json`, extra spellings the recogniser writes (`alternatives.json`) and, when there are any, `drafts/` |
| `art/kannada.mjs`, `art/hindi.mjs` | Draw the Kannada scenes and the newer Hindi ones; `node tools/make-scenes.mjs` writes them to `art/scenes/` |

`docs/adr/` records why the important choices were made. Read the ones that touch your work before changing it, and add one when the owner makes such a choice.

`docs/architecture.md` is drawn by `tools/draw-architecture.mjs`, so do not edit it by hand. When you add a folder to `src/`, describe it in `ABOUT` in that file.

Pass the language to a function that needs it. Do not read it from a shared variable.

## Speech services

- To add one: write a `SpeechService` in its own file and list it in `services.ts`. The parent area and the comparison page then show it.
- `leavesDevice` must be true if her voice may be sent anywhere. Ask the owner before adding such a service, and never put its key in the page.
- TinyASR's files are fetched at a fixed version and checked against fingerprints. They are not in git.
- Ctrl + Alt + D turns developer mode on and off. Its panel (`src/ui/developer-panel.ts`) shows which service is in use, what it hears (with its early guesses), what the game did and why each word matched. Its button copies the log of the whole story. Put other technical details there too, never where she sees them by default.
- `public/sw.js` only adds two headers, which browsers require before a page may use several cores. It must not store anything.

## Tests

- `tests/` checks the logic and `e2e/` plays the built game in a browser. Import `test` from `e2e/game.ts`: it fails on any page error or request to another site.
- A test must be able to fail. When you add a rule, add a way to break it to `tests/breaks.json` and see that `npm run test:strength` notices.
- Test what she or a parent would notice, not how the code is written. Do not test the same thing twice, copy settings into a test, or skip a check with an `if`.
- To add a language: a folder in `stories/`, an entry in `languages.ts`, `library.ts`, `words.ts` and `choreography.ts`, its `stages.json`, and a font. A language that has only drafts needs none of the code yet.
