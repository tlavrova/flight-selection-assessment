import { Component, computed, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { FareClass, Flight } from '../../../../core/models/flight.model';
import { formatDuration, formatStops } from '../../../../shared/utils/flight-format';
import { FareOptions } from '../fare-options/fare-options';

/** One flight: airline, times, duration, stops, and its fare options. */
@Component({
  selector: 'app-flight-card',
  imports: [MatIconModule, FareOptions],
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
  protected readonly duration = computed(() => formatDuration(this.flight().durationMinutes));
  protected readonly stops = computed(() => formatStops(this.flight().stops));
}
