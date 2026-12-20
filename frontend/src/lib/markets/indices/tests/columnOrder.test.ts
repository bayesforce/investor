import test from 'node:test';
import assert from 'node:assert/strict';
import {
  defaultColumnOrder,
  normalizeColumnOrder,
  readColumnOrders,
  moveColumnToBoundary,
  moveColumnBy,
  columnOrdersEqual
} from '../quoteColumnOrder.ts';
import { indicesDataset } from '#lib/data/markets/indices/indexSnapshots.ts';
import { indexRows } from '../indexView.ts';
import { quoteExportData, quoteExportGrid } from '../quoteExport.ts';

test('column moves support both directions, all boundaries and identity columns without mutating the source', () => {
  const original = defaultColumnOrder('price');
  const first = moveColumnToBoundary(original, 'low', 0);
  assert.equal(first[0], 'low');
  assert.equal(first[1], 'name');
  const last = moveColumnToBoundary(first, 'name', first.length);
  assert.equal(last.at(-1), 'name');
  assert.equal(new Set(last).size, original.length);
  assert.deepEqual(original, defaultColumnOrder('price'));
  assert.deepEqual(moveColumnToBoundary(original, 'level', 3), original);
  assert.deepEqual(moveColumnToBoundary(original, 'level', 2), original);
  assert.deepEqual(moveColumnToBoundary(original, 'level', -1), original);
  assert.deepEqual(moveColumnToBoundary(original, 'level', 99), original);
  assert.deepEqual(moveColumnBy(original, 'name', -1), original);
  assert.deepEqual(moveColumnBy(original, 'market', -1).slice(0, 2), [
    'market',
    'name'
  ]);
});

test('saved preferences keep independent tab layouts and reconcile malformed, duplicate, removed and new columns', () => {
  const saved = readColumnOrders(
    JSON.stringify({
      price: ['day', 'market', 'day', 'no-such-column', 'name'],
      technical: ['rsi']
    })
  );
  assert.deepEqual(saved.price.slice(0, 3), ['day', 'market', 'name']);
  assert.equal(saved.technical[0], 'rsi');
  assert.ok(
    columnOrdersEqual(saved.performance, defaultColumnOrder('performance'))
  );
  for (const [view, columns] of Object.entries(saved)) {
    assert.equal(new Set(columns).size, columns.length);
    assert.equal(columns.length, defaultColumnOrder(view as 'price').length);
  }
  assert.deepEqual(readColumnOrders('{broken'), readColumnOrders());
  assert.deepEqual(readColumnOrders('null'), readColumnOrders());
  assert.deepEqual(readColumnOrders('[]'), readColumnOrders());
  assert.deepEqual(
    normalizeColumnOrder('price', 14),
    defaultColumnOrder('price')
  );
});

test('exports use visible column order for headings and matching raw values, including moved identity and rating rationale columns', () => {
  const row = indexRows(indicesDataset)[3];
  const order = moveColumnToBoundary(defaultColumnOrder('price'), 'day', 0);
  const data = quoteExportData([row], 'price', indicesDataset, order);
  assert.deepEqual(
    data.columns.map((column) => column.key),
    order
  );
  assert.equal(data.rows[0].values.day, row.snapshot.returns.day);
  const grid = quoteExportGrid([row], 'price', indicesDataset, order);
  const header = grid.findIndex(
    (line) => line[0] === '1D change %' && line.includes('ID')
  );
  assert.equal(grid[header][1], 'Index');
  assert.equal(grid[header + 1][0], row.snapshot.returns.day);
  assert.equal(grid[header + 1][1], row.definition.name);
  assert.equal(grid[header + 1][2], row.definition.marketLabel);
  const ratings = moveColumnToBoundary(
    defaultColumnOrder('ratings'),
    'alfred',
    0
  );
  const ratingsGrid = quoteExportGrid(
    [row],
    'ratings',
    indicesDataset,
    ratings
  );
  const ratingHeader = ratingsGrid.findIndex(
    (line) => line[0] === 'Alfred' && line.includes('ID')
  );
  assert.equal(ratingsGrid[ratingHeader + 1][0], null);
  const reasonColumn = ratingsGrid[ratingHeader].indexOf('Alfred rationale');
  assert.match(
    String(ratingsGrid[ratingHeader + 1][reasonColumn]),
    /not connected/
  );
});
