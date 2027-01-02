---
name: create-stories
description: Writes reading stories for a child in an Indian language, three for each stage of matras, and checks and rewrites them until they pass. Use when the user types /create-stories or asks for stories in a new language, or for the next stage of a language.
argument-hint: <language> [stage]
---

# Create stories

Write the stories of one language, stage by stage, with no help from the user until the end.

- **Language** (required): a name or code, such as `marathi` or `mr`. If it is missing, ask for it and stop.
- **Stage** (optional): a number. Without it, write every stage that has no stories yet, in order.

Codes: hi Hindi, mr Marathi, gu Gujarati, bn Bengali, as Assamese, or Odia, pa Punjabi, ta Tamil, te Telugu, kn Kannada, ml Malayalam. If the script is not in `SCRIPTS` in `tools/story-rules.mjs` (Urdu, for example), say that the checker cannot read it yet and stop.

Never edit `tools/story-rules.mjs` or `tools/check-stories.mjs` to make a story pass. If a rule looks wrong for the language, finish what you can and report it.

## 1. The stage plan

If `stories/<code>/stages.json` exists, use it as it is. Otherwise write it. `stories/hi/stages.json` and `stories/kn/stages.json` are examples.

- `letters`: every vowel letter and consonant in everyday use. She knows these before story 1.
- `stages`: each has `adds`, with one list for each of its three stories. Story 1 brings in the first new sign, story 2 the second, and story 3 mixes them. With three new signs, each story adds one. With one, all three practise it.
- `leftOut`: every other sign and letter of the script, with the reason.
- `joined`: `"doubled"` in a stage that allows doubled letters (ಕ್ಕ) but no other joined letters.
- `confirmed`: always `false`. Only the user may change it.

Start from this order, and change it where the language needs it:

| Stage | Signs | Look out for |
| --- | --- | --- |
| 1 | aa | |
| 2 | i, ii | |
| 3 | u, uu | |
| 4 | vocalic r | Punjabi and Tamil have none: leave the stage out |
| 5 | e, ai | Southern languages have a short and a long e: three signs |
| 6 | o, au | The same for o |
| 7 | nasal signs | Punjabi has tippi and bindi, then addak |
| 8 | joined letters, dotted letters, visarga | Southern languages: doubled letters first |

Tamil needs its dot (்) in stage 2, because most everyday words use it. In any language, if stage 1 or 2 cannot make natural sentences without a sign, move that sign earlier and say so at the end.

Run `node tools/check-stories.mjs <code>` and correct the plan until it has no problems.

## 2. Write a stage

`node tools/draft-stories.mjs brief <code> <stage>` says what each of the three stories may use. Never replace a story that is in the game, or a draft the user has not asked you to redo: say that it exists and go to the next stage.

**First make a word list.** Write 40 or more everyday words, verbs included, that use only what is allowed. Build the plot from those words. A plot chosen first leads to forced sentences.

**A good story here**

- has a small problem and a funny turn, and ends kindly: nobody is hurt, punished or laughed at.
- stars Uma, who is six, with one or two friends: Nani, Ma, Papa, Amrita, and animals that walk and talk. Use what this language calls these relatives. Look through `stories/*/` so that you do not repeat a plot.
- can be followed from the words alone. If only the picture explains why something happened, say it in the text.
- treats everyone kindly: no one is left out, feared or called dirty because of a colour or a shape. Where someone is sad, a friend stays beside them.
- cannot be misread as an injury. In Marathi, "the crow slipped, the crow became red" sounded like blood, though it was paint.
- shows one thing happening in each sentence, because every sentence is animated.
- uses short sentences and says its main words again and again. Children like the repetition and need it.
- has six scenes, with one to three sentences in each.

**The story comes before the sign.** Never bend a sentence to fit in a matra, and never use a wrong tense, a missing word or an odd word to avoid one. If a sentence needs a sign she has not learnt, tell that moment in another way. Two lessons from Hindi: "यह फूल गया!" was meant as "this flower is gone" but says "this swelled up", and "जूता कूद रहा था!" used the past for something happening now, only to avoid है.

Write in the everyday spoken language of a family, not in textbook style, and not as a translation of a Hindi story.

Save each story as `stories/<code>/drafts/day-NN.json`, where NN is its place in the whole plan:

```json
{
 "day": 1,
 "title": "", "titleEnglish": "", "color": "#ffd45c",
 "pictureWords": [{ "word": "", "picture": "what to draw" }],
 "scenes": [
  { "scene": 1, "picture": "where it happens and who is there",
    "sentences": [{ "text": "", "animation": "what moves" }],
    "roman": "", "english": "" }
 ],
 "parentQuestion": "one or two questions in English"
}
```

Use four picture words, all of them words from the story. Leave out `words`, `wordCount` and `newSigns`: `node tools/draft-stories.mjs tidy <code>` fills them in.

## 3. Check, review, rewrite

Repeat for each stage, at most five times for each story:

1. **Checker.** Run `tidy`, then `node tools/check-stories.mjs <code> <stage>`. Correct every problem. Weigh each suggestion and follow it only if the story stays natural.
2. **Reviewer.** When there are no problems, start one fresh agent for the stage (general-purpose). Give it only the output of `node tools/draft-stories.mjs blind <code> <stage>` and the instructions below. Do not show it the English, the plot, the allowed letters or earlier reviews.
3. Compare its English with what you meant. Rewrite every sentence that it calls wrong or odd, or that it understood differently, and every part of a story that it finds unclear, frightening or unkind. It does not know which signs are allowed, so its own sentence may not fit: say the same thing in another way. Then start again at 1, with a new agent. If all that changed is that you took the reviewer's own sentences, the checker alone is enough.

A stage is finished when the checker has no problems and the reviewer finds nothing wrong, odd, unclear or unkind. Advice about pictures goes into the scene's `picture` note and needs no new round. If the reviewer says that a sentence is acceptable and only mildly odd, and you have tried another way, keep it and add a doubt. After five rounds, keep the best version that passes the checker and list what is left in the story's `"doubts"`, as sentences in English. A story that still breaks a rule of the checker is not kept: delete that draft and report it.

Instructions for the reviewer:

> You are a strict native editor of <language> books for six-year-olds. Below are short stories for a child who is learning to read. The words are simple on purpose; do not ask for richer ones. For each numbered sentence give: (1) what it says in English, literally; (2) OK, ODD or WRONG; (3) for ODD and WRONG, the reason and a more natural sentence. Check spelling, gender and number agreement, tense, case endings, word order, and whether a family would really say it. ODD means correct but unnatural. Then say for each story whether the events follow from one another using the words alone, and whether anything could frighten or hurt a child or teach something unkind. Say when you are not sure. Do not read any files.

## 4. Finish

When every stage is done:

1. Run `node tools/draft-stories.mjs page <code>` and `npm run stories`.
2. Tell the user, in plain words: a link to the page; the stories, with one line on each; the order of the stages and why it differs from Hindi, if it does; every doubt; and any story that was given up.
3. Say that the stories are drafts. A fluent reader must approve the text, and a teacher or reader should confirm the order of the stages. Neither you nor the reviewer can do that.

Do not draw, animate, commit, or add the language to the game.
