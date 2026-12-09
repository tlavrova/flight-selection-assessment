import { formatCurrency } from '@angular/common';

/** 391 → "$391". Same format as the `currency:'USD':'symbol':'1.0-0'` pipe used in templates. */
export function formatPrice(amount: number): string {
  return formatCurrency(amount, 'en-US', '$', 'USD', '1.0-0');
}
