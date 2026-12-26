/// <reference types="node" />

import assert from 'node:assert/strict';
import test from 'node:test';
import { modelKey, riskFlags } from '../src/utils/riskFlags';

test('modelKey normalizes case, spacing and the chevrolet prefix', () => {
  assert.equal(modelKey('  Chevrolet  Bolt '), 'chevy-bolt');
});

test('flags high mileage, low price and low reliability', () => {
  const flags = riskFlags({ model: 'unknown', mileage: 1e7, askingPrice: 1, reliability: 0 });
  assert.equal(flags.length, 3);
});

test('no flags without mileage or price on a reliable model', () => {
  assert.deepEqual(riskFlags({ model: 'unknown', reliability: 100 }), []);
});
