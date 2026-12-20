<script lang="ts">
  import { Icon, Tooltip } from '@bayesforce/ui';
  import { indexHref } from './indexView';
  import { formatFullDate } from './indexFormatting';
  import type { QuoteRow } from './quoteView';
  import type { IndexDefinition } from '#lib/data/markets/indices/indexTypes.ts';
  let {
    row,
    saved,
    latestDate,
    onWatchlist,
    onOpen
  }: {
    row: QuoteRow;
    saved: boolean;
    latestDate: string;
    onWatchlist: (id: string) => void;
    onOpen: (index: IndexDefinition, event: MouseEvent) => void;
  } = $props();
</script>

<div class="index-identity">
  <Tooltip
    content={saved ? 'Remove from watchlist' : 'Add to watchlist'}
    placement="right"
  >
    <button
      type="button"
      class="watch-button"
      class:saved
      aria-label={`${saved ? 'Remove' : 'Add'} ${row.definition.name} ${saved ? 'from' : 'to'} watchlist`}
      aria-pressed={saved}
      onclick={() => onWatchlist(row.definition.id)}
    >
      <Icon name="Bookmark" size={14} strokeWidth={1.55} />
    </button>
  </Tooltip>
  <Tooltip
    content={`${row.definition.name} · ${row.definition.provider} · ${row.definition.currency} · Close ${formatFullDate(row.snapshot.priceDate)}`}
    placement="right"
    class="index-name-tooltip"
  >
    <a
      href={indexHref(row.definition.id)}
      onclick={(event) => onOpen(row.definition, event)}
    >
      {row.definition.name}
    </a>
  </Tooltip>
  {#if row.snapshot.priceDate < latestDate}<Tooltip
      content={`Previous available session: ${formatFullDate(row.snapshot.priceDate)}`}
    >
      <span
        class="stale"
        role="img"
        aria-label={`Older close: ${formatFullDate(row.snapshot.priceDate)}`}
      >
        <Icon name="Clock" size={13} />
      </span>
    </Tooltip>{/if}
</div>

<style>
  .stale {
    display: inline-flex;
    color: var(--bf-slate-gray);
  }
  .index-identity {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }
  .watch-button {
    display: grid;
    place-items: center;
    width: 24px;
    height: 26px;
    padding: 0;
    border: 0;
    border-radius: 3px;
    background: transparent;
    color: color-mix(in srgb, var(--bf-slate-gray) 78%, var(--bf-warm-white));
    cursor: pointer;
  }
  .watch-button:hover {
    color: var(--bf-graphite);
    background: var(--bf-surface-ivory);
  }
  .watch-button.saved {
    color: var(--bf-graphite);
  }
  .saved :global(path) {
    fill: currentColor;
  }
  .index-identity :global(.index-name-tooltip) {
    display: block;
    flex: 1;
    min-width: 0;
  }
  .index-identity a {
    display: block;
    overflow: hidden;
    padding-block: 9px;
    color: var(--bf-graphite);
    font-size: 13px;
    font-weight: 500;
    text-decoration: none;
    text-overflow: ellipsis;
  }
  .index-identity a:hover {
    color: var(--bf-accent-text);
  }
  a:focus-visible,
  .watch-button:focus-visible {
    outline: 2px solid var(--bf-slate-gray);
    outline-offset: -1px;
  }
  @media (max-width: 640px) {
    .index-identity a {
      font-size: 13px;
    }
  }
</style>
