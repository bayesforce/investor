import test from 'node:test';
import assert from 'node:assert/strict';
import { indicesDataset } from '#lib/data/markets/indices/indexSnapshots.ts';
import { indexRows } from '../indexView.ts';
import { quoteScopeOptions, filterQuoteScope } from '../quoteScope.ts';
import { heatmapScales, heatmapStyle } from '../quoteHeatmap.ts';
import type { QuoteRow } from '../quoteView.ts';

const rows = indexRows(indicesDataset);

test('country and index scopes form a union, deduplicate overlaps, and preserve source order', () => {
  const selection = ['m:IN', 'm:US', 'i:nifty-50', 'i:nikkei-225'];
  const actual = filterQuoteScope(rows, selection);
  const expected = rows.filter(
    (row) =>
      ['IN', 'US'].includes(row.definition.market) ||
      row.definition.id === 'nikkei-225'
  );
  assert.deepEqual(actual, expected);
  assert.equal(
    actual.filter((row) => row.definition.id === 'nifty-50').length,
    1
  );
  assert.deepEqual(filterQuoteScope(rows, []), rows);
  assert.deepEqual(filterQuoteScope(rows, ['i:unknown-index']), []);
});

test('scope options preserve canonical groups and cover countries and individual indices without ambiguous identities', () => {
  const options = quoteScopeOptions(indicesDataset.definitions);
  assert.equal(
    new Set(options.map((option) => option.value)).size,
    options.length
  );
  assert.equal(
    options.find((option) => option.value === 'm:GLOBAL')?.label,
    'Global'
  );
  assert.equal(
    options.find((option) => option.value === 'm:US')?.label,
    'United States'
  );
  assert.ok(
    options.some(
      (option) => option.value === 'i:nifty-50' && option.group === 'Indices'
    )
  );
  assert.equal(
    options.filter((option) => option.group === 'Indices').length,
    rows.length
  );
});

test('heat scales recompute per return column and scope, exclude nulls and absolute levels, and preserve zero', () => {
  const sample: QuoteRow[] = [
    {
      ...rows[0],
      snapshot: {
        ...rows[0].snapshot,
        returns: { ...rows[0].snapshot.returns, day: -2, month: 30 }
      }
    },
    {
      ...rows[1],
      snapshot: {
        ...rows[1].snapshot,
        returns: { ...rows[1].snapshot.returns, day: 1, month: -10 }
      }
    }
  ];
  const scales = heatmapScales(sample);
  assert.equal(scales.get('day'), 2);
  assert.equal(scales.get('month'), 30);
  assert.equal(scales.get('twoYear'), 0);
  assert.equal(scales.get('yearLow'), undefined);
  assert.equal(heatmapScales([sample[1]]).get('day'), 1);
  assert.equal(heatmapScales([]).get('day'), 0);
  assert.equal(heatmapStyle(null, 2), undefined);
  assert.equal(heatmapStyle(0, 2), undefined);
  assert.equal(heatmapStyle(1, 0), undefined);
  assert.match(heatmapStyle(-2, 2)!, /--investor-market-negative/);
  assert.match(heatmapStyle(1, 2)!, /--investor-market-positive/);
  assert.match(heatmapStyle(2, 2)!, /19%/);
});
