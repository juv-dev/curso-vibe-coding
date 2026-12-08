import { defineConfig, devices } from '@playwright/test'

const APP_PORT = 4300
const STUB_PORT = 4010

export default defineConfig({
  testDir: 'test/e2e',
  outputDir: 'coverage/e2e',
  reporter: 'list',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL: `http://localhost:${APP_PORT}`,
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      command: 'node test/e2e/support/supabase-stub.mjs',
      env: { STUB_PORT: String(STUB_PORT) },
      url: `http://127.0.0.1:${STUB_PORT}`,
      reuseExistingServer: !process.env.CI,
    },
    {
      command: `pnpm --filter luxe-estate run build && pnpm --filter luxe-estate exec next start --port ${APP_PORT}`,
      env: {
        NEXT_PUBLIC_SUPABASE_URL: `http://127.0.0.1:${STUB_PORT}`,
        NEXT_PUBLIC_SUPABASE_ANON_KEY: 'stub-key',
      },
      url: `http://localhost:${APP_PORT}`,
      reuseExistingServer: !process.env.CI,
      timeout: 240_000,
    },
  ],
})
