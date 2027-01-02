# Project plan

Agreed with the owner on 31 December 2026. This file is the source of truth for the order of work. `REQUIREMENTS.md` says what the game must do.

## How we use this plan

- Work on one milestone at a time. The owner tries it before the next one starts.
- A milestone is finished only when everything under "Done when" is true. Tick items as they are completed.
- If something we learn changes the plan, agree it with the owner and update this file.

## Overview

| # | Milestone | Status |
| --- | --- | --- |
| 0 | Git and voice trial | In progress |
| 1 | Running locally | Built, waiting for the real-voice test |
| 2 | In the cloud | Published, waiting for a microphone test by the owner |
| 3 | Days 1 to 3 | Built, waiting for the owner to try it |
| 4 | Practice and parent area | Built, waiting for the owner to try it |
| 5 | Stories 4 to 12 | Built, waiting for the owner to try them |
| 6 | Stories 13 to 24 | Built, waiting for the owner to try them |
| 7 | Birthday ending and polish | Not started |
| 8 | Phones and tablets (optional) | Not started |
| R | Reading results | Planned, to start once the owner has tried developer mode |
| S | Speech services | Built, waiting for the comparison with her voice |
| K | Kannada | New stories 1 to 3 approved and open on her path, waiting for a real-voice test; the older three are now 22 to 24 |

## Milestone 0: Git and voice trial

- [x] Put the project in git
- [x] Keep a public copy on GitHub
- [ ] Owner and child read Day 1 in `prototype/day-01-prototype.html`, in Chrome with a real microphone
- [ ] Review the "what the microphone heard" list and whether she enjoyed it

Her recordings and the list of what the microphone heard stay out of git.

**Done when:** the project is on GitHub, and the results of the trial have been reviewed.

**Decision to make:** if the microphone understands her poorly, choose another speech service during milestone 1. It would need a small server to protect its key, which affects the hosting choice in milestone 2.

## Milestone 1: Running locally

- [x] Set up the project so that one command starts the game
- [x] Rebuild Day 1 with recognition, matching, recording and the story player as separate modules that read `stories/day-01.json`
- [x] Make a pretend microphone, so that tests can play a whole story without a real voice
- [x] Add automatic checks for letters, missing pictures, word matching and a full read of Day 1, all run by one command
- [x] List the commands in `CLAUDE.md`, with what must pass before work counts as finished

- [ ] Owner and child read Day 1 in the new version with a real microphone

**Done when:** one command starts the game, one command runs every check, and at least 8 of 10 words she reads correctly with a real microphone fill without help.

## Milestone 2: In the cloud

- [ ] Owner confirms the host: GitHub Pages, chosen because it is free and needs no new account
- [x] Serve the game over HTTPS at https://dhirajsuvarna.github.io/bolti-kahani/ (search engines are asked not to list it)
- [x] Show the privacy note before the microphone starts
- [x] Include the font in the game instead of loading it from Google
- [x] Update the site automatically, only when every check passes

- [ ] Owner reads Day 1 with the microphone from the web address

**Done when:** Day 1 works with the microphone from its web address on the family's computer.

## Milestone 3: Days 1 to 3

- [x] Story player runs any story file
- [x] Animate Days 2 and 3
- [x] Home path and picture words
- [x] Save progress on the device

**Done when:** all three days play one after another, and progress survives a restart.

## Milestone 4: Practice and parent area

- [x] Practice round for words that needed help
- [x] Parent area behind a simple check: progress, what the microphone heard, delete everything, play without the microphone

**Done when:** help words from one day come back for practice, and a parent can delete everything.

## Milestone 5: Sets 2 to 4 (stories 4 to 12)

- [x] Animate Set 2 (4, 5, 6)
- [x] Animate Sets 3 and 4
- [ ] Owner tries them

**Done when:** each story plays from start to film, and she has tried them.

## Milestone 6: Sets 5 to 8 (stories 13 to 24)

- [x] Animate Sets 5 to 8
- [ ] Owner tries them

**Done when:** all 24 stories play from start to film, and she has tried them.

## Hindi story sets

Agreed with the owner on 1 January 2027: 24 stories, in eight sets of three. In a set with two or more new signs, the stories bring them in gradually, and the third mixes them. The nine new stories (6, 9, 11, 12, 15, 18, 20, 21, 23) are `"checked": false` until a fluent reader approves them. A closed story also holds back the ones after it.

| Set | New signs | Stories |
| --- | --- | --- |
| 1 | ा | 1, 2, 3 |
| 2 | ि ी | 4, 5, 6 |
| 3 | ु ू | 7, 8, 9 |
| 4 | ृ | 10, 11, 12 |
| 5 | े ै | 13, 14, 15 |
| 6 | ो ौ | 16, 17, 18 |
| 7 | ं ँ | 19, 20, 21 |
| 8 | half letters, ड़ ढ़, ः | 22, 23, 24 (the birthday stays last) |

Matras from earlier sets should come back where they fit the story. This is a suggestion, not a rule: the letter check lists the missing ones but never fails because of them.

