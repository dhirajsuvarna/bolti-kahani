import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Relative addresses, so the site works from any folder on any host.
  base: './',
  build: { target: 'es2022', assetsInlineLimit: 0 },
  test: { include: ['tests/**/*.test.ts'] },
});
