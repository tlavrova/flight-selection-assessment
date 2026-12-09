import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/** App shell: skip link, header and the main landmark. Features render in the router outlet. */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
