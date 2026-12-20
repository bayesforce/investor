import { columnLabels, indexValue, type IndexColumn, type IndexRow, type IndexView } from './indexView.ts';

const decimal = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const integer = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const dateFormat = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', timeZone: 'UTC' });
const fullDateFormat = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC'
});
export const formatLevel = (value: number) => decimal.format(value);
export const formatDate = (value: string) =>
  dateFormat.format(new Date(value.length === 10 ? value + 'T00:00:00Z' : value));
export const formatFullDate = (value: string) =>
  fullDateFormat.format(new Date(value.length === 10 ? value + 'T00:00:00Z' : value));
export function formatReturn(value: number) {
  return `${value > 0 ? '+' : value < 0 ? '−' : ''}${Math.abs(value).toFixed(2)}%`;
}
export function isReturnColumn(column: IndexColumn) {
  return ['day', 'month', 'quarter', 'ytd', 'year', 'drawdown', 'belowHigh'].includes(column);
}
export function formatIndexValue(row: IndexRow, column: IndexColumn, view: IndexView) {
  const value = indexValue(row, column, view);
  if (value === null) return 'N/A';
  if (column === 'asOf') return formatDate(String(value));
  if (typeof value === 'string') return value;
  if (isReturnColumn(column)) return formatReturn(value);
  if (column === 'level') return formatLevel(value);
  if (column === 'count' || column === 'advancing' || column === 'declining') return integer.format(value);
  if (column === 'pe' || column === 'pb') return value.toFixed(1) + '×';
  return value.toFixed(1) + '%';
}
export function unavailableReason(column: IndexColumn) {
  return ['breadth', 'advancing', 'declining', 'above50', 'above200'].includes(column)
    ? 'Constituent breadth is unavailable for this index.'
    : 'This valuation measure is unavailable for the snapshot.';
}
export function exportIndices(
  rows: readonly IndexRow[],
  columns: readonly IndexColumn[],
  view: IndexView,
  source: string
) {
  const escape = (value: unknown) => '"' + String(value).replaceAll('"', '""') + '"';
  const lines = [
    ['Source', source],
    ['Return basis', 'Local-currency price return'],
    [
      'Index',
      'Market',
      'Currency',
      'Price date',
      'Valuation date',
      ...columns.map((column) => (column === 'trend' ? '1Y closing observations' : columnLabels[column]))
    ],
    ...rows.map((row) => [
      row.definition.name,
      row.definition.marketLabel,
      row.definition.currency,
      row.snapshot.priceDate,
      row.snapshot.valuation.asOf,
      ...columns.map((column) =>
        column === 'trend'
          ? row.snapshot.history.map((point) => `${point.date}: ${point.close}`).join(' | ')
          : column === 'asOf'
            ? String(indexValue(row, column, view))
            : formatIndexValue(row, column, view)
      )
    ])
  ];
  return '\uFEFF' + lines.map((line) => line.map(escape).join(',')).join('\r\n');
}
