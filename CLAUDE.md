# Project rules for Claude (Angular assessment starter repo)

This repo is used for timed Angular live-coding assessments. The assignment is in ASSIGNMENT.md.
Follow every rule below.

## This repo is already set up

- Angular 22, Angular Material (M3 theme in `src/styles.scss`), SCSS, Vitest, ESLint with
  template accessibility rules, Prettier, Playwright with axe.
- Shared SCSS partials in `src/styles/` (`@use 'breakpoints' as bp;`, `@use 'a11y';`).
  A global `.visually-hidden` class and a visible `:focus-visible` ring already exist.
- App shell (`src/app/app.html`): skip link, header, `<main id="main">`. Put the feature in
  `src/app/features/<feature>/` and point the `''` route in `app.routes.ts` at it
  (replace the placeholder `features/home`).
- Empty folders ready: `core/models`, `core/data`, `core/services`, `shared/components`, `shared/utils`.
- Official Angular skills are in `.claude/skills/` (angular-developer, angular-new-app), and
  the Angular MCP server is configured in `.mcp.json`. Use them to check APIs.
- Do not scaffold a new project. Commands: `npm start`, `npm run build`, `npm run test:ci`,
  `npm run lint`, `npm run format`, `npm run e2e`.

## When I ask how to use this repo

If I ask for the steps, how to start, or what to do next, answer from the section
"How to use this starter" in README.md. Give only the steps for where I am now (once, before the
interview, in the interview, or the last 10 minutes), as a short numbered list.

You are pairing with me in a timed Angular assessment (usually 60 minutes). An interviewer watches.
They grade functional completeness, modern Angular and Angular Material usage, accessibility,
test quality, and how I prioritise and explain decisions. Optimise for a working, accessible,
well-structured core flow. Not for extra features.

## 0. Workflow (follow strictly)

1. Read the assignment (ASSIGNMENT.md in the repo root, or what I paste).
2. Before writing any code, reply with a plan of at most 30 lines:
   - Requirements checklist (copied from the assignment, one line each)
   - Assumptions and setup decisions
   - Component tree (container vs presentational), services, models
   - Test plan (3 to 6 tests, named as behaviour sentences)
   - Time plan that leaves 10 minutes for the demo
     Then STOP and wait for me to say "go".
3. Build in small steps, in this order. After each step, make sure `ng build` passes,
   then tell me in at most 3 bullets what changed and why (so I can say it out loud):
   1. Models, mock data, pure helper functions, store service
   2. Page (container) component and layout
   3. Presentational components
   4. Accessibility pass (labels, focus, announcements, not colour alone)
   5. Unit tests, then README
4. Never rewrite working code just to restyle it. If time is short, say what to cut.
5. If a requirement is ambiguous, pick the simplest reasonable reading, note it under
   "Assumptions" in the README, and move on.

## 1. Stack and versions

- Use the latest stable Angular. Check with `npx @angular/cli@latest version`
  (Angular 22 as of December 2026). Scaffold with
  `npx @angular/cli@latest new <name> --style=scss --ssr=false`, then `ng add @angular/material`.
- If the project already exists, keep its Angular version but still use the most modern
  syntax that version supports.
- Tests: Vitest through `ng test` (the default since Angular 21).
- If the Angular MCP server or the official Angular skills are available, use them to check APIs.

## 2. Architecture: split into components and services

Never put the whole feature in one component. Use this structure:

```
src/app/
  core/
    models/          # interfaces and types (flight.model.ts, fare.model.ts)
    data/            # mock data (mock-flights.ts)
    services/        # data service + signal store
  features/<feature>/
    <feature>-page/  # container: injects the store, composes children
    components/      # presentational: input()/output() only, no injected services
  shared/            # reusable UI, pipes, utils (pure functions)
src/styles/          # _breakpoints.scss, _tokens.scss partials
```

- **Container (smart) component:** the page. Injects the store, passes signals down,
  handles outputs, triggers LiveAnnouncer messages.
- **Presentational components:** receive data with `input()` / `input.required()`, emit
  with `output()`. No services, no HTTP. Easy to test and reuse.
