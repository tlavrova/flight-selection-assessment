import { CurrencyPipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { MatRadioChange, MatRadioModule } from '@angular/material/radio';
import { Fare, FareClass } from '../../../../core/models/flight.model';

/** "Choose a fare:" radio group for one flight. Emits the chosen fare class. */
@Component({
  selector: 'app-fare-options',
  imports: [CurrencyPipe, MatRadioModule],
  templateUrl: './fare-options.html',
  styleUrl: './fare-options.scss',
})
export class FareOptions {
  readonly fares = input.required<readonly Fare[]>();
  /** Unique per flight: used for the radio name and the label id. */
  readonly groupName = input.required<string>();
  /** Id of the element that names the flight, appended to the group's accessible name. */
  readonly describedFlightId = input.required<string>();
  readonly selectedFareClass = input<FareClass | null>(null);
  readonly fareSelected = output<FareClass>();

  protected readonly labelId = computed(() => `${this.groupName()}-label`);

  protected onChange(event: MatRadioChange<FareClass>): void {
    this.fareSelected.emit(event.value);
  }
}
