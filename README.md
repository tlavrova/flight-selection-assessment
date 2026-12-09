# Flight selection

A single-page flight selection flow built in a 60-minute live-coding assessment (assignment in
[ASSIGNMENT.md](ASSIGNMENT.md)). Angular 22, Angular Material 3, SCSS, Vitest, Playwright + axe.

Live demo: https://tlavrova.github.io/flight-selection-assessment/ (deployed by GitHub Actions on push to `main`).
Started from my [Angular assessment starter](https://github.com/tlavrova/angular-assessment-starter); its history is kept.

## Setup and commands

```bash
npm install
npx playwright install chromium   # only for e2e
```

| Task                                | Command                                             |
| ----------------------------------- | --------------------------------------------------- |
| Run the app (http://localhost:4200) | `npm start`                                         |
| Unit tests, run once                | `npm run test:ci` (same as `ng test --watch=false`) |
| E2E: keyboard flow + axe scan       | `npm run e2e`                                       |
| Build / lint                        | `npm run build` / `npm run lint`                    |

## What it does

Search summary (route, dates, passengers) → list of flights (airline, times, duration, stops,
fares) → sort by lowest price or shortest duration → choose a fare → "Your selection" shows the
flight, fare, taxes and total, and enables Continue.

## Structure

```
core/models        flight.model.ts, search.model.ts
core/data          mock-flights.ts (4 flights JFK → SFO)
core/services      FlightsData (loads mock data, Promise like an API)
                   FlightStore (resource() + signals: sort, selection, computed flights and total)
shared/utils       sortFlights, calculatePriceBreakdown, formatDuration/Stops, formatPrice (pure)
features/flight-selection/
  flight-selection-page/   container: injects the store, handles events, LiveAnnouncer
  components/              presentational, input()/output() only:
    search-summary         <dl> of the search
    sort-control           mat-select "Sort by"
    flight-card            airline, times, duration, stops
    fare-options           "Choose a fare" mat-radio-group for one flight
    booking-summary        selection, price breakdown, Continue
```

## Assumptions

- A selection is one fare (Basic / Main / Flexible) on one flight, as in the reference UI.
- Sorting by price uses each flight's cheapest fare. Ties go to the earlier departure.
- Taxes are a flat $42 per passenger. Total = (fare + taxes) × passengers.
- The search is fixed mock data, so "Edit search" is left out. Continue only confirms with an
  announcement; checkout and routing are out of scope.
- Only the outbound leg is chosen; the return date is shown in the search summary only.

## Accessibility

- One `h1`, then `h2` for search (visually hidden), results and summary, `h3` per flight.
  Landmarks: `header`, breadcrumb `nav`, `main`, `section`, `aside`.
- Native radio semantics through `mat-radio-group`: Tab moves between flights, arrow keys between
  fares. Each group is labelled "Choose a fare: <airline> <flight>, departs <time>".
- Selected state is not colour alone: 3px card outline, "Selected" badge with icon, checked radio,
  heavier fare outline and text. The extra weight is an inset shadow, so nothing shifts; in
  forced-colours mode it falls back to a thicker border.
- `LiveAnnouncer` (polite) announces the sort result ("Sorted by shortest duration. 4 flights.") and
  the selection with its total.
- Visible 3px focus ring everywhere, including fare options (Material's radio ripple is below 3:1).
- Visually hidden "Departs", "Duration", "Arrives" where the layout relies on position.
- Continue uses `disabledInteractive`, so it stays focusable and points to the "No flight selected
  yet" hint.
- Mobile: one column below 1024px, no horizontal scroll at 320px, touch targets at least 44px,
  nothing hover-only.

**Checks done:** axe WCAG 2.2 A/AA scan before and after a selection (0 violations), keyboard-only
walkthrough (automated in `e2e/app.spec.ts` on desktop and Pixel 7), overflow and touch-target
measurement at 320, 360, 767 and 768px.

## Tests

- `fare-options.spec.ts`: picking a fare emits its fare class.
- `sort-flights.spec.ts`: cheapest first with a tie broken by departure; shortest first.
- `flight-selection-page.spec.ts` (Material harnesses): empty summary and disabled Continue; choosing
  a fare shows the flight and the total for 2 passengers; sorting by duration reorders and announces.
- `app.spec.ts`: skip link targets `main`.

## Trade-offs

- Each flight has its own radio group rather than one group for the whole list: one Material
  group can't see radio buttons inside child components, and per-card groups keep Tab moving
  flight to flight. The store guarantees only one fare is selected overall.
- Prices sort on the cheapest fare, not the selected fare class.
- On mobile the summary sits below the list. Announcements cover the distance; a sticky bottom total
  bar would be the next step.

## With more time I would

- Add a sticky mobile total bar and a return-flight step.
- Add filters (stops, airline, time of day) and an "Edit search" form with Signal Forms.
- Swap `FlightsData` to `httpResource` with loading skeletons and a retry on error.
- Test at 200% zoom and with VoiceOver and NVDA by hand.
