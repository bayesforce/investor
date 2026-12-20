import type { TickerCategory } from '#lib/data/markets/tickerTypes.ts';

export const tickerCategories: readonly { key: TickerCategory; label: string; shortLabel: string }[] = [
  { key: 'equities', label: 'Equities', shortLabel: 'Equities' },
  { key: 'metals', label: 'Metals', shortLabel: 'Metals' },
  { key: 'commodities', label: 'Commodities', shortLabel: 'Commodities' },
  { key: 'forex', label: 'Foreign exchange', shortLabel: 'Forex' },
  { key: 'custom', label: 'Custom', shortLabel: 'Custom' }
];
