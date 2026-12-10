import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { SearchCriteria } from '../../../../core/models/search.model';

/** Read-only summary of the search: route, dates and passengers. */
@Component({
  selector: 'app-search-summary',
  imports: [DatePipe],
  templateUrl: './search-summary.html',
  styleUrl: './search-summary.scss',
})
export class SearchSummary {
  /** Null while the search loads: the card keeps its size so the page doesn't shift. */
  readonly criteria = input<SearchCriteria | null>(null);

  protected readonly placeholderLabels = ['From', 'To', 'Dates', 'Passengers'];
}
