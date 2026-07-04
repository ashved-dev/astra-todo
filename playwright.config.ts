import { existsSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";

const chromiumExecutable = "/usr/bin/chromium";

export default defineConfig({
  testDir: "tests/e2e",
  reporter: [["list"]],
  timeout: 120_000,
  expect: {
    timeout: 10_000
  },
  use: {
    trace: "on-first-retry"
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        launchOptions: existsSync(chromiumExecutable)
          ? {
              executablePath: chromiumExecutable
            }
          : undefined
      }
    }
  ]
});
