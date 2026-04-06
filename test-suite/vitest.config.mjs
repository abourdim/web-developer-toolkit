import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    include: ['tests/unit/**/*.test.{js,mjs}'],
    coverage: {
      provider: 'v8',
      include: ['script.js'],
      thresholds: { statements: 60, branches: 50, functions: 50, lines: 60 },
    },
    globals: true,
  },
});
