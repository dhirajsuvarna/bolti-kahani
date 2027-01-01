// Lets the page use several processor cores, which speech recognition on the device needs to keep up with her.
// Browsers allow that only with these two headers, and GitHub Pages cannot send them. Nothing is stored here.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (new URL(request.url).origin !== self.location.origin) return;
  if (request.cache === 'only-if-cached' && request.mode !== 'same-origin') return;
  e.respondWith(
    fetch(request).then((answer) => {
      if (!answer.status) return answer;
      const headers = new Headers(answer.headers);
      headers.set('Cross-Origin-Opener-Policy', 'same-origin');
      headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
      const { status, statusText } = answer;
      return new Response([204, 205, 304].includes(status) ? null : answer.body, { status, statusText, headers });
    }),
  );
});
