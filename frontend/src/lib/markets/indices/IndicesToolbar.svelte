<script lang="ts">
  import { Dropdown, Icon, Popover } from '@bayesforce/ui';
  import type { IndexDataset } from '#lib/data/markets/indices/indexTypes.ts';
  import { formatFullDate } from './indexFormatting';
  import QuoteScopePicker from './QuoteScopePicker.svelte';
  import { quoteScopeOptions } from './quoteScope';
  import type { QuoteExportFormat } from './quoteExport';

  let {
    dataset,
    count,
    scope = $bindable<string[]>([]),
    onExport
  }: {
    dataset: IndexDataset;
    scope?: string[];
    count: number;
    onExport: (format: QuoteExportFormat) => void;
  } = $props();
  const menuClass = { overlay: 'indices-control-menu' };
  let scopeOptions = $derived(quoteScopeOptions(dataset.definitions));
</script>

{#snippet dataNotes()}
  <div class="data-notes">
    <dl>
      <div>
        <dt>Source</dt>
        <dd>{dataset.source} · Fixture</dd>
      </div>
      <div>
        <dt>Snapshot</dt>
        <dd>{formatFullDate(dataset.asOf)} close</dd>
      </div>
      <div>
        <dt>Basis</dt>
        <dd>Local currency · Price return</dd>
      </div>
      <div>
        <dt>Units</dt>
        <dd>Index points; returns in %</dd>
      </div>
    </dl>
    <p>
      All figures are illustrative design data, not a live market feed. LTP is
      the latest available close. Older sessions are marked beside the index
      name.
    </p>
    <p>
      OHLC and daily technical indicators are authored fixtures. Volatility is
      derived from weekly closes. Sentiment uses constituent breadth; technical
      ratings use explicit indicator rules.
    </p>
    <p>
      52-week ranges use observed closes, not intraday extremes. Two- and
      five-year returns and Alfred ratings are unavailable. Downloads include
      the active Quotes tab, filtered rows, dates, source and calculation notes.
    </p>
  </div>
{/snippet}

<div class="control-panel" role="group" aria-label="Indices workspace controls">
  <nav class="view-navigation" aria-label="Indices workspace views">
    <button type="button" class="view-item active" aria-current="page">
      <Icon name="Table" size={14} />Tables
    </button>
    <button
      type="button"
      class="view-item"
      disabled
      title="Map view is planned"
    >
      <Icon name="Map" size={14} />Map
    </button>
    <button
      type="button"
      class="view-item"
      disabled
      title="Insights view is planned"
    >
      <Icon name="Chart" size={14} />Insights
    </button>
  </nav>
  <div class="scope-control">
    <QuoteScopePicker options={scopeOptions} bind:value={scope} />
  </div>
  <div class="snapshot-controls">
    <span class="snapshot-date">Close · {formatFullDate(dataset.asOf)}</span>
    <Popover
      title="Data & calculation notes"
      content={dataNotes}
      placement="bottom"
    >
      <button
        type="button"
        class="icon-action"
        aria-label="Data and calculation notes"
      >
        <Icon name="InfoCircle" size={16} />
      </button>
    </Popover>
    <Dropdown
      items={[
        { key: 'csv', label: 'Download CSV' },
        { key: 'json', label: 'Download JSON' },
        { key: 'xlsx', label: 'Download Excel' }
      ]}
      placement="bottomRight"
      classNames={menuClass}
      disabled={!count}
      onSelect={(item) => onExport(item.key as QuoteExportFormat)}
    >
      <button
        type="button"
        class="download-button"
        aria-label="Download active quotes"
        title="Download active table"
        disabled={!count}
      >
        <Icon name="Download" size={15} /><Icon name="ChevronDown" size={11} />
      </button>
    </Dropdown>
  </div>
</div>

<style>
  .control-panel {
    display: flex;
    align-items: center;
    gap: 14px;
    min-height: 41px;
    padding: 4px 16px;
    border-bottom: 1px solid var(--bf-border-gray);
    flex: none;
    background: var(--bf-warm-white);
  }
  .view-navigation {
    display: flex;
    align-self: stretch;
    align-items: stretch;
    gap: 2px;
    padding-right: 14px;
    border-right: 1px solid var(--bf-border-gray);
    flex: none;
  }
  .view-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    position: relative;
    min-height: 32px;
    padding: 0 9px;
    border: 0;
    background: transparent;
    color: var(--bf-slate-gray);
    font: inherit;
    font-size: 12px;
    white-space: nowrap;
  }
  .view-item.active {
    color: var(--bf-graphite);
    font-weight: 600;
  }
  .view-item.active::after {
    position: absolute;
    content: '';
    bottom: -5px;
    height: 2px;
    left: 9px;
    right: 9px;
    background: var(--bf-accent-text);
  }
  .view-item:disabled {
    cursor: default;
    color: var(--bf-slate-gray);
  }
  .scope-control {
    flex: 1 1 240px;
    max-width: 350px;
    min-width: 180px;
  }
  .snapshot-controls {
    display: flex;
    align-items: center;
    flex: none;
    margin-left: auto;
    gap: 4px;
  }
  .snapshot-date {
    color: var(--bf-slate-gray);
    font-size: 11px;
    white-space: nowrap;
    margin-right: 4px;
    font-variant-numeric: tabular-nums;
  }
  .icon-action,
  .download-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    height: 28px;
    min-width: 28px;
    padding: 0 5px;
    border: 0;
    border-radius: 4px;
    color: var(--bf-slate-gray);
    background: transparent;
    cursor: pointer;
  }
  .download-button {
    border-left: 1px solid var(--bf-border-gray);
    border-radius: 0;
    margin-left: 3px;
    padding-left: 9px;
  }
  button:hover:not(:disabled) {
    color: var(--bf-graphite);
  }
  button:disabled:not(.view-item) {
    opacity: 0.4;
    cursor: default;
  }
  button:focus-visible {
    outline: 2px solid var(--bf-slate-gray);
    outline-offset: 1px;
  }
  .data-notes {
    width: 310px;
    max-width: calc(100vw - 56px);
    font-size: 12px;
    line-height: 1.6;
    color: var(--bf-slate-gray);
  }
  dl {
    margin: 0;
    display: grid;
    gap: 6px;
  }
  dl > div {
    display: flex;
    justify-content: space-between;
    gap: 12px;
  }
  dd {
    margin: 0;
    text-align: right;
    color: var(--bf-graphite);
  }
  p {
    margin: 12px 0 0;
  }
  :global(.indices-control-menu) {
    min-width: 165px;
    padding: 4px;
    border: 1px solid var(--bf-border-gray);
    border-radius: 6px;
    background: var(--bf-warm-white);
  }
  :global(.indices-control-menu .bf-dropdown__item) {
    min-height: 29px;
    padding: 5px 8px;
    font-size: 12px;
    border-radius: 3px;
  }
  :global(.bf-popover:has(.data-notes)) {
    max-width: calc(100vw - 24px);
    background: var(--bf-warm-white);
    border: 1px solid var(--bf-border-gray);
    border-radius: 6px;
  }
  @media (max-width: 1100px) {
    .control-panel {
      gap: 10px;
      padding-inline: 12px;
    }
    .view-navigation {
      padding-right: 10px;
    }
    .view-item {
      padding-inline: 6px;
      gap: 4px;
    }
    .scope-control {
      min-width: 150px;
    }
  }
  @media (max-width: 760px) {
    .control-panel {
      flex-wrap: wrap;
      gap: 7px 10px;
      padding-block: 5px;
    }
    .view-navigation {
      order: 0;
      flex: 1;
      border-right: 0;
      padding-right: 0;
    }
    .scope-control {
      order: 2;
      max-width: none;
      flex-basis: 100%;
    }
    .snapshot-controls {
      order: 1;
    }
    .snapshot-date {
      font-size: 10px;
    }
  }
  @media (max-width: 480px) {
    .view-item {
      font-size: 11px;
      padding-inline: 4px;
    }
    .view-item :global(.bf-icon) {
      display: none;
    }
    .control-panel {
      gap: 6px;
      padding-inline: 10px;
    }
    .snapshot-date {
      max-width: 104px;
      overflow: hidden;
      text-overflow: ellipsis;
      margin-right: 0;
    }
    .icon-action {
      min-width: 24px;
      padding-inline: 3px;
    }
    .download-button {
      padding-left: 5px;
    }
  }
</style>
