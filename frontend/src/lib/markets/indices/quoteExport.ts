import type { IndexDataset } from '#lib/data/markets/indices/indexTypes.ts';
import {
  notes,
  quoteValue,
  ratingColumns,
  ratingDetail,
  type QuoteRow,
  type QuoteTab
} from './quoteView.ts';
import {
  defaultColumnOrder,
  normalizeColumnOrder,
  sheetColumnLabel,
  type QuoteSheetColumn
} from './quoteColumnOrder.ts';
import { createQuoteWorkbook } from './quoteWorkbook.ts';

export type QuoteExportFormat = 'csv' | 'json' | 'xlsx';
type Cell = string | number | null;
export function quoteExportData(
  rows: readonly QuoteRow[],
  view: QuoteTab,
  dataset: IndexDataset,
  order: readonly QuoteSheetColumn[] = defaultColumnOrder(view)
) {
  const columns = normalizeColumnOrder(view, order);
  return {
    source: dataset.source,
    mode: dataset.mode,
    asOf: dataset.asOf,
    view: `Quotes / ${view}`,
    basis:
      'Local-currency price return. Levels in index points; returns in percentage units.',
    notes:
      'Illustrative design data, not a live market feed. Daily OHLC and technical indicators are authored fixtures. Volatility is derived from weekly closes. 52W ranges are close-based proxies. 2Y, 5Y and Alfred are unavailable.',
    columns: columns.map((key) => ({
      key,
      label: sheetColumnLabel(key),
      note: key === 'name' || key === 'market' ? null : (notes[key] ?? null)
    })),
    rows: rows.map((row) => ({
      id: row.definition.id,
      index: row.definition.name,
      market: row.definition.marketLabel,
      currency: row.definition.currency,
      priceDate: row.snapshot.priceDate,
      asOf: row.snapshot.asOf,
      values: Object.fromEntries(
        columns.map((column) => [column, quoteValue(row, column)])
      ),
      rationales:
        view === 'ratings'
          ? Object.fromEntries(
              columns
                .filter(
                  (column) =>
                    column !== 'name' &&
                    column !== 'market' &&
                    ratingColumns.includes(column)
                )
                .map((column) => [
                  column,
                  ratingDetail(
                    row,
                    column as Exclude<QuoteSheetColumn, 'name' | 'market'>
                  ).reason
                ])
            )
          : undefined
    }))
  };
}
export function quoteExportGrid(
  rows: readonly QuoteRow[],
  view: QuoteTab,
  dataset: IndexDataset,
  order: readonly QuoteSheetColumn[] = defaultColumnOrder(view)
): Cell[][] {
  const data = quoteExportData(rows, view, dataset, order);
  const columns = normalizeColumnOrder(view, order);
  return [
    ['Source', data.source],
    ['Mode', data.mode],
    ['Snapshot', data.asOf],
    ['View', data.view],
    ['Basis', data.basis],
    ['Notes', data.notes],
    ...data.columns
      .filter((column) => column.note)
      .map((column) => [column.label, column.note]),
    [],
    [
      ...columns.map(sheetColumnLabel),
      'ID',
      'Currency',
      'Price date',
      'As of',
      ...(view === 'ratings'
        ? columns
            .filter((key) => key !== 'name' && key !== 'market')
            .map((key) => `${sheetColumnLabel(key)} rationale`)
        : [])
    ],
    ...data.rows.map((row) => [
      ...columns.map((column) => row.values[column] ?? null),
      row.id,
      row.currency,
      row.priceDate,
      row.asOf,
      ...(view === 'ratings'
        ? columns
            .filter((key) => key !== 'name' && key !== 'market')
            .map((column) => row.rationales?.[column] ?? null)
        : [])
    ])
  ];
}
export function quoteCsv(grid: readonly (readonly Cell[])[]) {
  const escape = (value: Cell) => {
    const text =
      value === null
        ? 'N/A'
        : typeof value === 'string' && /^[\s]*[=+@-]/.test(value)
          ? "'" + value
          : String(value);
    return '"' + text.replaceAll('"', '""') + '"';
  };
  return '\uFEFF' + grid.map((row) => row.map(escape).join(',')).join('\r\n');
}
export function downloadQuotes(
  rows: readonly QuoteRow[],
  view: QuoteTab,
  dataset: IndexDataset,
  format: QuoteExportFormat,
  order: readonly QuoteSheetColumn[] = defaultColumnOrder(view)
) {
  let blob: Blob;
  if (format === 'json')
    blob = new Blob(
      [JSON.stringify(quoteExportData(rows, view, dataset, order), null, 2)],
      { type: 'application/json' }
    );
  else {
    const grid = quoteExportGrid(rows, view, dataset, order);
    blob =
      format === 'csv'
        ? new Blob([quoteCsv(grid)], { type: 'text/csv;charset=utf-8' })
        : createQuoteWorkbook(grid);
  }
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `investor-indices-quotes-${view}-${dataset.asOf.slice(0, 10)}.${format}`;
  document.body.appendChild(link);
  try {
    link.click();
  } finally {
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
