<script lang="ts">
  import { onDestroy, tick, untrack } from 'svelte';
  import { Button, Icon } from '@bayesforce/ui';
  import type { IndexDefinition } from '#lib/data/markets/indices/indexTypes.ts';
  import type { IndexUniverse } from './indexView';
  import QuoteColumnHeading from './QuoteColumnHeading.svelte';
  import QuoteIndexIdentity from './QuoteIndexIdentity.svelte';
  import QuoteMetricCell from './QuoteMetricCell.svelte';
  import { QuoteColumnDrag } from './quoteColumnDrag.svelte';
  import { sheetColumnLabel, type QuoteSheetColumn } from './quoteColumnOrder';
  import { heatmapScales, heatmapStyle } from './quoteHeatmap';
  import {
    notes,
    quoteLabels,
    quoteValue,
    ratingColumns,
    type QuoteRow,
    type QuoteColumn,
    type QuoteSort,
    type QuoteTab
  } from './quoteView';
  let {
    rows,
    view,
    columns,
    sortKey,
    direction,
    watchlist,
    universe,
    latestDate,
    onSort,
    onOpen,
    onWatchlist,
    onReset,
    onBrowseAll,
    onReorder,
    onMoveColumn
  }: {
    rows: readonly QuoteRow[];
    view: QuoteTab;
    columns: readonly QuoteSheetColumn[];
    sortKey: QuoteSort;
    direction: 'asc' | 'desc';
    watchlist: readonly string[];
    universe: IndexUniverse;
    latestDate: string;
    onSort: (key: QuoteSort) => void;
    onOpen: (index: IndexDefinition, event: MouseEvent) => void;
    onWatchlist: (id: string) => void;
    onReset: () => void;
    onBrowseAll: () => void;
    onReorder: (columns: QuoteSheetColumn[]) => void;
    onMoveColumn: (column: QuoteSheetColumn, direction: -1 | 1) => void;
  } = $props();
  let root: HTMLDivElement;
  const instructionsId = $props.id();
  const drag = new QuoteColumnDrag(
    () => columns,
    (next) => {
      onReorder(next);
    }
  );
  let scales = $derived(
    view === 'performance'
      ? heatmapScales(rows)
      : new Map<QuoteColumn, number>()
  );
  function metricWeight(column: QuoteSheetColumn) {
    if (column === 'name' || column === 'market') return 0;
    if (['awayLow', 'awayHigh', 'summary', 'movingAverages'].includes(column))
      return 146;
    if (column === 'day' || column === 'change') return 110;
    return column === 'sentiment' ? 118 : 98;
  }
  let metricWeightTotal = $derived(
    columns.reduce((total, column) => total + metricWeight(column), 0)
  );
  function columnWidth(column: QuoteSheetColumn) {
    if (column === 'name') return 'var(--index-column-width)';
    if (column === 'market') return 'var(--market-column-width)';
    // Only metric columns share surplus space. Giving every col a fixed width
    // makes the browser stretch Index and Market differently for each tab.
    return `calc((100% - var(--index-column-width) - var(--market-column-width)) * ${metricWeight(column) / metricWeightTotal})`;
  }
  let firstIsIndex = $derived(columns[0] === 'name');
  onDestroy(() => drag.destroy());
  $effect(() => {
    view;
    untrack(() => drag.cancel());
  });
  function columnNote(column: QuoteSheetColumn) {
    if (column === 'name')
      return 'Canonical index identity. Drag to any position. Index remains frozen during scrolling while it is the first column.';
    if (column === 'market')
      return 'Country or regional market. Drag to change its position.';
    return (
      (notes[column] ??
        `${sheetColumnLabel(column)} · Illustrative design data.`) +
      (view === 'performance' && scales.has(column)
        ? ' Heat intensity is scaled separately for each column across the current results, centered on zero. Green indicates positive values and red negative values; signs show direction.'
        : '')
    );
  }
  function sortState(key: QuoteSort) {
    return sortKey === key
      ? direction === 'asc'
        ? ('ascending' as const)
        : ('descending' as const)
      : ('none' as const);
  }
  function isNumeric(column: QuoteSheetColumn) {
    return (
      column !== 'name' &&
      column !== 'market' &&
      column !== 'sentiment' &&
      !ratingColumns.includes(column)
    );
  }
  function isCategorical(column: QuoteSheetColumn) {
    return (
      column === 'sentiment' || ratingColumns.includes(column as QuoteColumn)
    );
  }
  function sort(key: QuoteSort, event: MouseEvent) {
    if (event.detail === 0 || !drag.consumeClick()) onSort(key);
  }
  async function move(column: QuoteSheetColumn, direction: -1 | 1) {
    onMoveColumn(column, direction);
    await tick();
    root
      ?.querySelector<HTMLElement>(`[data-sheet-column="${column}"] button`)
      ?.focus({ preventScroll: true });
    root
      ?.querySelector<HTMLElement>(`[data-sheet-column="${column}"]`)
      ?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    drag.announcement = `${sheetColumnLabel(column)} is at position ${columns.indexOf(column) + 1} of ${columns.length}.`;
  }
