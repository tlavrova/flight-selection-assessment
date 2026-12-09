import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { MatRadioGroupHarness } from '@angular/material/radio/testing';
import { FareClass } from '../../../../core/models/flight.model';
import { aFlight } from '../../../../testing/flight-factory';
import { FareOptions } from './fare-options';

describe('FareOptions', () => {
  it('emits the fare class the customer picks', async () => {
    const fixture = TestBed.createComponent(FareOptions);
    fixture.componentRef.setInput('fares', aFlight({ basicPrice: 300 }).fares);
    fixture.componentRef.setInput('groupName', 'xx-1-fare');
    fixture.componentRef.setInput('describedFlightId', 'xx-1-heading');
    const picked: FareClass[] = [];
    fixture.componentInstance.fareSelected.subscribe((fareClass) => picked.push(fareClass));
    const group = await TestbedHarnessEnvironment.loader(fixture).getHarness(MatRadioGroupHarness);

    await group.checkRadioButton({ label: /Main · \$350/ });

    expect(picked).toEqual(['main']);
  });
});
