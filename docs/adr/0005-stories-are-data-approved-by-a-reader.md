# 0005. Stories are data files, and a fluent reader approves the text

Accepted 31 December 2026. Decided in the starting requirements; the approval step for Kannada by the owner.

Each story is a file in `stories/<language>/`, holding its words, scenes and notes. Code never contains story text. A check makes sure that each day uses only the letters taught so far. Kannada drafts are marked `"checked": false` and stay closed on her path until the owner says a fluent reader has approved them.

**Consequences:** text can be corrected without touching code. A corrected sentence may still need its animation changed: for Kannada stories 2 and 3 the owner chose to draw first and accept that risk.