</script>

<div
  class="table-panel"
  class:column-dragging={drag.active}
  id="quotes-panel"
  role="tabpanel"
  aria-labelledby={`quotes-tab-${view}`}
  bind:this={root}
>
  <p class="visually-hidden" id={instructionsId}>
    Select a heading to sort. Drag it to reorder columns, or press Alt and Left
    or Right while focused. The Reset column layout button restores the default
    order for this tab.
  </p>
  <span class="visually-hidden" role="status" aria-live="polite">
    {drag.announcement}
  </span>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex (Scrollable comparison table needs keyboard access.) -->
  <div
    class="indices-table-scroll"
    role="region"
    aria-label={`${quoteLabels[view]} indices table`}
    tabindex="0"
  >
    {#if rows.length}
      <table
        class:performance-table={view === 'performance'}
        style:min-width={`${view === 'price' ? 1110 : view === 'ratings' ? 1130 : 1630}px`}
      >
        <caption class="visually-hidden">
          {quoteLabels[view]} comparison. Illustrative design data. Levels in points;
          returns in percent. Headers support sorting and column reordering.
        </caption>
        <colgroup>
          {#each columns as column (column)}<col
              style:width={columnWidth(column)}
            />{/each}
        </colgroup>
        <thead>
          <tr>
            {#each columns as column, position (column)}<th
                scope="col"
                data-sheet-column={column}
                class:identity-heading={column === 'name'}
                class:frozen-identity={column === 'name' && firstIsIndex}
                class:numeric={isNumeric(column)}
                class:categorical={isCategorical(column)}
                class:drag-source={drag.active && drag.source === column}
                aria-colindex={position + 1}
                aria-sort={sortState(column)}
              >
                <QuoteColumnHeading
                  label={view === 'performance' && column === 'day'
                    ? '1D'
                    : sheetColumnLabel(column)}
                  {column}
                  note={columnNote(column)}
                  {sortKey}
                  {direction}
                  onSort={sort}
                  {instructionsId}
                  onPointerDown={(event) => drag.start(event, column)}
                  onMove={(direction) => move(column, direction)}
                />
              </th>{/each}
          </tr>
        </thead>
        <tbody>
          {#each rows as row (row.definition.id)}<tr>
              {#each columns as column, position (column)}
                {#if column === 'name'}<th
                    scope="row"
                    class="identity-cell"
                    class:frozen-identity={firstIsIndex}
                    aria-colindex={position + 1}
                  >
                    <QuoteIndexIdentity
                      {row}
                      saved={watchlist.includes(row.definition.id)}
                      {latestDate}
                      {onWatchlist}
                      {onOpen}
                    />
                  </th>
                {:else if column === 'market'}<td
                    class="market-cell"
                    aria-colindex={position + 1}
                  >
                    {row.definition.marketLabel}
                  </td>
                {:else}<QuoteMetricCell
                    {row}
                    {column}
                    performance={view === 'performance'}
                    heatStyle={view === 'performance'
                      ? heatmapStyle(
                          quoteValue(row, column),
                          scales.get(column)
                        )
                      : undefined}
                  />{/if}
              {/each}
            </tr>{/each}
        </tbody>
      </table>
    {:else}<div class="empty-state">
        <div class="indices-empty">
          <Icon
            name={universe === 'watchlist' ? 'Bookmark' : 'Search'}
            size={25}
          />
          <h2>
            {universe === 'watchlist' && !watchlist.length
              ? 'Your watchlist is empty'
              : 'No matching indices'}
          </h2>
          <p>
            {universe === 'watchlist' && !watchlist.length
              ? 'Use the bookmark beside an index to add it to your watchlist.'
              : 'Choose another market or reset your search and filters.'}
          </p>
          <div>
            {#if universe !== 'all'}<Button
                variant="secondary"
                size="xs"
                onclick={onBrowseAll}
              >
                Browse all indices
              </Button>{/if}<Button variant="text" size="xs" onclick={onReset}>
              Reset filters
            </Button>
          </div>
        </div>
      </div>{/if}
  </div>
  {#if drag.active && drag.source}
    <div
      class="column-ghost"
      aria-hidden="true"
      style:left={`${drag.x}px`}
      style:top={`${drag.y}px`}
    >
      <Icon name="Table" size={13} />{sheetColumnLabel(drag.source)}
    </div>
    {#if drag.boundary !== null}<div
        class="column-drop-marker"
        aria-hidden="true"
        style:left={`${drag.lineX}px`}
        style:top={`${drag.top}px`}
        style:height={`${drag.bottom - drag.top}px`}
      ></div>{/if}
  {/if}
</div>

<style>
  .table-panel {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    min-width: 0;
  }
  .indices-table-scroll {
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow: auto;
    scrollbar-width: thin;
  }
  table {
    --index-column-width: 222px;
    --market-column-width: 90px;
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    table-layout: fixed;
    color: var(--bf-graphite);
    font-size: 13px;
    font-variant-numeric: tabular-nums;
  }
  thead {
    position: sticky;
    top: 0;
    z-index: 3;
  }
  thead th {
    height: 34px;
    padding: 0 11px;
    border-bottom: 1px solid var(--bf-border-gray);
    background: color-mix(
      in srgb,
      var(--bf-surface-ivory) 42%,
      var(--bf-warm-white)
    );
    color: var(--bf-slate-gray);
    font-size: 11.5px;
    font-weight: 500;
    line-height: 1;
    text-align: left;
    white-space: nowrap;
  }
  .identity-heading {
    padding-left: 46px;
  }
  thead .frozen-identity {
    z-index: 4;
  }
  .frozen-identity {
    position: sticky;
    left: 0;
    box-shadow: 1px 0 0 var(--bf-border-gray);
  }
  th.numeric {
    text-align: right;
    padding-right: 28px;
    --column-heading-align: flex-end;
  }
  th.categorical {
    text-align: center;
    --column-heading-align: center;
  }
  th :global(.quote-column-popover) {
    display: flex;
    width: 100%;
  }
  tbody td,
  tbody th {
    height: 37px;
    padding: 0 11px;
    border-bottom: 1px solid
      color-mix(in srgb, var(--bf-border-gray) 58%, var(--bf-warm-white));
    font-weight: 400;
    line-height: 1;
    white-space: nowrap;
    background: var(--bf-warm-white);
  }
  .identity-cell {
    z-index: 1;
    padding-left: 16px;
    font-weight: 500;
    text-align: left;
  }
  .market-cell {
    color: var(--bf-slate-gray);
    font-size: 12px;
  }
  tr:hover > td,
  tr:hover > th {
    box-shadow: inset 0 0 0 999px
      color-mix(in srgb, var(--bf-graphite) 2%, transparent);
  }
  .indices-table-scroll:focus-visible {
    outline: 2px solid var(--bf-slate-gray);
    outline-offset: -2px;
  }
  .column-dragging {
    user-select: none;
    cursor: grabbing;
  }
  .drag-source {
    background: var(--bf-surface-ivory);
  }
  .column-ghost {
    position: fixed;
    z-index: 1100;
    display: flex;
    align-items: center;
    gap: 7px;
    max-width: 180px;
    padding: 8px 11px;
    border: 1px solid var(--bf-border-gray);
    border-radius: 4px;
    background: var(--bf-warm-white);
    color: var(--bf-graphite);
    box-shadow: 0 4px 14px
      color-mix(in srgb, var(--bf-graphite) 12%, transparent);
    font-size: 12px;
    pointer-events: none;
  }
  .column-drop-marker {
    position: fixed;
    z-index: 1099;
    width: 2px;
    background: var(--bf-accent-text);
    pointer-events: none;
  }
  :global(body:has(.column-dragging) .bf-popover:has(.column-note)) {
    visibility: hidden !important;
    pointer-events: none;
  }
  .empty-state {
    display: grid;
    min-height: 260px;
    padding: 24px;
    place-items: center;
  }
  .indices-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    text-align: center;
  }
  .indices-empty > :global(.bf-icon) {
    margin-bottom: 3px;
    color: var(--bf-slate-gray);
  }
  .indices-empty h2 {
    font-size: 15px;
    font-weight: 550;
  }
  .indices-empty p {
    max-width: 310px;
    color: var(--bf-slate-gray);
    font-size: 12px;
    line-height: 1.5;
  }
  .indices-empty > div {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  @media (max-width: 640px) {
    table {
      --index-column-width: 190px;
    }
    .identity-cell {
      padding-left: 8px;
    }
    .identity-heading {
      padding-left: 38px;
    }
  }
</style>
