import { execSync, spawn, spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test, expect } from '@playwright/test';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('planned use case: docker compose postgres starts', async () => {
  const up = execSync('docker compose up -d postgres', {
    cwd: ROOT_DIR,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  expect(up).toBeDefined();

  const containerId = execSync('docker compose ps -q postgres', {
    cwd: ROOT_DIR,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();

  expect(containerId).not.toEqual('');
});

test('planned use case: server builds without errors', async () => {
  const result = spawnSync('npm', ['run', 'build', '--workspace', 'server'], {
    cwd: ROOT_DIR,
    encoding: 'utf8',
    shell: true,
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  expect(result.status).toBe(0);

  const src = readFileSync(path.join(ROOT_DIR, 'server/src/index.ts'), 'utf8');
  expect(src).toContain('/api/health');
});

test('planned use case: client builds without errors', async () => {
  const result = spawnSync('npm', ['run', 'build', '--workspace', 'client'], {
    cwd: ROOT_DIR,
    encoding: 'utf8',
    shell: true,
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  expect(result.status).toBe(0);
});

test('planned use case: client loads at port 5173', async ({ page }) => {
  const client = spawn('npm', ['run', 'dev', '--workspace', 'client'], {
    cwd: ROOT_DIR,
    env: { ...process.env },
    encoding: 'utf8',
    shell: true,
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  const startedAt = Date.now();
  let loaded = false;
  const timeoutMs = 15000;

  while (Date.now() - startedAt < timeoutMs) {
    try {
      const response = await fetch('http://127.0.0.1:5173/');
      if (response.ok) {
        loaded = true;
        break;
      }
    } catch {
      // Retry until timeout.
    }

    await new Promise((resolve) => {
      setTimeout(resolve, 250);
    });
  }

  try {
    expect(loaded).toBe(true);
    await page.goto('/');

    await expect(page.getByText('Astra Todo Scaffold')).toBeVisible();
    await expect(page.getByRole('button', { name: /shadcn button works/i })).toBeVisible();
  } finally {
    client.kill('SIGTERM');
  }
});

test('planned use case: missing .env file logs a clear startup error', async () => {
  const env = { ...process.env };
  delete env.DATABASE_URL;
  delete env.JWT_SECRET;
  delete env.CLIENT_URL;
  delete env.PORT;

  const result = spawnSync('npm', ['run', 'dev', '--workspace', 'server'], {
    cwd: ROOT_DIR,
    env,
    encoding: 'utf8',
    shell: true,
    stdio: ['ignore', 'pipe', 'pipe'],
    timeout: 5000,
  });

  expect(result.status).not.toBe(0);
  expect(`${result.stdout ?? ''}${result.stderr ?? ''}`).toContain(
    'Create a .env file based on .env.example',
  );
});
