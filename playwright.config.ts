import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  workers: 1,
  use: {
    baseURL: "http://127.0.0.1:3427",
    channel: "chrome",
    reducedMotion: "reduce",
    viewport: { width: 1440, height: 900 },
  },
  webServer: {
    command: "npm run start -- --listen tcp://127.0.0.1:3427",
    url: "http://127.0.0.1:3427",
    timeout: 15000,
  },
});
