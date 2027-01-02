# Requirements: Uma's Hindi reading game

Version 1, 31 December 2026. Status: the Day 1 prototype works with simulated speech. How well the microphone understands the child's real voice has not been recorded yet, so milestone 0 checks it first.

## 1. Goal

A 6-year-old practises reading Hindi by reading 24 short illustrated stories aloud. The stories come in eight sets of three; each set adds one matra, a pair or a few signs, from ा to half letters. Success means that she reads the words herself, stays cheerful, and asks to play again.

She knows the swar and yanjan and some matras (about ा to ृ). A parent usually sits beside her.

## 2. The reading screen

- The top 75% shows the animated scene. The bottom 25% shows the story words in very large letters.
- The current word stands in the centre. Read words are on the left, filled with colour. The next words wait on the right, dimmer.
- The current word waits for her. When it is read, it fills from left to right, the words slide left and the next one arrives.
- When she finishes a sentence, its animation plays. The `animation` note for each sentence is in the story files.
- She can read ahead while an animation plays. Animations queue and never block reading.
- A small microphone sign shows that the game is listening, and moves with the loudness of her voice.

## 3. Listening and matching

- The microphone stays on for the whole story. Recognition language is `hi-IN`, with interim results and several alternatives.
- Match whole words, in order, from the current word. One spoken phrase can fill several words.
- Accept close matches. Treat as equal: short and long vowels (ि ी, ु ू), े ै, ो ौ, aspirated and plain consonants, dental and retroflex consonants, श ष स, ब व, and nasal marks. The prototype's `FOLD`, `same` and `align` do this.
- Accept other spellings that the recogniser writes for the same sound, such as `1` for एक. The prototype has a list for Day 1 (`ALSO`). Extend it from real results.
- If one word in the middle of fluent reading is misheard and the next one matches, let it pass.
- Ignore what is heard while the game itself is speaking.

## 4. When a word is not matched

| What happens | What the game does |
| --- | --- |
| Silence for about 8 seconds | Bounces the word gently |
| First try not matched | Bounces the word and keeps listening |
| Second try not matched | Says the word, lets her repeat it, fills it and moves on whatever it hears |
| She or a parent taps the word | Says the word in the same way |
| The microphone or speech service fails | Tells the parent in one plain sentence, and the parent fills words by hand |

Words that needed help are saved for practice.

## 5. Her film

- After the last sentence, the story replays as a short film in her own voice.
- The film keeps the phrases that filled words. It leaves out long pauses, missed tries and the game's own voice.
- Words fill and scenes move in time with her voice.
- Recordings stay in the browser. A parent can save the film. The prototype saves only the sound; saving a video with pictures is wanted later.

## 6. The rest of the game

- **Story path:** a home screen with all 24 days. Finished days are marked. The next day opens after the one before it, and a parent can open any day.
- **Before a story:** four picture words with icons, which she can tap to hear.
- **After a story:** praise, her film, the practice words, and the parent's question about the story.
- **Practice:** a short round of the words that needed help on earlier days.
- **Parent area:** behind a simple check, such as a small sum. It shows progress, what the microphone heard for each word, saved films, a button to delete everything, and a switch to play without the microphone.
- **Reward:** the friends she has met gather for Uma's birthday, which is the Day 24 story. This is a suggestion that the owner has not confirmed.

## 7. Hosting and devices

- A static website served over HTTPS. Browsers allow the microphone only on a secure page, and `http://localhost` also counts while developing.
- Suggested build: Vite and TypeScript with no heavy framework, since the whole game is SVG, text and audio.
- Milestones 0 to 7 target Chrome on a Windows computer. Touch layout from 360 px wide comes in milestone 8.
- Progress and settings are stored on the device. No accounts.
- After the first load, a story should open in under 3 seconds on ordinary home internet.
- Installable as an app from the browser is wanted later. Speech recognition may still need the internet.

## 8. Speech recognition choice

Put recognition behind one small interface (`start`, `stop`, `onWords`, `onError`), so that it can be swapped.

1. **TinyASR, on the device (used unless a parent chooses another).** Free, no server, and her voice is not sent anywhere. It downloads 30 to 40 MB once for each language, and needs a fairly fast computer. The owner chose it on 1 January 2027.
2. **Browser speech recognition (a parent can choose it).** Free, no server. Chrome may send audio to an online service. Desktop Chrome from version 135 can recognise from the same audio track that records her; the mobile browsers and Safari listed do not support this ([support table](https://caniuse.com/mdn-api_speechrecognition_start_audiotrack)). On phones, recording and recognising at once must be tested before it is promised.
3. **A cloud service (if neither is good enough, or for phones).** Google's Chirp 3 lists Hindi, streaming and phrase hints ([documentation](https://docs.cloud.google.com/speech-to-text/docs/models/chirp-3)). It costs money for each minute and needs a small server to protect the key. Phrase hints could be the words of the current sentence.

Never put a service key in the web page.

## 9. Privacy and safety

- Say plainly, before the microphone starts, whether her voice may go to an online speech service. A parent starts it.
- Collect nothing else. No ads, chat, outside links in the child's screens, or tracking.
- If other families will use the site, get advice on India's data protection rules before launch. The 2025 rules require verifiable consent from a parent for children's data, and that part takes effect 18 months after they were published in November 2025 ([summary](https://www.scconline.com/blog/post/2025/12/26/digital-personal-data-protection-rules-2025-key-highlights/)).

## 10. Open questions for the owner

| Question | Until answered, assume |
| --- | --- |
| In the Day 1 trial, which words did the microphone miss, and did she enjoy it? | Test again in milestone 0 |
| Is the site only for your family, or for other children too? | Only your family, at an unlisted address |
| Which device will she use? | Windows computer with Chrome |
| Would you record the help words in your own voice? | Use the browser's Hindi voice |
| Where should it be hosted, and do you have a web address? | GitHub Pages, at https://dhirajsuvarna.github.io/bolti-kahani/ |
| Should finished days lock the next ones? | Yes, with a parent override |

## 11. Build order

The milestones, their order and when each one is done are in `docs/project-plan.md`.

## 12. Checks

- Automated tests for matching: exact words, close spellings, several words in one phrase, repeated words, a missed word, and stray talk.
- A simulated full read of every story that reaches the end.
- `node tools/check-stories.mjs` passes.
- Every picture named in the story files exists.
- Real-voice test by the owner in milestone 0 and at the end of milestones 1, 2, 3, 5 and 6.

## 13. The content supplied

- 24 stories, from 27 to 114 words, with 342 animation notes.
- The scene pictures are still. Only Day 1 is animated, in the prototype. The others need their notes turned into motion, using the named groups in each picture. Some notes need an extra pose or object, which `art/art.mjs` can draw.
- All artwork was drawn in code for this project. The lettering uses Baloo 2 from Google Fonts.
