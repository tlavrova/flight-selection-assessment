import { aFlight } from '../../testing/flight-factory';
import { sortFlights } from './sort-flights';

const ids = (flights: { id: string }[]) => flights.map((flight) => flight.id);

describe('sortFlights', () => {
  it('puts the cheapest flight first, and the earlier departure first when prices tie', () => {
    const flights = [
      aFlight({ id: 'late-289', basicPrice: 289, departureTime: '08:15' }),
      aFlight({ id: 'cheap-249', basicPrice: 249, departureTime: '12:30' }),
      aFlight({ id: 'early-289', basicPrice: 289, departureTime: '07:00' }),
    ];

    const sorted = sortFlights(flights, 'price');

    expect(ids(sorted)).toEqual(['cheap-249', 'early-289', 'late-289']);
  });

  it('puts the shortest flight first when sorting by duration', () => {
    const flights = [
      aFlight({ id: '7h05', durationMinutes: 425 }),
      aFlight({ id: '6h10', durationMinutes: 370 }),
      aFlight({ id: '8h35', durationMinutes: 515 }),
    ];

    const sorted = sortFlights(flights, 'duration');

    expect(ids(sorted)).toEqual(['6h10', '7h05', '8h35']);
  });
});
