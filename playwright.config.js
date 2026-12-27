import { defineConfig, devices } from '@playwright/test';
import { e2eEnv, E2E_PORT, E2E_BASE_URL } from './e2e/env.js';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './e2e',
  globalSetup: './e2e/global-setup.js',

  // Testler aynı SQLite veritabanını paylaştığı için sıralı çalışır.
  fullyParallel: false,
  workers: 1,

  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  timeout: 30_000,
  expect: { timeout: 7_000 },

  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]],
  outputDir: 'test-results',

  use: {
    baseURL: E2E_BASE_URL,
    locale: 'tr-TR',
    timezoneId: 'Europe/Istanbul',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  // Laravel'i test veritabanıyla ayağa kaldırır. Geliştirme sunucusu (ör. 8000'de
  // çalışan bir php artisan serve) yanlış veritabanına bağlanmasın diye mevcut
  // sunucu yeniden kullanılmaz.
  webServer: {
    command: `php artisan serve --host=127.0.0.1 --port=${E2E_PORT}`,
    url: `${E2E_BASE_URL}/login`,
    reuseExistingServer: false,
    env: e2eEnv,
    timeout: 120_000,
    stdout: 'pipe',
    stderr: 'pipe',
  },
});
