const { defineConfig } = require('vitest/config');

module.exports = defineConfig({
  test: {
    environment: 'node',
    globals: true,
    fileParallelism: false,
    hookTimeout: 180000,
    testTimeout: 15000,
    setupFiles: ['./tests/setup.js']
  }
});
