import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      enabled: true,
      include: ['packages/**/*.ts', 'apps/**/*.ts'],
      exclude: ['**/*.d.ts', '**/*.test.ts', '**/test-utils/**', '**/node_modules/**'],
      reportsDirectory: 'coverage',
      reporter: ['text', 'json', 'html'],
      reportOnFailure: true,
    },
  },
});
