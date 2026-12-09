import { LiveAnnouncer } from '@angular/cdk/a11y';
import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { FareClass, Flight, SortKey } from '../../../core/models/flight.model';
import { FlightStore } from '../../../core/services/flight-store';
import { formatPrice } from '../../../shared/utils/format-price';
import { SORT_LABELS } from '../../../shared/utils/sort-flights';
import { BookingSummary } from '../components/booking-summary/booking-summary';
import { FlightCard } from '../components/flight-card/flight-card';
import { SearchSummary } from '../components/search-summary/search-summary';
import { SortControl } from '../components/sort-control/sort-control';

/** Container: reads the store, passes data down, handles events and announcements. */
@Component({
  selector: 'app-flight-selection-page',
  imports: [DatePipe, SearchSummary, SortControl, FlightCard, BookingSummary],
  templateUrl: './flight-selection-page.html',
  styleUrl: './flight-selection-page.scss',
  host: { class: 'page' },
})
export class FlightSelectionPage {
  protected readonly store = inject(FlightStore);
  private readonly announcer = inject(LiveAnnouncer);

  protected readonly resultsHeading = computed(() => {
    const count = this.store.flights().length;
    return `${count} ${count === 1 ? 'flight' : 'flights'}`;
  });

  protected onSortChange(key: SortKey): void {
    this.store.setSortKey(key);
    void this.announcer.announce(
      `Sorted by ${SORT_LABELS[key].toLowerCase()}. ${this.resultsHeading()}.`,
      'polite',
    );
  }

  protected onFareSelected(flight: Flight, fareClass: FareClass): void {
    this.store.selectFare(flight.id, fareClass);

    const fare = this.store.selectedFare()?.fare;
    const total = this.store.priceBreakdown()?.total;
    if (fare && total !== undefined) {
      void this.announcer.announce(
        `Selected ${flight.airline.name} ${flight.flightNumber}, ${fare.name} fare. Total ${formatPrice(total)}.`,
        'polite',
      );
    }
  }

  protected onContinue(): void {
    // Checkout is out of scope: confirm the choice instead of navigating.
    void this.announcer.announce(
      'Your flight is saved. Checkout is not part of this demo.',
      'polite',
    );
  }
}
