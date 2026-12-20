import {
  labels,
  quoteColumns,
  quoteTabs,
  type QuoteColumn,
  type QuoteTab
} from './quoteView.ts';

export type QuoteSheetColumn = 'name' | 'market' | QuoteColumn;
export type QuoteColumnOrders = Record<QuoteTab, QuoteSheetColumn[]>;
export const columnOrderStorageKey = 'investor.indices.column-order.v1';
export const sheetColumnLabel = (column: QuoteSheetColumn) =>
  column === 'name' ? 'Index' : column === 'market' ? 'Market' : labels[column];
export const defaultColumnOrder = (view: QuoteTab): QuoteSheetColumn[] => [
  'name',
  'market',
  ...quoteColumns[view]
];

// Saved layouts are preferences, not schema. Discard unknown keys and duplicates,
// and append newly introduced columns so older layouts never conceal new data.
export function normalizeColumnOrder(
  view: QuoteTab,
  saved: unknown
): QuoteSheetColumn[] {
  const defaults = defaultColumnOrder(view);
  if (!Array.isArray(saved)) return defaults;
  const ordered = [
    ...new Set(
      saved.filter((key): key is QuoteSheetColumn => defaults.includes(key))
    )
  ];
  return [...ordered, ...defaults.filter((key) => !ordered.includes(key))];
}
export function readColumnOrders(saved?: string | null): QuoteColumnOrders {
  let parsed: Partial<Record<QuoteTab, unknown>> = {};
  try {
    const value: unknown = saved ? JSON.parse(saved) : {};
    if (value && typeof value === 'object' && !Array.isArray(value))
      parsed = value;
  } catch {
    /* Malformed preferences fall back to the current column schema. */
  }
  return Object.fromEntries(
    quoteTabs.map((view) => [view, normalizeColumnOrder(view, parsed[view])])
  ) as QuoteColumnOrders;
}

// A boundary is a gap in the original order, including the gaps at either end.
export function moveColumnToBoundary(
  order: readonly QuoteSheetColumn[],
  column: QuoteSheetColumn,
  boundary: number
): QuoteSheetColumn[] {
  const source = order.indexOf(column);
  if (
    source < 0 ||
    !Number.isInteger(boundary) ||
    boundary < 0 ||
    boundary > order.length
  )
    return [...order];
  const next = order.filter((key) => key !== column);
  next.splice(boundary > source ? boundary - 1 : boundary, 0, column);
  return next;
}
export function moveColumnBy(
  order: readonly QuoteSheetColumn[],
  column: QuoteSheetColumn,
  direction: -1 | 1
) {
  const source = order.indexOf(column),
    target = source + direction;
  if (source < 0 || target < 0 || target >= order.length) return [...order];
  return moveColumnToBoundary(
    order,
    column,
    direction === 1 ? target + 1 : target
  );
}
export const columnOrdersEqual = (
  left: readonly QuoteSheetColumn[],
  right: readonly QuoteSheetColumn[]
) => left.length === right.length && left.every((key, i) => key === right[i]);
