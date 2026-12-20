import { quoteValue, type QuoteColumn, type QuoteRow } from './quoteView.ts';

// Only comparable percentage returns are shaded. Index levels and 52W prices
// have incompatible scales across indices and should never imply relative merit.
export const heatmapColumns: readonly QuoteColumn[] = [
  'day',
  'week',
  'month',
  'quarter',
  'halfYear',
  'year',
  'twoYear',
  'fiveYear',
  'awayLow',
  'awayHigh'
];
export function heatmapScales(rows: readonly QuoteRow[]) {
  return new Map(
    heatmapColumns.map((column) => [
      column,
      rows.reduce((maximum, row) => {
        const value = quoteValue(row, column);
        return typeof value === 'number'
          ? Math.max(maximum, Math.abs(value))
          : maximum;
      }, 0)
    ])
  );
}
export function heatmapStyle(
  value: string | number | null,
  scale: number | undefined
) {
  if (typeof value !== 'number' || value === 0 || !scale) return undefined;
  const intensity = 3 + Math.min(1, Math.abs(value) / scale) * 16;
  const token =
    value > 0 ? '--investor-market-positive' : '--investor-market-negative';
  return `--cell-heat: color-mix(in srgb, var(${token}) ${intensity}%, var(--bf-warm-white))`;
}
