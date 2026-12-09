import { Flight, SortKey } from '../../core/models/flight.model';

/** The cheapest fare of a flight: the "from" price shown and sorted on. */
export function lowestFare(flight: Flight): number {
  return Math.min(...flight.fares.map((fare) => fare.price));
}

const byDeparture = (a: Flight, b: Flight): number =>
  a.departureTime.localeCompare(b.departureTime);

/**
 * Returns a new array sorted by lowest fare or by duration.
 * Ties go to the earlier departure, so the order is stable and predictable.
 */
export function sortFlights(flights: readonly Flight[], key: SortKey): Flight[] {
  const primary =
    key === 'price'
      ? (a: Flight, b: Flight) => lowestFare(a) - lowestFare(b)
      : (a: Flight, b: Flight) => a.durationMinutes - b.durationMinutes;

  return [...flights].sort((a, b) => primary(a, b) || byDeparture(a, b));
}

/** Visible labels for the sort options, reused by the control and the announcement. */
export const SORT_LABELS: Readonly<Record<SortKey, string>> = {
  price: 'Lowest price',
  duration: 'Shortest duration',
};
