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
