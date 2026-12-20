import test from 'node:test';
import assert from 'node:assert/strict';
import { indicesDataset } from '#lib/data/markets/indices/indexSnapshots.ts';
import { indexRows } from '../indexView.ts';
import {
  quoteValue,
  sortQuoteRows,
  ratingDetail,
  type QuoteRow
} from '../quoteView.ts';
import { quoteCsv, quoteExportData, quoteExportGrid } from '../quoteExport.ts';
import { createQuoteWorkbook } from '../quoteWorkbook.ts';

const rows: QuoteRow[] = indexRows(indicesDataset).map((row) => ({
  ...row,
  metrics: indicesDataset.quoteMetrics?.find(
    (metric) => metric.indexId === row.definition.id
  )
}));

test('quote fixtures have coherent OHLC, and sparse history never fabricates long-horizon returns', () => {
  for (const row of rows) {
    const m = row.metrics!;
    assert.ok(m.low <= Math.min(m.open, row.snapshot.level));
    assert.ok(m.high >= Math.max(m.open, row.snapshot.level));
    assert.equal(
      quoteValue(row, 'change'),
      row.snapshot.level - row.snapshot.previousClose
    );
    assert.equal(quoteValue(row, 'twoYear'), null);
    assert.equal(quoteValue(row, 'fiveYear'), null);
    assert.equal(quoteValue(row, 'alfred'), null);
    assert.ok(Number(quoteValue(row, 'awayHigh')) <= 0);
    assert.ok(Number(quoteValue(row, 'awayLow')) >= 0);
  }
  assert.equal(quoteValue(rows[0], 'sentiment'), null);
  const date = new Date(rows[0].snapshot.priceDate + 'T00:00:00Z');
  date.setUTCDate(date.getUTCDate() - 7);
  const prior = rows[0].snapshot.history.find(
    (point) => point.date === date.toISOString().slice(0, 10)
  )!;
  assert.equal(
    quoteValue(rows[0], 'week'),
    (rows[0].snapshot.level / prior.close - 1) * 100
  );
});

test('RSI ratings use disclosed thresholds, missing coverage stays missing, and neutral differs from unavailable', () => {
  const row = rows[0];
  for (const [rsi, expected] of [
    [29.99, 'Strong Buy'],
    [30, 'Buy'],
    [40, 'Neutral'],
    [60, 'Neutral'],
    [60.01, 'Sell'],
    [70.01, 'Strong Sell']
  ] as const) {
    const result = ratingDetail(
      { ...row, metrics: { ...row.metrics!, rsi } },
      'momentum'
    );
    assert.equal(result.value, expected);
    assert.match(result.reason, /Contrarian rule/);
  }
  assert.equal(
    ratingDetail({ ...row, metrics: undefined }, 'summary').value,
    null
  );
  const allAbove = {
    ...row,
    metrics: {
      ...row.metrics!,
      sma20: row.snapshot.level * 0.9,
      sma50: row.snapshot.level * 0.8,
      sma200: row.snapshot.level * 0.7
    }
  };
  assert.equal(ratingDetail(allAbove, 'movingAverages').value, 'Strong Buy');
});

test('numeric and ordinal sorts keep missing cells last without mutating rows', () => {
  const original = rows.map((row) => row.definition.id);
  for (const direction of ['asc', 'desc'] as const) {
    const sorted = sortQuoteRows(rows, 'change', direction);
    const changes = sorted.map((row) => Number(quoteValue(row, 'change')));
    assert.ok(
      changes
        .slice(1)
        .every((value, i) =>
          direction === 'asc' ? value >= changes[i] : value <= changes[i]
        )
    );
    const sentiments = sortQuoteRows(rows, 'sentiment', direction);
    assert.equal(quoteValue(sentiments.at(-1)!, 'sentiment'), null);
  }
  assert.deepEqual(
    rows.map((row) => row.definition.id),
    original
  );
});

test('exports retain active columns, filtered order, raw numbers, nulls, dates and rating rationales', async () => {
  const selection = rows.slice(3, 5).reverse();
  const data = quoteExportData(selection, 'performance', indicesDataset);
  assert.deepEqual(
    data.rows.map((row) => row.id),
    selection.map((row) => row.definition.id)
  );
  assert.equal(data.rows[0].values.twoYear, null);
  assert.equal(typeof data.rows[0].values.day, 'number');
  assert.equal(data.rows[0].priceDate, selection[0].snapshot.priceDate);
  assert.equal(data.mode, 'fixture');
  assert.ok(
    quoteExportData(selection, 'ratings', indicesDataset).rows[0].rationales
      ?.momentum
  );
  assert.match(
    quoteCsv([['=1+1', 'S&P "500"', -1, null]]),
    /"'=1\+1","S&P ""500""","-1","N\/A"/
  );
  const workbook = createQuoteWorkbook(
    quoteExportGrid(selection, 'price', indicesDataset)
  );
  const bytes = new Uint8Array(await workbook.arrayBuffer());
  assert.deepEqual([...bytes.slice(0, 4)], [0x50, 0x4b, 0x03, 0x04]);
  assert.match(new TextDecoder().decode(bytes), /xl\/worksheets\/sheet1.xml/);
  assert.match(new TextDecoder().decode(bytes), /S&amp;P/);
});
