import { PriceBreakdown } from '../../core/models/search.model';

/** Fare and taxes are per passenger; the total covers everyone travelling. */
export function calculatePriceBreakdown(
  farePerPassenger: number,
  taxesPerPassenger: number,
  passengers: number,
): PriceBreakdown {
  const fareTotal = farePerPassenger * passengers;
  const taxesTotal = taxesPerPassenger * passengers;
  return { passengers, fareTotal, taxesTotal, total: fareTotal + taxesTotal };
}
