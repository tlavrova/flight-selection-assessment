import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Choose your flight',
    loadComponent: () =>
      import('./features/flight-selection/flight-selection-page/flight-selection-page').then(
        (m) => m.FlightSelectionPage,
      ),
  },
  { path: '**', redirectTo: '' },
];
