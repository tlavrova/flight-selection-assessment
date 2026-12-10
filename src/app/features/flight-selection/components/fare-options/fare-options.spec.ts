import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatRadioGroupHarness } from '@angular/material/radio/testing';
import { FareClass } from '../../../../core/models/flight.model';
import { aFlight } from '../../../../testing/flight-factory';
import { FareOptions } from './fare-options';

describe('FareOptions', () => {
  it('emits the fare class the customer picks', async () => {
    const onFareSelected = vi.fn<(fareClass: FareClass) => void>();
    const fixture = TestBed.createComponent(FareOptions, {
      bindings: [
        inputBinding('fares', () => aFlight({ basicPrice: 300 }).fares),
        inputBinding('groupName', () => 'xx-1-fare'),
        inputBinding('describedFlightId', () => 'xx-1-heading'),
        outputBinding('fareSelected', onFareSelected),
      ],
    });
    const group = await TestbedHarnessEnvironment.loader(fixture).getHarness(MatRadioGroupHarness);

    await group.checkRadioButton({ label: /Main · \$350/ });

    expect(onFareSelected).toHaveBeenCalledExactlyOnceWith('main');
  });
});
