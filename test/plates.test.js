import assert from 'node:assert/strict';
import test from 'node:test';
import { eachSide } from '../web/src/lib/plates.ts';

test('the bar is loaded with the right plates', () => {
  const side = (kg) => eachSide(kg).map((plate) => plate.weight);
  assert.deepEqual(side(20), []);
  assert.deepEqual(side(105), [25, 15, 2.5]);
  assert.deepEqual(side(260), [25, 25, 25, 25, 20]);
  for (let kg = 20; kg <= 260; kg += 2.5) {
    assert.equal(20 + 2 * side(kg).reduce((sum, weight) => sum + weight, 0), kg);
  }
});
