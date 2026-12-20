import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveCellPath } from '../leafSelection.ts';
const encoded = JSON.stringify([
  [0, 'country', 'Country'],
  [1, 'state', 'State'],
  [2, 'district', 'District'],
  [3, 'local', 'Local area']
]);

test('a leaf resolves to any enabled ancestor level, including below districts', () => {
  assert.equal(resolveCellPath(encoded, [0])?.[1], 'country');
  assert.equal(resolveCellPath(encoded, [0, 1])?.[1], 'state');
  assert.equal(resolveCellPath(encoded, [0, 1, 2])?.[1], 'district');
  assert.equal(resolveCellPath(encoded, [0, 1, 2, 3])?.[1], 'local');
});
test('an unassigned level never turns a district into a state', () => {
  const sparse = JSON.stringify([
    [0, 'country', 'Country'],
    [2, 'district', 'District']
  ]);
  assert.equal(resolveCellPath(sparse, [0, 1])?.[1], 'country');
  assert.equal(resolveCellPath(sparse, [0, 1, 2])?.[1], 'district');
});
test('malformed ownership and neutral coverage have no fabricated selection', () => {
  for (const value of [
    null,
    'invalid',
    '[]',
    '[["district","id","Name"]]',
    '[[1,{},"Name"]]'
  ])
    assert.equal(resolveCellPath(value, [0, 1, 2]), null);
});
