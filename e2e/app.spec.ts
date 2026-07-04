import { expect, test } from "@playwright/test";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const exec = promisify(execFile);

test("serves the Todoist2 root screen through the fullstack app", async ({ request }) => {
  const response = await request.get("/");
  const html = await response.text();

  await expect(response).toBeOK();
  expect(html).toContain("Todoist2");
  expect(html).toContain("/assets/");
});

test("health endpoint returns ok", async ({ request }) => {
  const response = await request.get("/api/health");

  await expect(response).toBeOK();
  await expect(await response.json()).toEqual({ status: "ok", service: "todoist2" });
});

test("ci scripts exit without watch mode", async () => {
  for (const script of ["lint", "build", "test"]) {
    const result = await exec("npm", ["run", script], {
      cwd: process.cwd(),
      timeout: 120_000
    });

    expect(result.stderr).not.toContain("Waiting for file changes");
  }
});