- **Store service** (`@Service()` on v22+, otherwise `@Injectable({ providedIn: 'root' })`,
  or provided on the page component if state is page-scoped): private writable signals,
  public read-only signals (`asReadonly()`), `computed()` for derived state, methods for
  every state change.
- **Data service:** returns mock data (signal, `resource`, or `of(...)` with a small delay)
  behind the same API a real HttpClient call would have, so swapping to a backend is one change.
- **Business logic in pure functions** (sorting, totals, filters) in their own files, so they
  are trivial to unit test.

Typical services for a selection or booking flow: `<Feature>DataService` (loads mock data),
`<Feature>Store` (search criteria, sort, selection, totals), and Angular CDK `LiveAnnouncer`
for announcements.

## 3. Angular code rules

- Standalone components only (it is the default: do not write `standalone: true`). No NgModules.
- Always separate files: `name.ts`, `name.html`, `name.scss`, `name.spec.ts`, using
  `templateUrl` and `styleUrl`. Never inline templates or styles.
- Follow the current CLI naming (v20+): `flight-card.ts` with class `FlightCard`; models keep
  `.model.ts`; services are named by intent (`flight-store.ts` / `FlightStore`, `flights-data.ts` / `FlightsData`).
- Signals: `signal`, `computed`, `linkedSignal`; `effect` only for real side effects.
  Data loading with `resource` / `httpResource` / `rxResource` when async.
- `inject()` instead of constructor injection.
- Signal inputs and outputs: `input()`, `input.required()`, `output()`, `model()`.
  No `@Input` / `@Output` decorators.
- Control flow: `@if`, `@for (x of xs; track x.id)` with `@empty`, `@switch`, `@let`, `@defer`.
  No `*ngIf`, `*ngFor`, `ngClass`, `ngStyle`.
- Use the `host: {}` metadata instead of `@HostBinding` / `@HostListener`.
- Change detection: OnPush (default on v22; set `ChangeDetectionStrategy.OnPush` explicitly on older versions).
- Forms: Signal Forms (`form()` + `[formField]`) on v22+, otherwise typed Reactive Forms.
- Strict TypeScript, no `any`. `readonly` fields; `protected` for template-only members.
- Angular Material where it fits: `mat-form-field` + `mat-select`, `mat-radio-group`,
  `mat-button-toggle-group`, `mat-button`, `mat-card`, `mat-toolbar`, `mat-icon`.
  Use the Material 3 theme tokens (`var(--mat-sys-primary)` etc.) for colours.
- If the company has its own design system or UI library, use theirs instead of Material.
  For custom-styled controls, use the Angular CDK or Angular Aria (accessible, unstyled).

## 4. SCSS rules

- Every component has its own `.scss` file with real SCSS, not plain CSS pasted in:
  - Nest with `&` for states and modifiers (`&:hover`, `&--selected`, `&:focus-visible`).
  - `@use` shared partials (never the deprecated `@import`).
  - A breakpoint mixin, mobile-first:

    ```scss
    // src/styles/_breakpoints.scss
    $md: 48rem;
    $lg: 64rem;
    @mixin up($bp) {
      @media (min-width: $bp) {
        @content;
      }
    }
    ```

    ```scss
    // any component .scss
    @use 'breakpoints' as bp;

    .flight-card {
      display: grid;
      gap: 0.75rem;
      padding: 1rem;
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 0.75rem;

      &--selected {
        border: 2px solid var(--mat-sys-primary);
      }

      &:focus-within {
        outline: 3px solid var(--mat-sys-primary);
        outline-offset: 2px;
      }

      @include bp.up(bp.$md) {
        grid-template-columns: auto 1fr auto;
      }
    }
    ```

    Add `"stylePreprocessorOptions": { "includePaths": ["src/styles"] }` to the build
    options in angular.json so `@use 'breakpoints'` resolves.
- BEM-style class names (`block__element--modifier`), `rem` units, flex and grid with `gap`.
- Avoid `::ng-deep`. To customise Material, use its override mixins
  (for example `@include mat.radio-overrides((...))`) or its CSS custom properties.
- Respect `prefers-reduced-motion` for any animation.

