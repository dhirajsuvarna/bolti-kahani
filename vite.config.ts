import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Relative addresses, so the site works from any folder on any host.
  base: './',
  build: {
    target: 'es2022',
    assetsInlineLimit: 0,
    rollupOptions: { input: ['index.html', 'check-kannada.html', 'compare-speech.html'] },
  },
  test: { include: ['tests/**/*.test.ts'] },
});
