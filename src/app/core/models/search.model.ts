import { Airport, Flight } from './flight.model';

export interface SearchCriteria {
  readonly origin: Airport;
  readonly destination: Airport;
  /** ISO dates (yyyy-MM-dd). */
  readonly departureDate: string;
  readonly returnDate: string;
  readonly passengers: number;
  readonly cabin: string;
}

/** The shape a real search API would return. */
export interface FlightSearchResult {
  readonly criteria: SearchCriteria;
  readonly flights: readonly Flight[];
  /** Taxes and fees per passenger, in USD. */
  readonly taxesPerPassenger: number;
}

export interface PriceBreakdown {
  readonly passengers: number;
  readonly fareTotal: number;
  readonly taxesTotal: number;
  readonly total: number;
}
