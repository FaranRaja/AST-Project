// @ts-check
const { defineConfig, devices } = require('@playwright/test');

const authFile = 'playwright/.auth/user.json';

module.exports = defineConfig({
  testDir: './tests',
  // One worker: the demo app keeps its data in memory and all tests share it.
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  expect: { timeout: 7000, toHaveScreenshot: { maxDiffPixelRatio: 0.02 } },
  use: {
    baseURL: 'http://localhost:3000',
    screenshot: 'on',
    video: 'on',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'node app/server.js',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'setup', testMatch: /auth\.setup\.js/ },
    { name: 'api', testDir: './tests/api' },
    ...[
      ['chromium', devices['Desktop Chrome']],
      ['firefox', devices['Desktop Firefox']],
      ['webkit', devices['Desktop Safari']],
    ].map(([name, device]) => ({
      name: String(name),
      testIgnore: /tests[\\/]api[\\/]/,
      use: { ...Object(device), storageState: authFile },
      dependencies: ['setup'],
    })),
  ],
});
