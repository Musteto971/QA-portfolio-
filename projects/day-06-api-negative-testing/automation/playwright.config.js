// @ts-check
const { defineConfig } = require('@playwright/test');

/**
 * API-only Playwright configuration.
 * The tests use the `request` fixture (APIRequestContext), so no browser
 * needs to be installed or launched.
 */
module.exports = defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  expect: {
    timeout: 5000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: 'list',
  use: {
    baseURL: 'https://jsonplaceholder.typicode.com',
    extraHTTPHeaders: {
      Accept: 'application/json',
    },
  },
});
