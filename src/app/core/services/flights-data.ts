import { Service } from '@angular/core';
import { MOCK_SEARCH_RESULT } from '../data/mock-flights';
import { FlightSearchResult } from '../models/search.model';

/**
 * Loads search results. Returns a Promise with the same shape a real API call would,
 * so swapping to HttpClient / httpResource is a change in this file only.
 */
@Service()
export class FlightsData {
  private readonly latencyMs = 300;

  search(): Promise<FlightSearchResult> {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_SEARCH_RESULT), this.latencyMs));
  }
}
