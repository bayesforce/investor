<script lang="ts">
  import { tick, onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { Alert } from '@bayesforce/ui';
  import type {
    IndexDataset,
    IndexDefinition
  } from '#lib/data/markets/indices/indexTypes.ts';
  import { useWorkspaceTabs } from '#lib/workspace/tabs/workspaceTabs.svelte.ts';
  import { useIndicesResearch } from './indicesResearch.svelte.ts';
  import { filterIndices, indexHref, indexRows } from './indexView';
  import type { IndexUniverse } from './indexView';
  import { sortQuoteRows, type QuoteTab, type QuoteSort } from './quoteView';
  import {
    readColumnOrders,
    columnOrderStorageKey,
    normalizeColumnOrder,
    moveColumnBy,
    defaultColumnOrder,
    type QuoteSheetColumn
  } from './quoteColumnOrder';
  import { filterQuoteScope } from './quoteScope';
  import { downloadQuotes, type QuoteExportFormat } from './quoteExport';
  import QuoteTabs from './QuoteTabs.svelte';
  import IndicesToolbar from './IndicesToolbar.svelte';
  import IndicesTable from './IndicesTable.svelte';

  let { dataset }: { dataset: IndexDataset } = $props();
  const workspace = useWorkspaceTabs();
  const research = useIndicesResearch();
  let root: HTMLElement;
  let universe = $state<IndexUniverse>('all');
  let scope = $state<string[]>([]);
  let view = $state<QuoteTab>('price');
  let sortKey = $state<QuoteSort>('rank');
  let direction = $state<'asc' | 'desc'>('asc');
  let error = $state('');
  let columnOrders = $state(readColumnOrders());
  let columns = $derived(columnOrders[view]);
  let sessionLayout = $state(false);
  onMount(() => {
    try {
      columnOrders = readColumnOrders(
        localStorage.getItem(columnOrderStorageKey)
      );
    } catch {
      sessionLayout = true;
    }
  });
  function reorderColumns(next: readonly QuoteSheetColumn[]) {
    columnOrders[view] = normalizeColumnOrder(view, next);
    try {
      localStorage.setItem(columnOrderStorageKey, JSON.stringify(columnOrders));
      sessionLayout = false;
    } catch {
      sessionLayout = true;
    }
  }
  function moveColumn(column: QuoteSheetColumn, direction: -1 | 1) {
    reorderColumns(moveColumnBy(columns, column, direction));
  }

  let metricsById = $derived(
    new Map(dataset.quoteMetrics?.map((metric) => [metric.indexId, metric]))
  );
  let rows = $derived(indexRows(dataset));
  let filtered = $derived(
    filterQuoteScope(
      filterIndices(rows, {
        query: '',
        universe,
        markets: [],
        exposure: 'all',
        size: 'any',
        providers: [],
        weighting: 'all',
        watchlist: research.watchlist
      }),
      scope
    ).map((row) => ({ ...row, metrics: metricsById.get(row.definition.id) }))
  );
  let visible = $derived(sortQuoteRows(filtered, sortKey, direction));
  let marketCount = $derived(
    new Set(filtered.map((row) => row.definition.market)).size
  );

  function reset() {
    scope = [];
  }
  function changeView(next: QuoteTab) {
    view = next;
    sortKey = 'rank';
    direction = 'asc';
  }
  function sort(key: QuoteSort) {
    direction =
      sortKey === key
        ? direction === 'asc'
          ? 'desc'
          : 'asc'
        : key === 'name' || key === 'market'
          ? 'asc'
          : 'desc';
    sortKey = key;
  }
  async function openIndex(index: IndexDefinition, event: MouseEvent) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    error = '';
    // Preserve the directory before the section's reusable detail preview is opened.
    workspace.keepOpen('/markets/indices');
    try {
      await goto(indexHref(index.id), { reset: false });
      await tick();
      document
        .getElementById(`index-heading-${index.id}`)
        ?.focus({ preventScroll: true });
    } catch {
      error = `Could not open ${index.name}. Please try again.`;
    }
  }
  async function watchlist(id: string) {
    const removingFromList =
      universe === 'watchlist' && research.watchlist.includes(id);
    if (removingFromList && document.activeElement instanceof HTMLElement)
      document.activeElement.blur();
    research.toggleWatchlist(id);
    if (removingFromList) {
      await tick();
      root
        ?.querySelector<HTMLElement>('tbody a, [role="combobox"]')
        ?.focus({ preventScroll: true });
    }
  }
  function exportRows(format: QuoteExportFormat) {
    try {
      downloadQuotes(visible, view, dataset, format, columns);
      error = '';
    } catch {
      error = 'Could not create the download. Please try again.';
    }
  }
</script>

<section
  class="indices-workspace"
  aria-label="Indices browser"
  bind:this={root}
>
  <IndicesToolbar
    {dataset}
    count={visible.length}
    bind:scope
    onExport={exportRows}
  />
  <QuoteTabs
    tab={view}
    bind:universe
    watchlistCount={research.watchlist.length}
    onTabChange={changeView}
    {columns}
    onResetColumns={() => reorderColumns(defaultColumnOrder(view))}
  />
  {#if error}<div class="indices-error">
      <Alert severity="error">{error}</Alert>
    </div>{/if}
  <IndicesTable
    rows={visible}
    {view}
    {columns}
    {sortKey}
    {direction}
    watchlist={research.watchlist}
    {universe}
    latestDate={dataset.asOf.slice(0, 10)}
    onSort={sort}
    onReorder={reorderColumns}
    onMoveColumn={moveColumn}
    onOpen={openIndex}
    onWatchlist={watchlist}
    onReset={reset}
    onBrowseAll={() => (universe = 'all')}
  />
  <footer class="indices-footer">
    <div class="status-coverage" aria-live="polite">
      <span>
        {visible.length}
        {visible.length === 1 ? 'index' : 'indices'} · {marketCount}
        {marketCount === 1 ? 'market' : 'markets'}
      </span><span class="fixture-label">Design data</span>
      {#if sessionLayout}<span
          title="Browser storage is unavailable. Column order is retained for this session."
        >
          Session layout
        </span>{/if}
    </div>
    <span class="view-context">
      {#if view === 'performance'}Local currency · Price return · Heat per
        column · 52W closes
      {:else if view === 'technical'}Daily indicator fixtures · Volatility from
        weekly closes
      {:else if view === 'ratings'}Derived technical signals · Hover for
        rationale · Alfred unavailable
      {:else}Local currency · Index points · Sentiment from constituent breadth{/if}
    </span>
  </footer>
</section>

<style>
  .indices-workspace {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 0;
    min-width: 0;
    background: var(--bf-warm-white);
  }
  .indices-error {
    padding: 8px 16px;
  }
  .indices-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex: none;
    gap: 8px 16px;
    min-height: 28px;
    padding: 4px 16px;
    border-top: 1px solid var(--bf-border-gray);
    color: var(--bf-slate-gray);
    font-size: 11px;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
  }
  .status-coverage {
    display: flex;
    align-items: center;
    gap: 10px;
    white-space: nowrap;
  }
  .fixture-label {
    font-size: 10px;
    padding: 2px 5px;
    border: 1px solid var(--bf-border-gray);
    border-radius: 3px;
    line-height: 1;
  }
  .view-context {
    text-align: right;
  }
  @media (max-width: 640px) {
    .indices-footer {
      flex-wrap: wrap;
      padding-inline: 12px;
      font-size: 10px;
    }
    .view-context {
      text-align: left;
    }
  }
</style>
