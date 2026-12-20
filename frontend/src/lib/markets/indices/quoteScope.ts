import type { SelectOption } from '@bayesforce/ui';
import type { IndexDefinition } from '#lib/data/markets/indices/indexTypes.ts';
import type { IndexRow } from './indexView.ts';

export function quoteScopeOptions(
  definitions: readonly IndexDefinition[]
): SelectOption[] {
  const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
  const markets = new Map<string, { label: string; count: number }>();
  for (const index of definitions) {
    const previous = markets.get(index.market);
    markets.set(index.market, {
      label:
        index.market === 'GLOBAL'
          ? 'Global'
          : index.market === 'EU'
            ? 'Europe / Eurozone'
            : (regionNames.of(index.market) ?? index.marketLabel),
      count: (previous?.count ?? 0) + 1
    });
  }
  return [
    ...[...markets]
      .sort((a, b) => a[1].label.localeCompare(b[1].label))
      .map(([id, market]) => ({
        value: `m:${id}`,
        label: market.label,
        group: 'Countries & markets',
        description: `${market.count} ${market.count === 1 ? 'index' : 'indices'}`,
        icon: 'Globe' as const
      })),
    ...[...definitions]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((index) => ({
        value: `i:${index.id}`,
        label: index.name,
        group: 'Indices',
        description: `${index.marketLabel} · ${index.provider}`,
        icon: 'ChartLine' as const
      }))
  ];
}

// Country and index tokens form a union. An explicitly chosen index remains in
// scope even when it belongs to a country outside the selected country tokens.
export function filterQuoteScope<T extends IndexRow>(
  rows: readonly T[],
  selection: readonly string[]
): T[] {
  if (!selection.length) return [...rows];
  const selected = new Set(selection);
  return rows.filter(
    ({ definition }) =>
      selected.has(`m:${definition.market}`) ||
      selected.has(`i:${definition.id}`)
  );
}
