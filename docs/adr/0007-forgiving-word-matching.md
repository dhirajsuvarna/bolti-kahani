# 0007. Match whole words by sound, and forgivingly

Accepted 31 December 2026. Decided in the starting requirements.

Speech services often misspell a child's words. So the game compares sounds rather than spelling: short and long vowels count as equal, as do pairs such as ट and त. Extra accepted spellings are kept in `alternatives.json`. It also fills a word while the service is still guessing, so that the game feels quick.

**Consequences:** the game accepts some words she did not say exactly, and cannot tell whether she knows ि from ी. An early guess can fill a word that the final text no longer has. Nothing in the game may be called a pronunciation score.
