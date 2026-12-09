import { Component, input, output } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { SortKey } from '../../../../core/models/flight.model';
import { SORT_LABELS } from '../../../../shared/utils/sort-flights';

/** Labelled "Sort by" select. Emits the new sort key; the page owns the state. */
@Component({
  selector: 'app-sort-control',
  imports: [MatFormFieldModule, MatSelectModule],
  templateUrl: './sort-control.html',
  styleUrl: './sort-control.scss',
})
export class SortControl {
  readonly sortKey = input.required<SortKey>();
  readonly sortKeyChange = output<SortKey>();

  protected readonly options = (Object.keys(SORT_LABELS) as SortKey[]).map((value) => ({
    value,
    label: SORT_LABELS[value],
  }));
}
