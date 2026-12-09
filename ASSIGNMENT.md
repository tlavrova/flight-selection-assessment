# Live Coding Assignment: Airline Flight Selection

Time limit: 1 hour

Build a single-page flight-selection experience using Angular. Focus on a working core flow,
accessible interactions, and a few meaningful unit tests, not a complete booking application.

## Scenario

A customer is choosing a flight from a list of available options. Use local mock data; no
backend is needed.

## Requirements

Create one page that includes:

- A simple search summary, such as route, dates, and passenger count.
- A list of flight options showing airline, departure and arrival times, duration, stops, and price.
- A control to sort flights by price or duration.
- A way to select a flight.
- A booking summary that updates to show the selected flight and price.

Use Angular Material components where appropriate. The page should remain usable on a narrow screen.

## Accessibility

- Use semantic headings and properly labelled controls.
- Make all functionality keyboard-accessible, with a visible focus indicator.
- Clearly indicate which flight is selected; do not rely on color alone.
- Announce meaningful selection or result updates where appropriate.

Before the end of the session, briefly demonstrate keyboard use and describe one accessibility
check you performed. An automated scan is welcome if time permits.

## Tests

Add at least two unit tests for meaningful behavior, for example:

- Sorting flights by price.
- Selecting a flight updates the booking summary.

Tests should be runnable with a documented command.

## Scope and assumptions

- Mock data is fine.
- No real search, payment, routing, or backend integration is expected.
- Prioritize a working, accessible flow over visual polish or extra features.
- You may use an existing Angular project or scaffold one if time allows. Explain any setup assumptions.

## Suggested time allocation

- 5 minutes: clarify requirements and plan
- 35 minutes: implement the page and interactions
- 10 minutes: add tests
- 10 minutes: run the app, verify keyboard behavior, and explain your choices

## Evaluation

Functional completeness, Angular and Angular Material usage, accessibility awareness, test
quality, and how you prioritize and explain your decisions.

## Reference UI

"Choose your flight" page: search summary card (From / To / Dates / Passengers), "N flights"
heading with a "Sort by" select, flight cards (airline, times, duration, stops) each with
Basic / Main / Flexible fare buttons, and a "Your selection" summary (flight fare, taxes and
fees, total) with a Continue button.

# Extra context from me

- Time limit: 60 minutes (leave the last 10 for the demo).
- Interviewer cares about: <!-- e.g. accessibility, tests, Material, explaining decisions -->
- Existing project: <!-- yes, path / no, scaffold a new one -->
- Reference UI: <!-- describe it or save the image as reference-ui.png in the repo root -->

---

# Kickoff prompts (short, for a small input box)

Rules live in CLAUDE.md / the angular-live-coding skill, so each prompt stays one line.

1. `Read ASSIGNMENT.md (and reference-ui.png if present). Follow CLAUDE.md. Give me the plan only, no code.`
2. `Go: step 1, models, mock data, pure helpers and the store. Run ng build.`
3. `Step 2: page component and layout.`
4. `Step 3: presentational components.`
5. `Step 4: accessibility pass. List what you changed.`
6. `Step 5: unit tests and README. Run ng test --watch=false.`
7. `Give me the 5-line demo script and 3 decisions I should explain.`

Lost? `Which step am I on in the README playbook, and what's next?`

If something breaks: `ng build fails with <paste error>. Fix only that, explain in one line.`