- [x] Letter check suggests earlier matras that have faded
- [x] Draft the nine new stories (read them in `hindi-new-stories.md`), and bring old matras back into the existing ones where it reads naturally
- [x] Owner reads the drafts
- [ ] A fluent reader approves the text (the owner chose to start drawing first)
- [x] Renumber the days

## Milestone 7: Birthday ending and polish

- [ ] Friends she has met gather for Uma's birthday (the owner has still to confirm this idea)
- [ ] Saved films in the parent area

**Done when:** she can finish the whole path, from Day 1 to the ending.

## Milestone 8: Phones and tablets (optional)

- [ ] Touch layout from 360 px wide
- [ ] Test recognising and recording at the same time on the chosen device
- [ ] Install as an app from the browser

**Done when:** a story plays from start to film on the chosen device.

If she will mainly use a phone or tablet, move this to just after milestone 1.

## Milestone K: Kannada

Decided with the owner on 31 December 2026: she knows the Kannada letters and most signs; the stories are new, not translations; a family member or friend checks the text; there is no spoken help for now, so the game asks the parent to say a hard word.

- [x] Choose a language on the home screen, with separate progress for each
- [x] Listen for Kannada (`kn-IN`) and match close spellings
- [x] Draft stories 1 to 3, and make story 1 playable from the parent area
- [x] Page for the reader: `check-kannada.html`
- [x] Choose new first three stories (agreed with the owner on 1 January 2027): only the letters and ಾ, no other vowel sign, no ಂ and no doubled letters. They are ಯಾರ ಬಾಲ?, ಪಾಯಸ! and ಉಮಾಳ ಪಟ, with Uma, Raja the monkey and Gaja the elephant
- [x] The owner, as her parent, approved the new stories 1 to 3 and opened them to her (1 January 2027)
- [ ] Try the short and repeated words (ಘಮ ಘಮ, ಸರ ಸರ ಸರ) with a real microphone
- [x] Draw and animate the new stories 1 to 3. The older three (cat, mango, boat) are now 22 to 24 and stay closed
- [x] Decide where the older three belong: at the end, in stage 8
- [ ] Write stages 2 to 7 with `/create-stories kannada`
- [ ] Owner tests story 1 with a real microphone
- [x] Draw and animate the older stories (the owner chose not to wait for the reader; a corrected sentence may need its animation changed)
- [ ] Plan the remaining stories
- [ ] Decide on spoken help: a recorded family voice, or a computer-made one

**Done when:** three approved Kannada stories play one after another, and at least 8 of 10 words she reads correctly fill without help.

## Milestone R: Reading results

Agreed with the owner on 1 January 2027. The rule against scores stays for her; only parents see numbers.

- [ ] She sees a flower for every word of the story, however it was read: no number, and nothing missing
- [ ] Parents see, on the last screen and for each day in the parent area, how many words were read on the first try, on the second try and with help
- [ ] Words a parent filled are left out, and with the microphone off there is no result
- [ ] Say beside the numbers that they are not a pronunciation score, and that the service's mistakes count against her

**Done when:** the owner has read a story with her and finds the numbers fair.

## Milestone S: Speech services

Agreed with the owner on 1 January 2027: be able to plug in several speech services, compare them, and begin with TinyASR, for Hindi and Kannada.

- [x] One interface that every service follows (`src/speech/service.ts`), and a list of them (`src/speech/services.ts`)
- [x] TinyASR, which runs on the device, so her voice is not sent anywhere
- [x] A choice in the parent area. TinyASR is used unless a parent chooses another (the owner's decision, 1 January 2027)
- [x] A page that plays one recording to every service: `compare-speech.html`
- [x] Developer mode (Ctrl + Alt + D): which service is in use, what it hears with its early guesses, why each word matched, and a log to copy
- [ ] Owner compares them with her voice, in Hindi and in Kannada, with a few misread words
- [ ] Choose the first service for each language
- [ ] If neither is good enough, decide about an online service. It needs a small server to protect its key, and her voice would leave the device

**Done when:** each language uses the service that understands her best, chosen from her own recordings.

Measured on the development computer (4 cores, Core i5-6400) with a recording of an adult: TinyASR needs about 0.4 s to hear 4 seconds of Hindi and 0.5 s for Kannada with three cores, and about twice as long with one.

## Milestone L: Stories in more Indian languages

Agreed with the owner on 2 January 2027: the same structure for every language (stages of three stories, each stage with its own matras), one checker, and a skill that writes the stories with as little help as possible.

- [x] A stage plan for each language, and one checker that reads it (`npm run stories`)
- [x] The skill `/create-stories <language> [stage]`: writes, checks, has a separate reviewer read the text, and rewrites
- [x] Try it with Marathi, stage 1
- [ ] A fluent Marathi reader looks at the three drafts and the order of the stages
- [ ] Write the other Marathi stages
- [ ] Decide how a new language gets its pictures and animation

**Done when:** a fluent reader has approved one full language written this way.
