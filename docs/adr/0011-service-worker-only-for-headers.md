# 0011. A service worker that only adds two headers

Accepted 1 January 2027. Decided while building TinyASR.

TinyASR is about twice as fast with several processor cores. Browsers allow that only on pages sent with two special headers, which GitHub Pages cannot send. So `public/sw.js` adds them inside the browser.

**Options not chosen:** using one core, which is slower; moving to a host that can send headers, which means a new account.

**Consequences:** the page loads once more by itself on the first visit. The file must not store anything, or people could be left with an old version of the game. If the game moves to a host that can send the headers, delete it.
