import test from 'node:test';
import assert from 'node:assert/strict';
import { mapResourceBudget, regionZoom, districtZoom } from '../mapDetail.ts';
import { visibleAdminLevels } from '../leafSelection.ts';

test('resource budgets cap high DPI buffers and retained tiles on smaller machines', () => {
  assert.deepEqual(mapResourceBudget(4, 3), {
    workerCount: 1,
    maxTileCacheSize: 24,
    pixelRatio: 1.5
  });
  assert.equal(mapResourceBudget(16, 3).pixelRatio, 2);
  assert.equal(mapResourceBudget(4, 1).pixelRatio, 1);
  assert.equal(mapResourceBudget().maxTileCacheSize, 24);
});

test('administrative depth follows published zoom ranges and layer visibility', () => {
  const layers = {
    boundaries: true,
    labels: true,
    cities: true,
    regions: true,
    districts: true
  };
  assert.deepEqual(visibleAdminLevels(regionZoom - 0.01, layers), [0]);
  assert.deepEqual(visibleAdminLevels(regionZoom, layers), [0, 1]);
  assert.deepEqual(visibleAdminLevels(districtZoom, layers), [0, 1, 2]);
  assert.deepEqual(
    visibleAdminLevels(districtZoom, { ...layers, regions: false }),
    [0, 2]
  );
});
