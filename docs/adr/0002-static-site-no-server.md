# 0002. A static website, with no server, accounts or database

Accepted 31 December 2026. Decided in the starting requirements.

The game is a set of files that run in the browser. Progress, settings and recordings stay on the device. This costs nothing to run, needs no login, and leaves no child's data for us to protect.

**Options not chosen:** a server with accounts, which would share progress between devices but would mean holding a child's data.

**Consequences:** progress does not follow her to another device, and clearing the browser's data deletes it. A speech service that needs a secret key cannot be used without adding a small server, which would need a new decision.
