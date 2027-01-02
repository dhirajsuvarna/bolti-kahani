# Start here

This folder has everything Claude Code needs to build the hosted version of Uma's Hindi reading game.

## Set it up

1. Unzip this folder somewhere on your computer, for example `Documents\uma-reading-game`.
2. Open that folder in Claude Code (in the Claude desktop app, choose the folder; in a terminal, `cd` into it and run `claude`).
3. Paste the first message below.

Claude Code reads `CLAUDE.md` by itself, and that file points to the rest.

## First message to paste

> Read REQUIREMENTS.md and look at prototype/day-01-prototype.html, which already works for Day 1. Ask me the open questions in section 10 that affect milestone 1. Then set up the project and build milestone 1 only. Run it locally so I can try it with a real microphone before you go on.

## What is in the folder

| Item | What it is |
| --- | --- |
| `REQUIREMENTS.md` | What the game must do, the build order and the open questions |
| `CLAUDE.md` | Standing rules for Claude Code |
| `stories/` | All 24 stories as data, with an animation note for each sentence, English meanings and a question to ask her |
| `art/scenes/` | 90 scene pictures, six for each story |
| `art/characters/` | 22 characters, most in several poses |
| `art/things/`, `art/icons/`, `art/backgrounds/` | Objects, picture-word icons and places |
| `art/art.mjs` | The code that draws all the artwork, for making new poses and scenes |
| `prototype/` | The Day 1 game that already works, to copy behaviour from |
| `tools/check-stories.mjs` | Checks every story, in every language, against its language's stage plan |

There are no sound files. The word help uses the browser's Hindi voice. Your own recorded voice would sound better, and section 10 of the requirements asks about it.
