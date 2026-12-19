import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';
import { hrmEnvironment } from './src/config/environment';

/**
 * Central Playwright configuration for test discovery, browser selection,
 * environment URL selection, artifacts, and report formats.
 */
export default defineConfig({
  testDir: './src/test',
  fullyParallel: false,
  workers: 1,
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
  ],
  use: {
    baseURL: hrmEnvironment.baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
