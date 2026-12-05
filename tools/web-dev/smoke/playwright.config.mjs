import { defineConfig } from '@playwright/test'

const production = process.env.WEB_SMOKE_MODE === 'production'

export default defineConfig({
  testDir: './tests',
  outputDir: production ? './results/production' : './results/development',
  reporter: 'list',
  workers: 2,
  use: {
    browserName: 'chromium',
    launchOptions: {
      executablePath: process.env.CODEX_CHROMIUM_EXECUTABLE || '/usr/bin/chromium',
    },
  },
  webServer: [
    { command: 'npm run serve:static', url: 'http://127.0.0.1:4173' },
    {
      command: production ? 'npm run preview:vite' : 'npm run dev:vite',
      url: 'http://127.0.0.1:5173',
    },
    {
      command: production ? 'npm run start:next' : 'npm run dev:next',
      url: 'http://127.0.0.1:3000',
      env: { NEXT_TELEMETRY_DISABLED: '1' },
      timeout: 120_000,
    },
  ],
})
