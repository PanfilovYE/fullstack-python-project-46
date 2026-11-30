import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      reportsDirectory: './coverage',
      include: ['src/**/*.js', 'index.js'],
      exclude: [
        'node_modules/',
        '**/*.test.js',
        '**/*.spec.js',
        'bin/',
        'vitest.config.js',
        'eslint.config.js',
      ],
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80,
      },
    },
  },
})
