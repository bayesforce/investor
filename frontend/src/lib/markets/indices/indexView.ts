import type { IndexDataset, IndexDefinition, IndexSnapshot } from '#lib/data/markets/indices/indexTypes.ts';

export type IndexUniverse = 'key' | 'all' | 'watchlist';
export type IndexView = 'performance' | 'breadth' | 'valuation' | 'risk';
export type IndexRow = Readonly<{ definition: IndexDefinition; snapshot: IndexSnapshot; rank: number }>;
export type IndexFilters = Readonly<{
  query: string;
  universe: IndexUniverse;
  markets: readonly string[];
  exposure: string;
  size: string;
  providers: readonly string[];
  weighting: string;
  watchlist: readonly string[];
}>;
export type IndexColumn =
  | 'level'
  | 'day'
  | 'month'
  | 'quarter'
  | 'ytd'
  | 'year'
  | 'trend'
  | 'breadth'
  | 'advancing'
  | 'declining'
  | 'above50'
  | 'above200'
  | 'pe'
  | 'pb'
  | 'dividendYield'
  | 'volatility'
  | 'drawdown'
  | 'belowHigh'
  | 'topTenWeight'
  | 'sector'
  | 'count'
  | 'asOf';
export type IndexSort = 'rank' | 'name' | 'market' | IndexColumn;
export const viewLabels: Record<IndexView, string> = {
  performance: 'Performance',
  breadth: 'Breadth',
  valuation: 'Valuation',
  risk: 'Risk & composition'
};
export const exposureLabels = { broad: 'Broad market', sector: 'Sector', strategy: 'Strategy' };
export const sizeLabels = {
  large: 'Large-cap',
  mid: 'Mid-cap',
  small: 'Small-cap',
  'large-mid': 'Large & mid-cap',
  all: 'All-cap'
};
export const weightingLabels = {
  cap: 'Market-cap weighted',
  price: 'Price weighted',
  equal: 'Equal weighted'
};
export const viewColumns: Record<IndexView, readonly IndexColumn[]> = {
  performance: ['level', 'day', 'month', 'ytd', 'year', 'trend', 'breadth', 'asOf'],
  breadth: ['day', 'advancing', 'declining', 'breadth', 'above50', 'above200', 'asOf'],
  valuation: ['pe', 'pb', 'dividendYield', 'year', 'topTenWeight', 'asOf'],
  risk: ['volatility', 'drawdown', 'belowHigh', 'topTenWeight', 'sector', 'count', 'asOf']
};
export const returnHeatmapColumns: readonly IndexColumn[] = [
  'day',
  'month',
  'quarter',
  'ytd',
  'year',
  'breadth',
  'asOf'
];
export const columnLabels: Record<IndexColumn, string> = {
  level: 'Level',
  day: '1D',
  month: '1M',
  quarter: '3M',
  ytd: 'YTD',
  year: '1Y',
  trend: '1Y trend',
  breadth: 'Advancing',
  advancing: 'Advancers',
  declining: 'Decliners',
  above50: 'Above 50D',
  above200: 'Above 200D',
  pe: 'P/E (TTM)',
  pb: 'P/B',
  dividendYield: 'Div. yield',
  volatility: '1Y volatility',
  drawdown: '1Y drawdown',
  belowHigh: 'Below 1Y high',
  topTenWeight: 'Top 10 weight',
  sector: 'Largest sector',
  count: 'Constituents',
  asOf: 'As of'
};
export const columnNotes: Record<IndexColumn, string> = {
  level: 'Index points in the native calculation currency. Index levels do not indicate valuation.',
  day: 'Price return versus the previous available session close.',
  month: 'One-month local-currency price return.',
  quarter: 'Three-month local-currency price return.',
  ytd: 'Price return since the previous calendar year-end.',
  year: 'One-year local-currency price return.',
  trend:
    'One year of closing observations. Each sparkline uses its own vertical scale; use returns for exact comparisons.',
  breadth:
    'Percentage of all index constituents advancing in the latest session, including unchanged constituents in the denominator.',
  advancing: 'Constituents advancing in the latest session.',
  declining: 'Constituents declining in the latest session.',
  above50: 'Percentage of constituents above their 50-day moving average.',
  above200: 'Percentage of constituents above their 200-day moving average.',
  pe: 'Trailing 12-month price-to-earnings ratio. Valuation dates can differ from price dates.',
  pb: 'Index price-to-book ratio.',
  dividendYield: 'Index dividend yield in percentage units.',
  volatility: 'Annualized standard deviation of weekly log returns over the displayed year.',
  drawdown: 'Maximum peak-to-trough decline across the available one-year closing observations.',
  belowHigh: 'Distance below the highest observed close in the displayed year; not an intraday high.',
  topTenWeight: 'Combined index weight of the ten largest constituents.',
  sector: 'Largest sector by index weight.',
  count: 'Number of constituents in this snapshot.',
  asOf: 'Observation date. Valuation view uses the fundamentals date; other views use the price date.'
};

