# 0004. A public GitHub project, published by GitHub Pages after every check passes

Accepted 31 December 2026. Decided by the owner (public project, publishing); GitHub Pages was suggested and is in use, but still to be confirmed as the long-term host.

GitHub Pages is free, needs no extra account, and serves the secure address that browsers require before they allow the microphone. Every push to `main` runs all the checks, and the site is published only if they pass.

**Consequences:** anyone can read the code and stories, so her recordings, the lists of what the microphone heard, and any keys must never be put in git. GitHub Pages cannot send special headers, which led to [0011](0011-service-worker-only-for-headers.md).
