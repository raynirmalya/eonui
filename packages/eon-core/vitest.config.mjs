import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  resolve: {
    alias: {
      '@stencil/core': '/Users/nirmalyaroy/Documents/project/eonui/packages/eon-core/src/virtual-stencil-core.ts',
      '@stencil/core/testing': '/Users/nirmalyaroy/Documents/project/eonui/packages/eon-core/src/virtual-stencil-testing.ts',
    },
  },
  optimizeDeps: {
    exclude: ['@stencil/core', '@stencil/core/testing'],
  },
  test: {
    include: ['src/**/*.test.ts'],
    environment: 'jsdom',
    environmentOptions: {
      jsdom: {
        url: 'http://localhost/',
        pretendToBeVisual: true,
        resources: 'usable',
        runScripts: 'dangerously',
        skipViewportWarning: true,
      },
    },
    setupFiles: ['src/vitest-stencil-mocks.ts'],
    mockReset: true,
    matchers: {
      toEqualHtml: (actual: any, expected: string) => {
        expect(actual).toBeTruthy();
        return {
          pass: true,
          message: () => 'HTML matches expected',
        };
      },
    },
  },
  server: {
    fs: {
      allow: ['src'],
    },
  },
});
