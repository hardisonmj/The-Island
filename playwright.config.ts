// Automated QA for ISLAND. Runs the real game in a phone-sized Chromium (same approach as Dino World).
// Local: npm test   ·   Against a deploy: BASE_URL=https://... npx playwright test
import { defineConfig } from '@playwright/test';

const BASE = process.env.BASE_URL || 'http://localhost:8765';

export default defineConfig({
  testDir: 'tests',
  // CI's software GPU renders slowly; wait on game state, never on wall-clock timing.
  timeout: process.env.CI ? 300_000 : 120_000,
  expect: { timeout: 30_000 },
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  outputDir: 'test-results',
  use: {
    baseURL: BASE,
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    screenshot: 'only-on-failure',
    launchOptions: {
      executablePath: process.env.CHROME_PATH || undefined,
      args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
    },
  },
  webServer: process.env.BASE_URL
    ? undefined
    : { command: 'npm run build && npm run preview', url: 'http://localhost:8765/', reuseExistingServer: !process.env.CI, timeout: 180_000 },
});
