# Flight selection

A single-page flight selection flow for a JFK → SFO search, built for a 60-minute Angular
live-coding assessment ([ASSIGNMENT.md](ASSIGNMENT.md)). You can sort the flights by price or
duration and choose a fare. The booking summary then shows the flight, fare, taxes and total.
Everything works with the keyboard and on a 320px screen.

Built with Angular 22 (standalone, signals, zoneless, OnPush), Angular Material 3, SCSS, Vitest,
and Playwright with axe. The data is local mock data; there is no backend.

Live demo: https://tlavrova.github.io/flight-selection-assessment/

## How to run

```bash
npm install
npm start          # http://localhost:4200
npm run test:ci    # unit tests, run once (ng test --watch=false)
npm run e2e        # Playwright: keyboard flow + axe scan (first run: npx playwright install chromium)
```

`npm run build` and `npm run lint` are also available.

## Features mapped to the assignment

| Requirement                                         | Where                                                                                                                                                        |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Search summary (route, dates, passengers)           | `SearchSummary`: From, To, Dates, Passengers and cabin                                                                                                       |
| Flights with airline, times, duration, stops, price | `FlightCard`: airline and flight number, departure and arrival time and airport, duration, "Nonstop" or "1 stop · DEN", and a price per fare                 |
| Sort by price or duration                           | `SortControl` (`mat-select` "Sort by": Lowest price / Shortest duration)                                                                                     |
| Select a flight                                     | `FareOptions`: a `mat-radio-group` of Basic / Main / Flexible fares on each card                                                                             |
| Booking summary updates                             | `BookingSummary`: route, airline, fare, fare total, taxes and fees, total; Continue is enabled once a fare is chosen and shows a "Flight saved" confirmation |
| Material, usable on a narrow screen                 | Material form field, select, radio, card, button and icon; one column below 1024px (see Responsive behaviour)                                                |
| Accessibility                                       | See Accessibility                                                                                                                                            |
| At least two unit tests, documented command         | 8 unit tests, run with `npm run test:ci`                                                                                                                     |

## Architecture

```
src/app/
  core/
    models/     flight.model.ts (Flight, Fare, FareClass, SortKey, FlightSelection)
                search.model.ts (SearchCriteria, FlightSearchResult, PriceBreakdown)
    data/       mock-flights.ts: 4 flights JFK → SFO, $42 taxes per passenger
    services/   flights-data.ts: FlightsData.search() returns a Promise, like an API call
                flight-store.ts: FlightStore, the page state
  shared/utils/ pure functions: sortFlights, lowestFare, calculatePriceBreakdown,
                formatDuration, formatStops, formatPrice
  features/flight-selection/
    flight-selection-page/  container
    components/             presentational: search-summary, sort-control, flight-card,
                            fare-options, booking-summary
src/styles/     _breakpoints.scss, _a11y.scss (focus ring, visually hidden, forced colours),
                _tokens.scss (touch target, radii, card surface)
```

- **State lives in `FlightStore`** (`@Service()`, a root singleton).
  - It loads the search with `resource()`.
  - It keeps the sort key and the selection in private writable signals and exposes them read-only.
  - It derives `flights` (sorted), `selectedFare` and `priceBreakdown` with `computed()`.
  - Each state change is a method: `setSortKey()` and `selectFare()`.
- **`FlightsData`** is the only place that knows the data is mocked. To use a real backend, change
  this file only (for example to `httpResource`).
- **`FlightSelectionPage` (container)** injects the store and passes signals down as inputs. It
  handles the components' outputs and makes the `LiveAnnouncer` announcements.
- **Presentational components** use only `input()` and `output()` and inject no services.
  `FlightCard` hands `FareOptions` the fares and the chosen fare class, and passes the chosen fare
  up to the page.
- **Business rules are plain functions** in `shared/utils`, so they can be tested without Angular.

## Key decisions and trade-offs

- **Selection is a fare on a flight**, as in the reference UI, not just a flight. The summary
  shows the actual fare.
- **Price sort uses each flight's cheapest fare.** Ties go to the earlier departure, so the order
  is stable. Delta and American both start at $289 in the mock data, so the tie rule is visible.
- **One radio group per card, not one for the whole list.** A Material radio group can't find
  radio buttons inside child components. Per-card groups also keep Tab moving one flight at a
  time while the arrow keys move between fares. The store makes sure only one fare is selected
  overall.
- **Selected state uses an inset shadow, not a thicker border,** so selecting doesn't make the
  fares jump. In forced-colours mode, which drops shadows, it falls back to a thicker border.
- **Continue uses `disabledInteractive`:** it stays focusable while disabled and points to the
  "No flight selected yet" hint. Checkout is out of scope, so Continue shows "Flight saved. Checkout isn't part of this
  demo." in a `role="status"` region: visible on screen and announced by screen readers. Choosing
  another fare clears it. `isConfirmed` lives in the store, next to the selection.
- **Data is loaded with `resource()` and a Promise, not RxJS.** For one-shot mock data this is
  the simplest signal-native option.
- **Trade-off:** on screens narrower than 1024px the summary sits below the list, so a mobile
  user can't see the total change on screen. The announcement covers this for screen-reader
  users; a sticky total bar is listed under "With more time I would".

## Accessibility

