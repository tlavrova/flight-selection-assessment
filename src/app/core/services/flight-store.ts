import { computed, inject, resource, Service, signal } from '@angular/core';
import { calculatePriceBreakdown } from '../../shared/utils/price-breakdown';
import { sortFlights } from '../../shared/utils/sort-flights';
import { FareClass, FlightSelection, SortKey } from '../models/flight.model';
import { FlightsData } from './flights-data';

/** Page state: search results, sort order and the chosen fare. */
@Service()
export class FlightStore {
  private readonly flightsData = inject(FlightsData);

  private readonly searchResource = resource({ loader: () => this.flightsData.search() });
  private readonly result = computed(() =>
    this.searchResource.hasValue() ? this.searchResource.value() : undefined,
  );

  private readonly sortKeyState = signal<SortKey>('price');
  private readonly selectionState = signal<FlightSelection | null>(null);
  private readonly confirmedState = signal(false);

  readonly isLoading = this.searchResource.isLoading;
  readonly error = this.searchResource.error;
  readonly sortKey = this.sortKeyState.asReadonly();
  readonly selection = this.selectionState.asReadonly();
  /** True after Continue, until the customer picks a different fare. */
  readonly isConfirmed = this.confirmedState.asReadonly();

  readonly criteria = computed(() => this.result()?.criteria);
  readonly flights = computed(() => sortFlights(this.result()?.flights ?? [], this.sortKey()));

  /** The chosen flight and fare, or null before anything is chosen. */
  readonly selectedFare = computed(() => {
    const selection = this.selection();
    const flight = this.flights().find((f) => f.id === selection?.flightId);
    const fare = flight?.fares.find((f) => f.fareClass === selection?.fareClass);
    return flight && fare ? { flight, fare } : null;
  });

  readonly priceBreakdown = computed(() => {
    const selected = this.selectedFare();
    const result = this.result();
    if (!selected || !result) {
      return null;
    }
    return calculatePriceBreakdown(
      selected.fare.price,
      result.taxesPerPassenger,
      result.criteria.passengers,
    );
  });

  setSortKey(key: SortKey): void {
    this.sortKeyState.set(key);
  }

  selectFare(flightId: string, fareClass: FareClass): void {
    this.selectionState.set({ flightId, fareClass });
    this.confirmedState.set(false);
  }

  /** Checkout is out of scope: Continue only marks the current selection as saved. */
  confirmSelection(): void {
    if (this.selectedFare()) {
      this.confirmedState.set(true);
    }
  }
}
