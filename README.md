# Workflow repo for the CA

This is a fork of the Noroff workflow course assignment repo. The goal was to set up proper development tools and write tests for the project.

## Getting started

Clone the repo and install dependencies:

```bash
git clone https://github.com/Nicklasoeen/workflow-repo-ca.git
cd workflow-repo-ca
npm install
```

## Environment variables

Create a `.env` file in the root of the project. See `.env.example` for the required variables:

ADMIN_EMAIL=
ADMIN_PASSWORD=

## Scripts

| Script                | Description                           |
| --------------------- | ------------------------------------- |
| `npm run dev`         | Starts the Tailwind CSS watcher       |
| `npm test`            | Runs unit tests with Vitest           |
| `npx playwright test` | Runs end-to-end tests with Playwright |

## Testing

### Unit tests (Vitest)

Tests for `isActivePath` and `getUsername` in the utils folder. Run with `npm test`.

### E2E tests (Playwright)

Tests login functionality and venue navigation. Make sure the local server is running before running Playwright tests:

```bash
npx serve .
```

Then in a separate terminal:

```bash
npx playwright test
```

## Pre-commit hooks

Husky runs lint-staged on every commit. HTML files get formatted with Prettier, and JavaScript files get formatted and linted.
