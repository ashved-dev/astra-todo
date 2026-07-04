# Todoist Room3

A local-first Todoist-style web application scaffolded with Next.js and TypeScript.

## Scripts

- `npm run lint` - run ESLint once.
- `npm run build` - create a production Next.js build.
- `npm run test` - run unit tests once with Vitest.
- `npm run start` - serve the production build on `0.0.0.0:$PORT`.
- `npm run e2e` - run Playwright end-to-end checks once.

## Project Structure

- `src/app` - Next.js App Router routes, global styles, and page shells.
- `src/components` - reusable UI components for the task experience.
- `src/domain` - task domain types, seed data, and local-first business logic.
- `tests/unit` - focused unit tests for domain and UI helpers.
- `tests/e2e` - Playwright tests for primary browser flows and CI script contracts.
