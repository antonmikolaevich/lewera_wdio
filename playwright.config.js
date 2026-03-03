// playwright.config.js
const { devices } = require('@playwright/test');

/** @type {import('@playwright/test').PlaywrightTestConfig} */
module.exports = {
  globalSetup: require.resolve('./setup.js'),
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36',
      },
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:114.0) Gecko/20100101 Firefox/114.0',
      },
    },
  ],
  use: {
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36',
  viewport: { width: 1280, height: 800 },
    storageState: 'state.json',
    screenshot: 'only-on-failure', // Automatically capture screenshots on test failure
    trace: 'on-first-retry',       // Optional: collect trace on first retry for debugging
  },
  reporter: [
    ['html', { open: 'never', outputFolder: 'test-report', attachments: true }]
  ],
  testDir: './tests',              // Directory containing tests
  timeout: 30000,                  // Test timeout (optional)
};