What was done:

- **Headings and landmarks:** one `h1`, then `h2` for the search (visually hidden), the results
  and the summary, and an `h3` per flight. Landmarks: `header`, breadcrumb `nav`, `main`,
  results `section`, summary `aside`. A skip link goes to `main`.
- **Labelled controls:**
  - "Sort by" uses a `mat-label`.
  - Each fare group is labelled "Choose a fare: JetBlue B6 915, departs 12:30".
  - Visually hidden "Departs", "Duration" and "Arrives" text replaces what sighted users get from
    the layout.
- **Keyboard:** Tab moves between the sort control, each flight's fares and Continue. The arrow
  keys move between fares, and the sort control opens with Enter or Space.
- **Visible focus:** a global 3px `:focus-visible` ring. Fare options get their own ring, because
  Material's radio focus ripple is below 3:1 contrast.
- **Selected state not by colour alone:** heavier card and fare outline, a "Selected" badge with
  a check icon, and the checked radio.
- **Announcements** (`LiveAnnouncer`, polite): "Sorted by shortest duration. 4 flights." and
  "Selected Delta Air Lines DL 420, Main fare. Total $401."
- **Loading and error states:** `role="status"` for loading and `role="alert"` for an error. The
  list has an empty state. Animations respect `prefers-reduced-motion`.

Checks run:

- An axe WCAG 2.2 A/AA scan before a selection, after one, and after Continue: 0 violations. It's in
  `e2e/app.spec.ts` and runs on desktop Chrome and on a Pixel 7 profile.
- A keyboard-only walkthrough, also automated in the e2e tests:
  - skip link;
  - sort with Enter, ArrowDown, Enter;
  - Tab and arrow keys to a fare;
  - summary, total and announcement checked;
  - Enter on Continue shows the "Flight saved" status.
- Measured at 320, 360, 767 and 768px: no horizontal overflow and no interactive element under
  44px.
- A screenshot with forced colours emulated, to check the selected state stays visible.
- ESLint with angular-eslint's template accessibility rules: no errors.

## Responsive behaviour

- **Page:** mobile-first. One column below 1024px (`bp.$lg`). From 1024px the summary becomes a
  sticky 20rem side column.
- **Flight card:** the details stack below 768px (`bp.$md`). From 768px they sit in three
  columns: airline, journey and badge.
- **Search summary and fares:** the search summary is an `auto-fit` grid, and the fare options
  wrap.
- **At 320px:** no horizontal scroll.
- **Touch and hover:** fare options and the skip link are at least 44px tall (`tokens.$touch-target`,
  set through Material's `radio-overrides` mixin, no `::ng-deep`). Nothing depends on hover.

## Tests

Unit tests (Vitest; `npm run test:ci`), 8 in total:

| File                            | Test                                                                              | Why                                                                               |
| ------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `sort-flights.spec.ts`          | Cheapest flight first, and the earlier departure first when prices tie            | The core sort rule, including the tie, without the UI                             |
|                                 | Shortest flight first when sorting by duration                                    | The second sort option                                                            |
| `flight-selection-page.spec.ts` | Asks the customer to choose a fare and keeps Continue disabled before a selection | Empty state and the disabled action                                               |
|                                 | Shows the chosen flight and the total for all passengers after a fare is chosen   | Selection updates the summary; 2 passengers: (350 + 42) × 2 = $784                |
|                                 | Confirms on screen after Continue is pressed, and clears it when the fare changes | Continue gives visible feedback, and it isn't left stale after the choice changes |
|                                 | Reorders the flights by duration and announces the result count                   | Sort through the real `mat-select`, plus the screen-reader message                |
| `fare-options.spec.ts`          | Emits the fare class the customer picks                                           | The component contract between the radio group and its parent                     |
| `app.spec.ts`                   | Skip link targets the main landmark                                               | The app shell's keyboard entry point                                              |

The page tests use Material test harnesses (`MatSelectHarness`, `MatRadioButtonHarness`,
`MatButtonHarness`) and a stub `FlightsData`. The test data comes from small factories
(`src/app/testing/flight-factory.ts`), so the numbers in each assertion are visible in the test.

E2E (Playwright; `npm run e2e`): the skip link, the keyboard-only flow and the axe scan, on
desktop and mobile.

## Assumptions

- The search is fixed: JFK → SFO, 18–24 May 2027, 1 adult, Economy. There is no "Edit search".
- Only the outbound flight is chosen; the return date appears only in the search summary.
- Prices are per passenger in USD. Taxes and fees are a flat $42 per passenger, and
  Total = (fare + taxes) × passengers.
- Times are local airport times, so arrival minus departure doesn't equal the duration.
- No checkout, payment, routing or backend. Continue only confirms the selection on screen.

## With more time I would

- Reserve space for the "Selected" badge (a fixed column on desktop, the airline row on mobile),
  so the journey section doesn't shift when a flight is selected.
- Add a sticky total bar on mobile, so the price change is visible without scrolling.
- Add filters (stops, airline, time of day) and an "Edit search" form using Signal Forms.
- Move `FlightsData` to `httpResource`, with loading skeletons and a retry on error.
- Add a return-flight step and show the selection in the URL so it can be shared.
- Test by hand at 200% zoom and with VoiceOver and NVDA.
