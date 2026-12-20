<script lang="ts">
  import { Dropdown, Icon, Tooltip } from '@bayesforce/ui';
  import type { IndexUniverse } from './indexView';
  import {
    columnOrdersEqual,
    defaultColumnOrder,
    type QuoteSheetColumn
  } from './quoteColumnOrder';
  import { quoteTabs, quoteLabels, type QuoteTab } from './quoteView';
  let {
    tab,
    universe = $bindable<IndexUniverse>('all'),
    watchlistCount,
    onTabChange,
    columns,
    onResetColumns
  }: {
    tab: QuoteTab;
    universe?: IndexUniverse;
    watchlistCount: number;
    onTabChange: (tab: QuoteTab) => void;
    columns: readonly QuoteSheetColumn[];
    onResetColumns: () => void;
  } = $props();
  let customized = $derived(
    !columnOrdersEqual(columns, defaultColumnOrder(tab))
  );
  function tabKey(event: KeyboardEvent, index: number) {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % quoteTabs.length;
    else if (event.key === 'ArrowLeft')
      next = (index + quoteTabs.length - 1) % quoteTabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = quoteTabs.length - 1;
    else return;
    event.preventDefault();
    onTabChange(quoteTabs[next]);
    (event.currentTarget as HTMLElement).parentElement
      ?.querySelectorAll('button')
      [next]?.focus();
  }
</script>

<div class="quote-toolbar">
  <div class="quote-tabs" role="tablist" aria-label="Quote metrics">
    {#each quoteTabs as value, index}<button
        type="button"
        role="tab"
        id={`quotes-tab-${value}`}
        aria-controls="quotes-panel"
        aria-selected={tab === value}
        tabindex={tab === value ? 0 : -1}
        class:active={tab === value}
        onclick={() => onTabChange(value)}
        onkeydown={(event) => tabKey(event, index)}
      >
        {quoteLabels[value]}
      </button>{/each}
  </div>
  <div class="table-actions">
    <Tooltip
      content={`Reset ${quoteLabels[tab]} column layout`}
      placement="bottom"
    >
      <button
        type="button"
        class="reset-layout"
        aria-label="Reset column layout"
        disabled={!customized}
        onclick={onResetColumns}
      >
        <Icon name="Undo" size={14} />
      </button>
    </Tooltip>
    <Dropdown
      items={[
        { key: 'all', label: 'All indices' },
        ...(watchlistCount || universe === 'watchlist'
          ? [{ key: 'watchlist', label: `Watchlist (${watchlistCount})` }]
          : [])
      ]}
      selectedKeys={[universe]}
      selectable
      placement="bottomRight"
      classNames={{ overlay: 'indices-control-menu' }}
      onSelect={(item) => (universe = item.key as IndexUniverse)}
    >
      <button
        type="button"
        class="collection-button"
        aria-label="Index collection"
      >
        <Icon
          name={universe === 'watchlist' ? 'Bookmark' : 'ListBullet'}
          size={13}
        />{universe === 'watchlist'
          ? `Watchlist (${watchlistCount})`
          : 'All indices'}<Icon name="ChevronDown" size={11} />
      </button>
    </Dropdown>
  </div>
</div>

<style>
  .quote-toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px 16px;
    padding: 0 16px;
    border-bottom: 1px solid var(--bf-border-gray);
    flex: none;
  }
  .table-actions {
    display: flex;
    align-items: center;
    gap: 5px;
  }
  .quote-tabs {
    display: flex;
    gap: 21px;
    align-self: stretch;
  }
  .quote-tabs button {
    position: relative;
    min-height: 32px;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--bf-slate-gray);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
  }
  .quote-tabs button.active {
    color: var(--bf-graphite);
    font-weight: 600;
  }
  .quote-tabs button.active::after {
    content: '';
    position: absolute;
    bottom: -1px;
    height: 2px;
    left: 0;
    right: 0;
    background: var(--bf-graphite);
  }
  .reset-layout {
    display: grid;
    place-items: center;
    height: 27px;
    width: 28px;
    padding: 0;
    border: 0;
    border-radius: 3px;
    background: transparent;
    color: var(--bf-slate-gray);
    cursor: pointer;
  }
  .reset-layout:hover:not(:disabled) {
    background: var(--bf-surface-ivory);
    color: var(--bf-graphite);
  }
  .reset-layout:disabled {
    opacity: 0.35;
    cursor: default;
  }
  .collection-button {
    display: flex;
    align-items: center;
    gap: 6px;
    min-height: 28px;
    padding: 0 2px 0 8px;
    border: 0;
    background: transparent;
    color: var(--bf-slate-gray);
    font: inherit;
    font-size: 11.5px;
    white-space: nowrap;
    cursor: pointer;
  }
  button:focus-visible {
    outline: 2px solid var(--bf-slate-gray);
    outline-offset: -2px;
  }
  @media (max-width: 1100px) {
    .quote-toolbar {
      padding-inline: 12px;
    }
  }
  @media (max-width: 640px) {
    .quote-toolbar {
      gap: 4px;
      padding-inline: 10px;
    }
    .table-actions {
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .quote-tabs {
      gap: 6px;
    }
    .quote-tabs button {
      font-size: 11.5px;
    }
    .collection-button {
      gap: 3px;
      padding-left: 4px;
      font-size: 10.5px;
    }
    .collection-button :global(.bf-icon:first-child) {
      display: none;
    }
  }
</style>
