import { Airport, Fare } from '../models/flight.model';
import { FlightSearchResult } from '../models/search.model';

const JFK: Airport = { code: 'JFK', city: 'New York' };
const SFO: Airport = { code: 'SFO', city: 'San Francisco' };

const fares = (basic: number, main: number, flexible: number): readonly Fare[] => [
  { fareClass: 'basic', name: 'Basic', price: basic },
  { fareClass: 'main', name: 'Main', price: main },
  { fareClass: 'flexible', name: 'Flexible', price: flexible },
];

/**
 * Mock search for JFK → SFO. Delta and American share the lowest fare ($289)
 * so the tie-break (earlier departure first) is visible in the UI.
 */
export const MOCK_SEARCH_RESULT: FlightSearchResult = {
  criteria: {
    origin: JFK,
    destination: SFO,
    departureDate: '2027-05-18',
    returnDate: '2027-05-24',
    passengers: 1,
    cabin: 'Economy',
  },
  taxesPerPassenger: 42,
  flights: [
    {
      id: 'aa-2387',
      airline: { code: 'AA', name: 'American Airlines' },
      flightNumber: 'AA 2387',
      aircraft: 'Boeing 737',
      origin: JFK,
      destination: SFO,
      departureTime: '08:15',
      arrivalTime: '11:35',
      durationMinutes: 380,
      stops: [],
      fares: fares(289, 349, 429),
    },
    {
      id: 'ua-1642',
      airline: { code: 'UA', name: 'United Airlines' },
      flightNumber: 'UA 1642',
      aircraft: 'Airbus A320',
      origin: JFK,
      destination: SFO,
      departureTime: '09:40',
      arrivalTime: '13:45',
      durationMinutes: 425,
      stops: ['DEN'],
      fares: fares(319, 379, 459),
    },
    {
      id: 'dl-420',
      airline: { code: 'DL', name: 'Delta Air Lines' },
      flightNumber: 'DL 420',
      aircraft: 'Airbus A321',
      origin: JFK,
      destination: SFO,
      departureTime: '07:00',
      arrivalTime: '10:10',
      durationMinutes: 370,
      stops: [],
      fares: fares(289, 359, 449),
    },
    {
      id: 'b6-915',
      airline: { code: 'B6', name: 'JetBlue' },
      flightNumber: 'B6 915',
      aircraft: 'Airbus A220',
      origin: JFK,
      destination: SFO,
      departureTime: '12:30',
      arrivalTime: '18:05',
      durationMinutes: 515,
      stops: ['LAS'],
      fares: fares(249, 309, 389),
    },
  ],
};
