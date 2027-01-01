# 0003. Plain TypeScript and Vite, with no framework

Accepted 31 December 2026. Decided in the starting requirements.

The game is pictures, text and sound, with a few simple screens. A framework such as React would add weight and rules without solving a problem we have. So the screens are built with a small helper (`src/ui/dom.ts`), and movement uses the browser's own animation tools.

**Consequences:** there is no ready-made library of screen parts. Anything new is written by hand.
