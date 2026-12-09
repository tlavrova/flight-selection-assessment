/** An airport shown as "JFK · New York". */
export interface Airport {
  readonly code: string;
  readonly city: string;
}

export type FareClass = 'basic' | 'main' | 'flexible';

export interface Fare {
  readonly fareClass: FareClass;
  readonly name: string;
  /** Price per passenger, in USD, before taxes. */
  readonly price: number;
}

export interface Flight {
  readonly id: string;
  readonly airline: { readonly code: string; readonly name: string };
  readonly flightNumber: string;
  readonly aircraft: string;
  readonly origin: Airport;
  readonly destination: Airport;
  /** Local times as HH:mm, so they sort as strings. */
  readonly departureTime: string;
  readonly arrivalTime: string;
  readonly durationMinutes: number;
  /** Airport codes of the stops; empty for a nonstop flight. */
  readonly stops: readonly string[];
  readonly fares: readonly Fare[];
}

export type SortKey = 'price' | 'duration';

/** What the customer picked: one fare on one flight. */
export interface FlightSelection {
  readonly flightId: string;
  readonly fareClass: FareClass;
}
