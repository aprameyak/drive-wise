/// <reference types="node" />

import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_CARS } from '../src/data/cars';
import { dataService } from '../src/services/dataService';
import { calculateTCO, calculateTCOSync, interpolateMileageCurve } from '../src/utils/calculateTCO';

const car = ALL_CARS[0];
const valid = {
  make: car.make, model: car.model, year: car.year, purchasePrice: car.msrp,
  ownershipYears: 5, annualMileage: 12000, zipCode: '90001',
};

for (const calculate of [calculateTCO, calculateTCOSync]) {
  test(`${calculate.name} rejects invalid inputs before loading cars`, async t => {
    const load = t.mock.method(dataService, 'getCarData', async () => ALL_CARS);
    for (const invalid of [
      { annualMileage: -12000, ownershipYears: -5 },
      { annualMileage: 0 }, { ownershipYears: 0 },
      { annualMileage: -1 }, { ownershipYears: -1 },
      { annualMileage: Number.MAX_VALUE }, { ownershipYears: NaN },
      { purchasePrice: Infinity }, { purchasePrice: -1 },
    ]) {
      assert.equal(await calculate({ ...valid, ...invalid }), null);
    }
    assert.equal(load.mock.callCount(), 0);
  });

  test(`${calculate.name} keeps costs finite and falls back to California for an unknown ZIP`, async t => {
    t.mock.method(dataService, 'getCarData', async () => ALL_CARS);
    const costs = await calculate(valid);
    assert.ok(costs);
    assert.ok(Number.isFinite(costs.costPerYear));
    assert.equal(costs.costPerMile, costs.totalCost / 60000);
    const fuelPrice = calculate === calculateTCO ? 3.85 : 3.5;
    assert.equal(costs.breakdown.fuel, 12000 / car.mpg.combined * fuelPrice * 5);
    assert.deepEqual(await calculate({ ...valid, zipCode: '' }), costs);
    assert.equal(await calculate({ ...valid, annualMileage: Number.MIN_VALUE }), null);
  });
}

test('interpolateMileageCurve clamps, interpolates and handles an empty curve', () => {
  const curve = { '10000': 100, '20000': 300 };
  assert.equal(interpolateMileageCurve(curve, 5000), 100);
  assert.equal(interpolateMileageCurve(curve, 15000), 200);
  assert.equal(interpolateMileageCurve(curve, 90000), 300);
  assert.equal(interpolateMileageCurve({}, 15000), 0);
});

test('returns null for a car that is not listed', async t => {
  t.mock.method(dataService, 'getCarData', async () => ALL_CARS);
  assert.equal(await calculateTCO({ ...valid, model: 'missing' }), null);
  assert.equal(calculateTCOSync({ ...valid, model: 'missing' }), null);
});
