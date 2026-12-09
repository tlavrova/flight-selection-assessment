import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Fare, Flight } from '../../../../core/models/flight.model';
import { PriceBreakdown } from '../../../../core/models/search.model';

/** "Your selection": chosen flight, fare, taxes and total, plus Continue. */
@Component({
  selector: 'app-booking-summary',
  imports: [CurrencyPipe, DatePipe, MatButtonModule, MatCardModule, MatIconModule],
  templateUrl: './booking-summary.html',
  styleUrl: './booking-summary.scss',
})
export class BookingSummary {
  readonly selection = input<{ flight: Flight; fare: Fare } | null>(null);
  readonly breakdown = input<PriceBreakdown | null>(null);
  readonly departureDate = input<string | null>(null);
  /** Continue was pressed for the current selection. */
  readonly confirmed = input(false);
  readonly continued = output<void>();

  protected onContinue(): void {
    // The button stays focusable while disabled (disabledInteractive), so guard here.
    if (this.selection()) {
      this.continued.emit();
    }
  }
}
