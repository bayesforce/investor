import test from 'node:test';
import assert from 'node:assert/strict';
import { indicesDataset } from '#lib/data/markets/indices/indexSnapshots.ts';
import { filterIndices, indexRows, indexValue, sortIndices, type IndexFilters } from '../indexView.ts';
import { exportIndices, formatIndexValue, formatReturn } from '../indexFormatting.ts';
import { resolveWorkspaceTab } from '#lib/workspace/tabs/tabDefinitions.ts';

const rows = indexRows(indicesDataset);
const base: IndexFilters = {
  query: '',
  universe: 'all',
  markets: [],
  exposure: 'all',
  size: 'any',
  providers: [],
  weighting: 'all',
  watchlist: []
};
const rounded = (value: number) => Math.round(value * 100) / 100;

test('each index has one stable identity and a matching internally coherent snapshot', () => {
  const ids = indicesDataset.definitions.map((index) => index.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(rows.length, ids.length);
  assert.deepEqual(new Set(indicesDataset.snapshots.map((point) => point.indexId)), new Set(ids));
  for (const market of ['IN', 'US', 'JP', 'GB', 'CN', 'TW'])
    assert.ok(rows.some((row) => row.definition.market === market));
  for (const { snapshot } of rows) {
    assert.equal(snapshot.history.at(-1)?.close, snapshot.level);
    assert.equal(snapshot.history.at(-1)?.date, snapshot.priceDate);
    assert.ok(
      snapshot.history.every(
        (point, i, values) =>
          Number.isFinite(point.close) && point.close > 0 && (i === 0 || point.date > values[i - 1].date)
      )
    );
    assert.equal(snapshot.risk.high, Math.max(...snapshot.history.map((point) => point.close)));
    assert.equal(snapshot.risk.low, Math.min(...snapshot.history.map((point) => point.close)));
    assert.ok(snapshot.risk.drawdown <= 0 && snapshot.risk.belowHigh <= 0 && snapshot.risk.volatility >= 0);
  }
});

test('displayed returns reconcile to the exact closes used by the chart', () => {
  for (const { snapshot } of rows) {
    const date = new Date(snapshot.priceDate + 'T00:00:00Z');
    const previous = new Date(+date - 86_400_000),
      month = new Date(date),
      quarter = new Date(date),
      year = new Date(date);
    month.setUTCMonth(month.getUTCMonth() - 1);
    quarter.setUTCMonth(quarter.getUTCMonth() - 3);
    year.setUTCFullYear(year.getUTCFullYear() - 1);
    const dates = {
      day: previous.toISOString().slice(0, 10),
      month: month.toISOString().slice(0, 10),
      quarter: quarter.toISOString().slice(0, 10),
      ytd: '2025-12-31',
      year: year.toISOString().slice(0, 10)
    };
    for (const [key, reference] of Object.entries(dates)) {
      const point = snapshot.history.find((point) => point.date === reference);
      assert.ok(point, `${snapshot.indexId} is missing ${key}'s reference close`);
      assert.equal(
        snapshot.returns[key as keyof typeof snapshot.returns],
        rounded((snapshot.level / point.close - 1) * 100)
      );
    }
  }
});

test('breadth reconciles to the whole constituent universe and missing data stays null', () => {
  for (const { definition, snapshot } of rows) {
    if (!snapshot.breadth) continue;
    const { advancing, declining, unchanged, above50Day, above200Day } = snapshot.breadth;
    assert.equal(advancing + declining + unchanged, definition.constituents);
    assert.ok(
      [advancing, declining, unchanged, above50Day, above200Day].every(
        (count) => Number.isInteger(count) && count >= 0 && count <= definition.constituents
      )
    );
  }
  const global = rows.find((row) => row.definition.id === 'msci-acwi')!;
  assert.equal(indexValue(global, 'breadth', 'performance'), null);
  assert.equal(formatIndexValue(global, 'breadth', 'performance'), 'N/A');
  const taiwan = rows.find((row) => row.definition.id === 'taiex')!;
  assert.equal(indexValue(taiwan, 'pe', 'valuation'), null);
  assert.equal(formatReturn(0), '0.00%');
});

test('geography, size, exposure, provider, weighting and search filters compose', () => {
  assert.deepEqual(
    filterIndices(rows, { ...base, markets: ['IN'], size: 'mid' }).map((row) => row.definition.id),
    ['nifty-midcap-150']
  );
  const result = filterIndices(rows, {
    ...base,
    markets: ['IN', 'US'],
    providers: ['NSE Indices'],
    weighting: 'equal'
  });
  assert.deepEqual(
    result.map((row) => row.definition.id),
    ['nifty-50-equal-weight']
  );
  assert.ok(
    filterIndices(rows, { ...base, query: 'nasdaq' }).every((row) =>
      `${row.definition.name} ${row.definition.provider}`.toLowerCase().includes('nasdaq')
    )
  );
  assert.equal(filterIndices(rows, { ...base, query: 'no-such-index' }).length, 0);
  assert.ok(
    filterIndices(rows, { ...base, exposure: 'sector' }).every((row) => row.definition.exposure === 'sector')
  );
});

test('key indices and watchlists preserve identity and do not mutate source data', () => {
  assert.ok(filterIndices(rows, { ...base, universe: 'key' }).every((row) => row.definition.key));
  assert.equal(filterIndices(rows, { ...base, universe: 'watchlist' }).length, 0);
  assert.deepEqual(
    filterIndices(rows, { ...base, universe: 'watchlist', watchlist: ['nifty-50', 'sp-500'] }).map(
      (row) => row.definition.id
    ),
    ['sp-500', 'nifty-50']
  );
  const original = rows.map((row) => row.definition.id);
  sortIndices(rows, 'day', 'desc', 'performance');
  assert.deepEqual(
    rows.map((row) => row.definition.id),
    original
  );
});

test('numeric sorting handles negative values and keeps missing values last in both directions', () => {
  for (const direction of ['asc', 'desc'] as const) {
    const sorted = sortIndices(rows, 'day', direction, 'performance');
    for (let i = 1; i < sorted.length; i++)
      assert.ok(
        direction === 'asc'
          ? sorted[i].snapshot.returns.day >= sorted[i - 1].snapshot.returns.day
          : sorted[i].snapshot.returns.day <= sorted[i - 1].snapshot.returns.day
      );
    const valuations = sortIndices(rows, 'pe', direction, 'valuation');
    const firstMissing = valuations.findIndex((row) => row.snapshot.valuation.pe === null);
    assert.ok(firstMissing > 0);
    assert.ok(valuations.slice(firstMissing).every((row) => row.snapshot.valuation.pe === null));
  }
});

test('index routes resolve canonical entity tabs and reject unknown index identities', () => {
  for (const row of rows) {
    const tab = resolveWorkspaceTab(`/markets/indices/${row.definition.id}`)!;
    assert.equal(tab.entityId, row.definition.id);
    assert.equal(tab.title, row.definition.name);
    assert.equal(tab.viewId, 'index-detail');
    assert.equal(tab.section, 'markets');
  }
  assert.equal(resolveWorkspaceTab('/markets/indices/not-an-index'), undefined);
});

test('exports include their basis and source without turning missing values into zero', () => {
  const selected = rows.filter((row) => ['nifty-50', 'taiex'].includes(row.definition.id));
  const csv = exportIndices(selected, ['pe', 'year', 'trend', 'asOf'], 'valuation', indicesDataset.source);
  assert.match(csv, /Investor design data/);
  assert.match(csv, /Local-currency price return/);
  assert.match(csv, /N\/A/);
  assert.match(csv, /"2026-11-30"/);
  assert.match(csv, /"2026-12-18"/);
  assert.match(csv, /1Y closing observations/);
  assert.match(csv, /2025-12-18: /);
  assert.match(csv, /Nifty 50/);
  assert.match(csv, /TAIEX/);
});
