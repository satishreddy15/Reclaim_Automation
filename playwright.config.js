import { defineConfig, devices } from "@playwright/test";

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({

  timeout: 45000,

  /* Run tests in files in parallel */
  fullyParallel: true,

  /* Fail the build on CI if test.only is left in code */
  forbidOnly: !!process.env.CI,

  /* Run single worker on CI */
  workers: process.env.CI ? 1 : undefined,

  /* HTML Report */
  reporter: 'html',

  /* Shared settings for all projects */
  use: {
    baseURL: "https://dev-web.helloreclaim.com/",
    headless: false,

    /* Capture screenshots and videos on failure */
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',

    // /* Collect trace when retrying failed test */
    // trace: 'on-first-retry',
      /* Collect trace for every test */
  trace: 'on',
  },

  /* Configure projects for browsers */
  projects: [

    {
      name: 'chromium',
      use: { browserName: 'chromium' }
    },

    // {
    //   name: 'firefox',
    //   use: { browserName: 'firefox' }
    // },

    // {
    //   name: 'webkit',
    //   use: { browserName: 'webkit' }
    // },

    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // }

  ]

});


