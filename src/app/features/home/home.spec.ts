import { TestBed } from '@angular/core/testing';
import { Home } from './home';

describe('Home page', () => {
  it('has a single h1 so the page outline starts correctly', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();

    const headings = fixture.nativeElement.querySelectorAll('h1');

    expect(headings.length).toBe(1);
  });
});
