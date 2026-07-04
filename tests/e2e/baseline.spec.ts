import { expect, test } from "@playwright/test";
import { execFile, spawn, type ChildProcessWithoutNullStreams } from "node:child_process";

const port = 3210;
const baseURL = `http://127.0.0.1:${port}`;

function runScript(name: string): Promise<void> {
  return new Promise((resolve, reject) => {
    execFile("npm", ["run", name], { timeout: 120_000 }, (error, stdout, stderr) => {
      if (error) {
        reject(new Error(`npm run ${name} failed\n${stdout}\n${stderr}`));
        return;
      }

      resolve();
    });
  });
}

async function waitForApp(): Promise<void> {
  const deadline = Date.now() + 30_000;

  while (Date.now() < deadline) {
    try {
      const response = await fetch(baseURL);
      if (response.ok) {
        return;
      }
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }

  throw new Error("Timed out waiting for production server");
}

test("CI scripts exit successfully in one-shot mode", async () => {
  await runScript("lint");
  await runScript("build");
  await runScript("test");
});

test("root route renders a visible baseline page", async ({ page }) => {
  let server: ChildProcessWithoutNullStreams | undefined;

  try {
    await runScript("build");

    server = spawn("npm", ["run", "start"], {
      env: { ...process.env, PORT: String(port) },
      stdio: "pipe"
    });

    await waitForApp();
    await page.goto(baseURL);

    await expect(page.getByRole("main", { name: "Todoist baseline" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Today" })).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Task navigation" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Add task" })).toBeDisabled();
  } finally {
    server?.kill();
  }
});
