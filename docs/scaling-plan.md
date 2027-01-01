# Scaling plan: more stories, more alive, better matched to her

Proposal, 1 January 2027. **Not agreed yet.** `project-plan.md` stays the source of truth until the owner agrees; the agreed stages then move there.

## What we are aiming for

| Word | What it means here | What it does not mean |
| --- | --- | --- |
| More | From 15 Hindi stories to about 45, with at least 5 ready ahead of her | Hundreds of stories nobody has checked |
| Dynamic | She makes choices that change the story, and the next story suits what she needs | A computer inventing text while she reads |
| Engaging | Her reading causes things to happen, and Uma's world remembers them | Points, streaks, timers or prizes she can lose |
| Progressive | Every sign she learns keeps coming back, mixed with new ones | Longer stories for their own sake |

Stories are never generated live. Nobody could check the words, letters or pictures before she saw them, and it would need a server and a paid service. Computer-written drafts are useful, but before publication, with a fluent reader in between.

## What the project shows today

Measured from the files on 1 January 2027.

1. **Animation is the slowest part to repeat.** Six animated stories took about 1,400 lines of hand-written code, or about 230 each. 83% of the movement calls are low-level ones (place, redraw, move, wait). Only 17% are reusable actions such as walk, hop or dance. At this rate, 45 stories would need about 10,000 lines.
2. **Signs are taught once and then fade.** ृ is read 11 times on Day 8 and never again. ौ is read 16 times on Day 12, then twice in the last three days. ै drops from 32 to 2 or 3 a day.
3. **Most words are met once.** 243 of the 360 different Hindi words appear in only one story. In each story after the first, 44% to 83% of the different words are new to her. (Forms such as आया and आई are counted separately.)
4. **Some letters are barely practised.** In all 15 stories श is read 5 times and ढ 3 times. ण and ष never appear.
5. **The microphone cannot tell whether she knows a matra.** Matching treats ि and ी as equal, and also ु ू, े ै, and ो ौ. That is right for encouragement, but it means the game cannot claim she has learnt ी. It needs another way to find out.
6. **The game forgets most of what it learns.** Each reading replaces the last one for that day. A practice word leaves the list after one good reading.
7. **The path is one straight line of numbered days.** Progress is stored by day number, so a story added between two days would mix up her records.
8. **She can only watch.** Each animation follows a sentence, always the same way. There are no choices and no sound effects, and nothing carries over between stories.

These are not obstacles: picture size (each story loads only its own), the hosting, or the number of story files.

## Components

| Component | Now | Missing |
| --- | --- | --- |
| **Learning map** | Letter order is a list inside `check-letters.mjs` | One file per language: signs in order, and how often each must return |
| **Story identity** | Day number | A permanent name for each story, with its place on the path kept separately |
| **Story checks** | Letters, pictures, word count | Share of new words, sentence length, uses of the new sign, return of old signs |
| **Approval** | Kannada only; Hindi files record no approval | The same reader page and `checked` mark for both languages |
| **Animation** | Code for each story | A library of named actions, and a short recipe for each story. Code stays possible for special moments |
| **Scene making** | Drawn in code | Scenes described as place, characters and objects, once the recipes work |
| **Reading history** | Latest reading of each day | Each word's history: first try, second try, help, or filled by a parent |
| **Practice** | A queue of up to 5 help words | Words return after growing gaps, and inside stories as well as in a round |
| **Matra check** | None | A small "tap the word you hear" game for pairs the microphone cannot separate |
| **Choices** | None | A point where she reads one of two options aloud, or taps it |
| **Her world** | None | A place that fills with friends and objects from finished stories |
| **Sound** | Browser voice for Hindi, none for Kannada | Recorded help words, and soft sound effects that pause while the microphone listens |
| **Choosing the next story** | The next number | Two or three suitable stories to pick from |
| **Backup** | One browser; clearing it loses everything | A file a parent can save and load |

## The stages

Each stage gives her something new to see, and ends with a test before the next begins. If a test fails, we change the plan rather than continue.

### Stage 0: Learn from her first

Nothing new is built. Milestones 0 to 4 are all still waiting for a real-voice test.

- She reads Hindi Days 1 to 3, on different days, with the real microphone.
- Compare the speech services with her recordings.
- Note where she smiles, where she drifts, and whether she asks for another.

**Move on when:** at least 8 of 10 correctly read words fill without help, and she wants the next story. If the first fails, fix speech before anything else here.

### Stage 1: Foundations

Small, and early, because history that was not saved cannot be recovered.

- Permanent story names; her existing progress is carried over.
- The learning map as a file, used by the letter check.
- Reading history for each word. This also supplies the numbers for Milestone R.
- Save and load a backup file.
- **She notices:** a flower for every word she reads (already agreed in Milestone R).

**Move on when:** her old progress survives the change, and a test story can be placed between two others without disturbing it.

### Stage 2: Animation from recipes (replaces Milestone 5)

