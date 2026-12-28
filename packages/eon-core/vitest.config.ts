import { defineConfig } from 'vitest/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const aliasPlugin = {
  name: 'alias-stencil',
  resolveId(source, importer) {
    if (source === '@stencil/core') {
      return path.resolve(__dirname, 'src/virtual-stencil-core.ts');
    }
    if (source === '@stencil/core/testing') {
      return path.resolve(__dirname, 'src/virtual-stencil-testing.ts');
    }
    return null;
  },
};

export default defineConfig({
  plugins: [aliasPlugin],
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
  },
  server: {
    fs: {
      allow: ['src'],
    },
  },
});