export function indexRows(dataset: IndexDataset): IndexRow[] {
  const snapshots = new Map(dataset.snapshots.map((snapshot) => [snapshot.indexId, snapshot]));
  return dataset.definitions.flatMap((definition, rank) => {
    const snapshot = snapshots.get(definition.id);
    return snapshot ? [{ definition, snapshot, rank }] : [];
  });
}
const fold = (value: string) => value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();
export function filterIndices(rows: readonly IndexRow[], filters: IndexFilters) {
  const query = fold(filters.query.trim());
  return rows.filter(
    ({ definition: index }) =>
      (filters.universe === 'all' ||
        (filters.universe === 'key' && index.key) ||
        (filters.universe === 'watchlist' && filters.watchlist.includes(index.id))) &&
      (!filters.markets.length || filters.markets.includes(index.market)) &&
      (filters.exposure === 'all' || index.exposure === filters.exposure) &&
      (filters.size === 'any' || index.size === filters.size) &&
      (!filters.providers.length || filters.providers.includes(index.provider)) &&
      (filters.weighting === 'all' || index.weighting === filters.weighting) &&
      (!query ||
        fold(
          `${index.name} ${index.marketLabel} ${index.region} ${index.provider} ${index.description}`
        ).includes(query))
  );
}
export function observationDate(row: IndexRow, view: IndexView) {
  return view === 'valuation' ? row.snapshot.valuation.asOf : row.snapshot.priceDate;
}
export function indexValue(row: IndexRow, column: IndexSort, view: IndexView): number | string | null {
  const { definition: index, snapshot: point } = row;
  if (column === 'rank') return row.rank;
  if (column === 'name') return index.name;
  if (column === 'market') return index.marketLabel;
  if (column === 'level') return point.level;
  if (column === 'day' || column === 'month' || column === 'quarter' || column === 'ytd' || column === 'year')
    return point.returns[column];
  if (column === 'asOf') return observationDate(row, view);
  if (column === 'count') return index.constituents;
  if (column === 'sector') return point.leadingSector;
  if (column === 'topTenWeight') return point.topTenWeight;
  if (column === 'pe' || column === 'pb' || column === 'dividendYield') return point.valuation[column];
  if (column === 'volatility' || column === 'drawdown' || column === 'belowHigh') return point.risk[column];
  if (column === 'trend') return null;
  if (!point.breadth) return null;
  if (column === 'advancing' || column === 'declining') return point.breadth[column];
  const count =
    column === 'breadth'
      ? point.breadth.advancing
      : column === 'above50'
        ? point.breadth.above50Day
        : point.breadth.above200Day;
  return (count / index.constituents) * 100;
}
export function sortIndices(
  rows: readonly IndexRow[],
  key: IndexSort,
  direction: 'asc' | 'desc',
  view: IndexView
) {
  return [...rows].sort((a, b) => {
    const left = indexValue(a, key, view),
      right = indexValue(b, key, view);
    if (left === null) return right === null ? a.rank - b.rank : 1;
    if (right === null) return -1;
    const order =
      typeof left === 'number' && typeof right === 'number'
        ? left - right
        : String(left).localeCompare(String(right));
    return (direction === 'asc' ? order : -order) || a.rank - b.rank;
  });
}
export function indexHref(id: string) {
  return `/markets/indices/${encodeURIComponent(id)}`;
}