- Rebuild Day 3 from a recipe and compare it with the hand-made one.
- Build Days 4 to 8 the same way, adding an action only when a story needs it: enter, leave, peek, hop, dance, sing, cry, give, take, float, glow, change the sky.
- Let her tap characters after a scene for a small reaction. It must never hold up reading.
- **She notices:** five new stories, and characters that respond.

A recipe could look like this:

```json
{ "sentence": 2, "do": [{ "who": "deer-1", "action": "run", "to": "right" }, { "who": "deer-1", "action": "trip" }, { "add": "stars", "above": "deer-1" }] }
```

**Move on when:** Days 4 to 8 play from start to film, at least 8 of 10 sentences need no special code, and the Day 3 copy looks as good to the owner. If recipes look lifeless, keep writing code for the key moments and use recipes for the rest.

### Stage 3: A story workshop (includes Milestone 6)

One repeatable route for every story:

1. **Brief:** the sign to practise, old signs to bring back, known words, characters, a small problem and a funny turn.
2. **Draft:** written with a computer's help, in batches of three.
3. **Automatic checks:** letters, new words, sentence length, sign counts.
4. **Fluent reader:** approves or corrects it on the reader page.
5. **Scenes and recipe,** then photographs to check by eye.
6. **Owner preview,** then it opens on her path.

Text is approved before any pictures are made, so corrections stay cheap.

- First finish Days 9 to 15 with recipes.
- Then write six short companion stories for the signs that fade: two each for ृ, ौ and ै. Include श, ण and ष where those letters fit.
- Starting targets, to adjust after watching her: no more than 3 in 10 different words new, and the featured sign at least 8 times.
- **She notices:** side paths with familiar friends, easier than the main story.

**Move on when:** six companion stories have gone through the whole route, and we know how long each step took. The fluent reader's time is likely to set the pace.

### Stage 4: Her choices and her world

- One choice in one story: two short options, both approved. She reads the one she wants, or taps it. Both paths rejoin.
- A new check makes sure the two options sound different enough for the microphone.
- Her film follows the path she took, so reading again can give a different film.
- Friends and objects from finished stories gather in Uma's garden. Nothing is ever taken away. This leads to the birthday ending in Milestone 7.
- **She notices:** the story does what she says.

Technically this is the largest change: a story is now one fixed list of words, shared by the reader, stage and film. Try it in one story before adding it to others.

**Move on when:** she rereads the choice story without being asked, and the choice is heard correctly or tapped every time.

### Stage 5: A path that fits her

Starts only when there are enough stories to choose between and enough history to choose with.

- Practice words return after about 1, 3, 7 and 21 days, and leave only after several good readings.
- The "tap the word you hear" game covers long and short vowels.
- The home screen offers two or three stories: one that brings back a weak sign, one new, one favourite.
- Simple rules that a parent can read, for example "Suggested because ृ has not come up for 10 days". No hidden scoring.
- **She notices:** she picks her next story.

**Move on when:** signs from a month ago are still read without help, and a parent agrees with most suggestions.

### Stage 6: Widen it (each part optional)

| Part | When it makes sense |
| --- | --- |
| Kannada, by the same route | As soon as a fluent reader is available; it can run beside Stages 3 to 5 |
| Phones, tablets and offline use | Sooner if that is what she mainly uses |
| A short series with a continuing plot | Once about 30 stories exist |
| Stories about her own day, from a parent's idea | After the workshop is smooth; drafted and approved beforehand, never live |
| Other families | Only after advice on children's data rules, and a decision on support and cost |

## How many stories, and when

| After stage | Hindi stories open to her | New kind of story |
| --- | --- | --- |
| Now | 3 | Main path |
| 2 | 8 | |
| 3 | 21 | Companion stories |
| 4 | 24 | Stories with a choice |
| 5 | about 45 | Mixed review, chosen for her |

Stages are ordered by what each one teaches us, not by dates. Dates can be set after Stage 3, when the time for one story has been measured.

## Risks

| Risk | What we do |
| --- | --- |
| The microphone understands her poorly | Stage 0 comes first. A parent can always fill words |
| No fluent reader has time | Keep batches to three stories; do not open unchecked ones |
| Recipes make every story feel the same | One hand-made special moment in each story |
| Extras distract from reading | Everything new happens because she read something, and waits until the sentence is done |
| The game draws wrong conclusions from misheard words | Use history only to choose practice. Never show it to her, and never call it a pronunciation score |

## Decisions for the owner

| Question | Suggested answer |
| --- | --- |
| Who is it for during Stages 0 to 5? | Your family only |
| Who approves Hindi text, and have the 15 stories been checked by a fluent reader? | Name one person, and record approval as for Kannada |
| Is a garden that fills with friends a welcome reward? | Yes, leading to the birthday |
| Hindi first, or Hindi and Kannada together? | Hindi first, to settle the route; then Kannada |
| Who records the help words? | A family voice, recorded in batches with each set of stories |
