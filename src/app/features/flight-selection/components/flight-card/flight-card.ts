import { CurrencyPipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatRadioChange, MatRadioModule } from '@angular/material/radio';
import { FareClass, Flight } from '../../../../core/models/flight.model';
import { formatDuration, formatStops } from '../../../../shared/utils/flight-format';

/** One flight with its fares as a radio group. Emits the chosen fare class. */
@Component({
  selector: 'app-flight-card',
  imports: [CurrencyPipe, MatIconModule, MatRadioModule],
  templateUrl: './flight-card.html',
  styleUrl: './flight-card.scss',
})
export class FlightCard {
  readonly flight = input.required<Flight>();
  /** The chosen fare on this flight, or null when another (or no) flight is selected. */
  readonly selectedFareClass = input<FareClass | null>(null);
  readonly fareSelected = output<FareClass>();

  protected readonly isSelected = computed(() => this.selectedFareClass() !== null);
  protected readonly headingId = computed(() => `flight-${this.flight().id}-heading`);
  protected readonly faresLabelId = computed(() => `flight-${this.flight().id}-fares`);
  protected readonly duration = computed(() => formatDuration(this.flight().durationMinutes));
  protected readonly stops = computed(() => formatStops(this.flight().stops));

  protected onFareChange(event: MatRadioChange<FareClass>): void {
    this.fareSelected.emit(event.value);
  }
}