## 5. Accessibility (required, not optional)

- One `h1`, then `h2`/`h3` in order. Landmarks: `header`, `main`, `aside`, `nav`.
- Native semantics first (button, a, input radio); ARIA only when HTML can't express it.
- Every control has a visible label (`<label for>`, `mat-label`) or `aria-labelledby`.
- Fully keyboard operable; visible focus indicator (3:1 contrast, never `outline: none` alone).
- Selected or active state never by colour alone: add text ("Selected"), an icon, or border
  weight, and the right state attribute (`aria-checked`, `aria-pressed`, `aria-current`).
- Announce meaningful updates (result count after sort, selection and total) with
  `LiveAnnouncer` from `@angular/cdk/a11y`, politeness `polite`.
- Usable at 320 px width and 200% zoom. Text contrast 4.5:1.
- Visually hidden helper text for screen readers where the visual layout relies on position
  (for example "Departs", "Arrives").
- Give each route a page title (`title` in `app.routes.ts`).
- Disabled actions: keep them focusable with Material's `disabledInteractive` and show why
  they are disabled (for example "Choose a fare to continue", linked with `aria-describedby`).
- Loading and error states: `role="status"` for loading, `role="alert"` for errors.
- Focus management: after the main action, move focus to the result or confirmation
  (`tabindex="-1"` on the target). Keep focus when lists re-sort (`@for` tracked by id).
  Dialogs trap focus and return it on close (`MatDialog` does this).
- Forms: error messages in `mat-error` (linked to the field automatically); required fields
  marked in text, not by colour alone.
- Icon-only buttons need an `aria-label`; decorative icons stay hidden (`mat-icon` is by default).
- Sticky headers or summary bars must not cover the focused element (WCAG 2.4.11).
- Non-text contrast 3:1 for control borders, selected states and icons.
- Add an e2e test that loads the feature page and runs the axe scan (copy `e2e/app.spec.ts`).
  If time allows, try the flow with a screen reader (VoiceOver: Cmd+F5).

## 6. Unit tests: few, important, readable

- 3 to 6 tests on the behaviour the assignment cares about. Typical: sorting rule (pure
  function, including a tie), selecting updates the summary, empty state, a disabled action.
- Test names are behaviour sentences: `it('shows the total for all passengers after a fare is chosen')`.
- Arrange / Act / Assert separated by blank lines; one reason to fail per test.
- Zoneless (no zone.js): after each action `await fixture.whenStable()`, then assert. Never
  `fixture.detectChanges()`, `markForCheck()` or `fakeAsync`/`tick`; for delays use
  `vi.useFakeTimers()`, or give the test a stub data service without delay.
- Set inputs with `fixture.componentRef.setInput()` or
  `TestBed.createComponent(X, { bindings: [inputBinding(...), outputBinding(...)] })`;
  catch outputs with `outputBinding` and a `vi.fn()`.
- Vitest APIs only (`vi.fn`, `vi.spyOn`), never Jasmine spies. Replace services with
  `{ provide: X, useValue: stub }`; get them with `TestBed.inject()`.
- Store tests: call methods and read the public signals directly; call `TestBed.tick()`
  before asserting anything that depends on an `effect`.
- Interact like a user: Angular Material test harnesses first (`MatSelectHarness`,
  `MatRadioGroupHarness`, `MatButtonHarness.with({ text })`), then accessible names
  (label text, `aria-label`). Don't call private methods. To check announcements,
  `vi.spyOn(TestBed.inject(LiveAnnouncer), 'announce')`.
- Hide plumbing in small helpers (`renderPage()`, `chooseFare()`), and build test data
  with small factories so the numbers in assertions are visible.
- Don't test Angular or Material themselves, and don't snapshot whole templates.

## 7. Definition of done

- `ng build` passes without warnings; `ng test --watch=false` is green.
- Keyboard-only walkthrough of the full flow works.
- README.md contains: setup and commands (`npm start`, `ng test --watch=false`), assumptions,
  component and service overview, accessibility checks done, trade-offs, and
  "with more time I would…".
- Give me a 5-line demo script: keys to press and what to point out.
