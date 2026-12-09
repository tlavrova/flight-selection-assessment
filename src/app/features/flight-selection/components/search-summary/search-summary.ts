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
  readonly criteria = input.required<SearchCriteria>();
}
