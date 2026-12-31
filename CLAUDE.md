# Uma's Hindi reading game

A hosted web game in which a 6-year-old reads Hindi stories aloud. Each word she reads fills with colour and moves the animated story forward. `REQUIREMENTS.md` is the source of truth. `prototype/day-01-prototype.html` is a working Day 1 and the reference for behaviour.

## Rules that must not be broken

- Encouragement comes first. No timers, lives, scores, red marks, buzzers or "wrong" messages.
- She is never stuck. After two tries that do not match, the game says the word, lets her repeat it and moves on.
- A parent can always fill the current word (Space on a keyboard, a small button on touch).
- Her voice recording never leaves the device unless a parent chooses to save or share it.
- Do not add analytics, ads, third-party trackers or accounts without asking the owner.

## Content

- Story text comes from `stories/day-XX.json`. Do not retype or reword Hindi in code.
- Each day may use only the letters and matras taught so far. Run `node tools/check-letters.mjs` after any change to a story.
- Other languages have their own folder, such as `stories/kn/` for Kannada. Kannada readers know the vowel signs; for now the only joined letters are doubled ones (ಕ್ಕ).
- A story with `"checked": false` stays closed on the child's path. Set it to true only when the owner says a fluent reader has approved the text. Drafts without pictures are in `stories/kn/drafts/`.
- Text the child must read in the game's own screens follows the same limit. Instructions for parents are in English.

## Artwork

- All art is SVG drawn by `art/art.mjs`. Reuse its characters so that Uma looks the same everywhere.
- In `art/scenes/*.svg`, each character and object is a `<g>` with an id such as `uma-1` or `tree-2`. Animate that group with a CSS transform or the Web Animations API. Its parent holds its position, so do not change the parent's transform.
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
| `npm run check` | Runs every check: letters, content, types, logic tests, build, and full reads in a real browser |
| `npm run pictures 2` | After a build, photographs Day 2's animations to `.shots/day-02.png`, to check by eye. `npm run pictures 1 kn` does Kannada |

Work is finished only when `npm run check` passes and any new animation has been looked at with `npm run pictures`. Every push to `main` runs the same checks on GitHub and publishes the site only if they pass.

## Where things are

- `src/listen/` microphone, recognition (behind the `Recogniser` interface), matching. Extra spellings the recogniser writes go in `stories/alternatives.json`.
- `src/reader.ts` the rules for tries, help and moving on. It knows nothing about the screen.
- `src/stage/` scenes and movement. Each day's animation is `src/stage/days/day-XX.ts`, listed in `choreography.ts`. Distances are in scene units (800 x 400).
- `src/languages.ts` what differs between languages. `check-kannada.html` and `src/review.ts` are the page for the Kannada reader.
- `art/kannada.mjs` draws the Kannada scenes; `node tools/make-kannada-scenes.mjs` writes them to `art/scenes/`.
- `src/film/` making and playing her film. `src/screens/` everything shown over the stage.
- `e2e/fake-speech.ts` is the pretend speech recogniser for browser tests.
