import { Flight } from '../core/models/flight.model';
import { FlightSearchResult } from '../core/models/search.model';

/** Test-only builders: override just the fields a test cares about. */
export function aFlight(overrides: Partial<Flight> & { basicPrice?: number } = {}): Flight {
  const { basicPrice = 300, ...rest } = overrides;
  return {
    id: 'xx-1',
    airline: { code: 'XX', name: 'Test Air' },
    flightNumber: 'XX 1',
    aircraft: 'Airbus A320',
    origin: { code: 'JFK', city: 'New York' },
    destination: { code: 'SFO', city: 'San Francisco' },
    departureTime: '08:00',
    arrivalTime: '11:00',
    durationMinutes: 360,
    stops: [],
    fares: [
      { fareClass: 'basic', name: 'Basic', price: basicPrice },
      { fareClass: 'main', name: 'Main', price: basicPrice + 50 },
    ],
    ...rest,
  };
}

export function aSearchResult(overrides: Partial<FlightSearchResult> = {}): FlightSearchResult {
  return {
    criteria: {
      origin: { code: 'JFK', city: 'New York' },
      destination: { code: 'SFO', city: 'San Francisco' },
      departureDate: '2027-05-18',
      returnDate: '2027-05-24',
      passengers: 1,
      cabin: 'Economy',
    },
    flights: [aFlight()],
    taxesPerPassenger: 42,
    ...overrides,
  };
}
