import { LiveAnnouncer } from '@angular/cdk/a11y';
import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { MatButtonHarness } from '@angular/material/button/testing';
import { MatRadioButtonHarness } from '@angular/material/radio/testing';
import { MatSelectHarness } from '@angular/material/select/testing';
import { FlightSearchResult } from '../../../core/models/search.model';
import { FlightsData } from '../../../core/services/flights-data';
import { aFlight, aSearchResult } from '../../../testing/flight-factory';
import { FlightSelectionPage } from './flight-selection-page';

async function renderPage(result: FlightSearchResult) {
  TestBed.configureTestingModule({
    providers: [{ provide: FlightsData, useValue: { search: () => Promise.resolve(result) } }],
  });
  const announce = vi.spyOn(TestBed.inject(LiveAnnouncer), 'announce');
  const fixture = TestBed.createComponent(FlightSelectionPage);
  await fixture.whenStable();
  const loader: HarnessLoader = TestbedHarnessEnvironment.loader(fixture);
  const element: HTMLElement = fixture.nativeElement;
  const summary = () => element.querySelector('aside')?.textContent ?? '';
  const flightHeadings = () =>
    [...element.querySelectorAll('h3')].map((h) => h.textContent?.trim() ?? '');
  return { loader, summary, flightHeadings, announce };
}

describe('Flight selection page', () => {
  it('asks the customer to choose a fare and keeps Continue disabled before a selection', async () => {
    const { loader, summary } = await renderPage(aSearchResult());

    const continueButton = await loader.getHarness(MatButtonHarness.with({ text: 'Continue' }));

    expect(summary()).toContain('No flight selected yet');
    expect(await continueButton.isDisabled()).toBe(true);
  });

  it('shows the chosen flight and the total for all passengers after a fare is chosen', async () => {
    const result = aSearchResult({
      flights: [aFlight({ airline: { code: 'DL', name: 'Delta Air Lines' }, basicPrice: 300 })],
      taxesPerPassenger: 42,
      criteria: { ...aSearchResult().criteria, passengers: 2 },
    });
    const { loader, summary } = await renderPage(result);

    const mainFare = await loader.getHarness(MatRadioButtonHarness.with({ label: /Main · \$350/ }));
    await mainFare.check();

    // (350 fare + 42 taxes) × 2 passengers = 784
    expect(summary()).toContain('Delta Air Lines XX 1 · Main fare');
    expect(summary()).toContain('$784');
    const continueButton = await loader.getHarness(MatButtonHarness.with({ text: 'Continue' }));
    expect(await continueButton.isDisabled()).toBe(false);
  });

  it('confirms on screen after Continue is pressed, and clears it when the fare changes', async () => {
    const { loader, summary } = await renderPage(aSearchResult());
    await (await loader.getHarness(MatRadioButtonHarness.with({ label: /Main · \$350/ }))).check();

    await (await loader.getHarness(MatButtonHarness.with({ text: 'Continue' }))).click();

    expect(summary()).toContain('Flight saved.');

    await (await loader.getHarness(MatRadioButtonHarness.with({ label: /Basic · \$300/ }))).check();

    expect(summary()).not.toContain('Flight saved.');
  });

  it('reorders the flights by duration and announces the result count', async () => {
    const result = aSearchResult({
      flights: [
        aFlight({
          id: 'cheap-slow',
          airline: { code: 'AA', name: 'Slow Air' },
          basicPrice: 200,
          durationMinutes: 500,
        }),
        aFlight({
          id: 'dear-fast',
          airline: { code: 'BB', name: 'Fast Air' },
          basicPrice: 400,
          durationMinutes: 350,
        }),
      ],
    });
    const { loader, flightHeadings, announce } = await renderPage(result);

    const sort = await loader.getHarness(
      MatSelectHarness.with({ selector: '.sort-control mat-select' }),
    );
    await sort.open();
    await sort.clickOptions({ text: 'Shortest duration' });

    expect(flightHeadings()[0]).toContain('Fast Air');
    expect(announce).toHaveBeenCalledWith('Sorted by shortest duration. 2 flights.', 'polite');
  });
});
