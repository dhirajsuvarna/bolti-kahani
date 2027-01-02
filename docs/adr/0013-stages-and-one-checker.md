# 0013. Every language follows stages of three stories, checked by one checker

Accepted 2 January 2027. Decided by the owner.

Stories come in stages of three. The first story brings in a new sign, the second adds another, and the third mixes them. `stories/<language>/stages.json` holds the order for each language, because the scripts differ: Tamil has no vocalic r, and the southern languages have a short and a long e.

One checker reads these plans. It also reports a sign that a plan forgot. Bringing back earlier signs is a suggestion and never makes it fail: the story comes first.

The skill `create-stories` writes the stories. After the checker, a separate reviewer reads only the text, because a script cannot hear that a sentence sounds odd.

**Options not chosen:** a new checker for each language, written by the skill. The same mistake could then be in both the story and its checker.

**Consequences:** a wrong plan makes every story of that language wrong, so a teacher or fluent reader has to confirm it. The reviewer is also a computer, so a fluent reader still approves each story.
