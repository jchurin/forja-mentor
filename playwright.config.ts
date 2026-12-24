import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.E2E_PORT ?? 3100);
const baseURL = `http://localhost:${PORT}`;
// Permite usar un Chrome del sistema (CI/sandbox). Si no, usa el Chromium de Playwright.
const executablePath = process.env.PW_CHROMIUM_PATH || undefined;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  workers: process.env.CI ? 2 : 3,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  timeout: 30_000,
  expect: { timeout: 7_000 },
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    locale: "es-ES",
    launchOptions: { executablePath },
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "tablet", use: { ...devices["Desktop Chrome"], viewport: { width: 820, height: 1180 }, hasTouch: true, isMobile: false } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `node e2e/reset-db.mjs && npm run build && npx next start -p ${PORT}`,
    url: baseURL,
    timeout: 240_000,
    reuseExistingServer: !process.env.CI,
    env: {
      APP_URL: baseURL,
      DATABASE_PATH: "./data/e2e.db",
      AUTH_IP_LIMIT: "100000",
      GOOGLE_CLIENT_ID: "",
      GOOGLE_CLIENT_SECRET: "",
      NEXT_TELEMETRY_DISABLED: "1",
      // Permite apuntar el runner a una imagen local de pruebas (p.ej. en CI sin acceso a Docker Hub)
      ...(process.env.RUNNER_IMAGE_ALL ? { RUNNER_IMAGE_ALL: process.env.RUNNER_IMAGE_ALL } : {}),
      RUNNER_CONCURRENCY: "3",
      ADMIN_EMAILS: "admin-e2e@example.com",
      DONATE_CAFECITO_URL: "https://cafecito.app/forja-e2e",
      DONATE_GITHUB_URL: "https://evil.example/no-se-muestra",
      MP_API_BASE: "http://127.0.0.1:3199",
      MP_ACCESS_TOKEN: "e2e-token",
      MP_WEBHOOK_SECRET: "e2e-webhook-secret",
      GOOGLE_PLAY_API_BASE: "http://127.0.0.1:3198",
      GOOGLE_PLAY_TEST_TOKEN: "e2e-play-token",
      GOOGLE_PLAY_SERVICE_ACCOUNT: '{"client_email":"e2e@example.iam.gserviceaccount.com","private_key":"no-se-usa"}',
      ANDROID_CERT_SHA256: "AA:BB:CC:DD:EE:FF:00:11:22:33:44:55:66:77:88:99:AA:BB:CC:DD:EE:FF:00:11:22:33:44:55:66:77:88:99",
    },
  },
});
