# Angular assessment starter

A ready-to-go Angular 22 project for timed live-coding assessments, set up for working with Claude.

## What's included

| Area                  | Setup                                                                                                     |
| --------------------- | --------------------------------------------------------------------------------------------------------- |
| Framework             | Angular 22 (standalone, zoneless, OnPush by default)                                                      |
| UI                    | Angular Material with a Material 3 theme                                                                  |
| Styles                | SCSS; shared partials in `src/styles/` (`breakpoints`, `a11y`)                                            |
| Unit tests            | Vitest via `ng test`                                                                                      |
| E2E and accessibility | Playwright + `@axe-core/playwright`                                                                       |
| Code quality          | ESLint (angular-eslint, incl. template accessibility rules), Prettier                                     |
| AI                    | `CLAUDE.md` rules, `angular-live-coding` skill, official Angular skills, Angular MCP server (`.mcp.json`) |

## First-time setup

```bash
npm install
npx playwright install chromium   # browsers for e2e tests
```

## Commands

| Task                                | Command                             |
| ----------------------------------- | ----------------------------------- |
| Run the app (http://localhost:4200) | `npm start`                         |
| Production build                    | `npm run build`                     |
| Unit tests, watch mode              | `npm test`                          |
| Unit tests, run once                | `npm run test:ci`                   |
| Lint                                | `npm run lint`                      |
| Format                              | `npm run format`                    |
| E2E + accessibility scan            | `npm run e2e` (or `npm run e2e:ui`) |

## Using it in an assessment

1. Copy or clone this repo into a new folder and run `npm install` (do this before the interview).
2. Paste the assignment into `ASSIGNMENT.md` (save a reference screenshot as `reference-ui.png`).
3. Start Claude in the repo and send the first kickoff prompt from `ASSIGNMENT.md`:
   `Read ASSIGNMENT.md. Follow CLAUDE.md. Give me the plan only, no code.`
4. Approve the plan, then build step by step with the short prompts listed in `ASSIGNMENT.md`.
5. Replace `src/app/features/home` with the feature and update `src/app/app.routes.ts`.

## Structure

```
src/
  app/
    core/          models, mock data, services (store, data)
    features/      one folder per feature: page + components/
    shared/        reusable UI and pure utils
    app.*          shell: skip link, header, <main>
  styles/          _breakpoints.scss, _a11y.scss
  styles.scss      Material theme and global a11y defaults
e2e/               Playwright tests with axe scans
```

## Assumptions and decisions (fill in during the assessment)

- Assumptions:
- Trade-offs:
- Accessibility checks done:
- With more time I would:
