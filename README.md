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

## How to use this starter (step by step)

You can use it for any Angular assessment. The setup is generic; the placeholder home page is replaced each time.

### Once

1. Clone the repo, then run `npm install` and `npx playwright install chromium`.
2. Run `npm start` and open http://localhost:4200 to check it works.

### Before each interview (the evening before)

3. Make a fresh copy for that interview so this template stays clean:
   `git clone https://github.com/tlavrova/angular-assessment-starter.git <company>-assessment`
   then `cd <company>-assessment && npm install`.
4. Check it runs: `npm start` and `npm run test:ci`.
5. Reread the "Running order inside a live assessment" in the prep doc.

### In the interview

6. Paste the assignment into `ASSIGNMENT.md`. Save a reference design as `reference-ui.png`.
7. Start Claude in the folder (it reads `CLAUDE.md` automatically) and send:
   `Read ASSIGNMENT.md. Follow CLAUDE.md. Give me the plan only, no code.`
8. Check the plan, say it out loud to the interviewer, then reply `go`.
9. Build step by step with the short prompts in `ASSIGNMENT.md`. After each step Claude gives
   three bullets on what changed and why: retell them in your own words.
10. Run the app after each step and read the files Claude wrote.

### Last 10 minutes

11. Run `npm run test:ci`, `npm run lint` and, if time allows, `npm run e2e`.
12. Demo the flow with the keyboard only and describe one accessibility check.
13. Fill in "Assumptions and decisions" below. Ask Claude for the demo script if needed.

### If they give you their own project

- Copy `CLAUDE.md` and `.claude/skills/` into it, delete the "This repo is already set up"
  section from `CLAUDE.md`, and keep their Angular version and tooling.

### Keeping the starter up to date

- New Angular version: `ng update @angular/core @angular/cli @angular/material`.
- Update the official Angular skills: `npx skills update`.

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
