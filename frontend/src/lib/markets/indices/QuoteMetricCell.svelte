<script lang="ts">
  import { Popover, Tooltip } from '@bayesforce/ui';
  import { formatFullDate } from './indexFormatting';
  import {
    labels,
    notes,
    quoteValue,
    formatQuoteValue,
    missingQuoteReason,
    ratingColumns,
    ratingDetail,
    signedColumns,
    type QuoteRow,
    type QuoteColumn
  } from './quoteView';
  let {
    row,
    column,
    heatStyle,
    performance = false
  }: {
    row: QuoteRow;
    column: QuoteColumn;
    heatStyle?: string;
    performance?: boolean;
  } = $props();
  let value = $derived(quoteValue(row, column));
  function tone(value: string | number | null) {
    return ['Buy', 'Strong Buy', 'Bullish', 'Very bullish'].includes(
      String(value)
    )
      ? 'positive'
      : ['Sell', 'Strong Sell', 'Bearish', 'Very bearish'].includes(
            String(value)
          )
        ? 'negative'
        : 'neutral';
  }
</script>

{#snippet rationale(row: QuoteRow, column: QuoteColumn)}
  <div class="rating-rationale">
    <strong>{row.definition.name} · {formatQuoteValue(row, column)}</strong>
    <p>{ratingDetail(row, column).reason}</p>
    <footer>
      Derived rule · Illustrative indicators<br />As of {formatFullDate(
        row.snapshot.priceDate
      )}
    </footer>
  </div>
{/snippet}
<td
  class:performance
  class:categorical={ratingColumns.includes(column) || column === 'sentiment'}
  class:numeric={!ratingColumns.includes(column) && column !== 'sentiment'}
  class:session-return={column === 'day' || column === 'level'}
  style={heatStyle}
  class:positive={signedColumns.includes(column) &&
    typeof value === 'number' &&
    value > 0}
  class:negative={signedColumns.includes(column) &&
    typeof value === 'number' &&
    value < 0}
>
  {#if ratingColumns.includes(column) && column !== 'alfred' && value !== null}
    {#snippet cellRationale()}{@render rationale(row, column)}{/snippet}<Popover
      title={labels[column]}
      content={cellRationale}
      trigger="hover"
      placement="bottom"
    >
      <button
        type="button"
        class={`rating ${tone(value)}`}
        aria-label={`${labels[column]}: ${value}. Show rationale`}
      >
        {value}
      </button>
    </Popover>
  {:else if value === null}<Tooltip
      content={missingQuoteReason(column)}
      placement="left"
    >
      <button
        type="button"
        class="missing"
        aria-label={`${labels[column]} unavailable: ${missingQuoteReason(column)}`}
      >
        {formatQuoteValue(row, column)}
      </button>
    </Tooltip>
  {:else if column === 'sentiment'}<Tooltip
      content={notes.sentiment ?? ''}
      placement="left"
    >
      <button type="button" class={`sentiment ${tone(value)}`}>
        {value}
      </button>
    </Tooltip>
  {:else}{formatQuoteValue(row, column)}{/if}
</td>

<style>
  .rating,
  .sentiment {
    border: 0;
    border-radius: 3px;
    padding: 5px 7px;
    background: transparent;
    font: inherit;
    font-size: 11.5px;
    cursor: help;
  }
  .rating {
    min-width: 80px;
    text-align: center;
    background: var(--bf-surface-ivory);
  }
  .rating.positive {
    background: color-mix(
      in srgb,
      var(--investor-market-positive) 7%,
      var(--bf-warm-white)
    );
  }
  .rating.negative {
    background: color-mix(
      in srgb,
      var(--investor-market-negative) 6%,
      var(--bf-warm-white)
    );
  }
  .rating-rationale {
    width: 310px;
    max-width: calc(100vw - 64px);
    font-size: 12px;
    line-height: 1.6;
    color: var(--bf-graphite);
  }
  .rating-rationale p {
    margin: 8px 0;
  }
  .rating-rationale footer {
    padding-top: 8px;
    border-top: 1px solid var(--bf-border-gray);
    font-size: 11px;
    color: var(--bf-slate-gray);
  }
  .rating:focus-visible,
  .sentiment:focus-visible,
  .missing:focus-visible {
    outline: 2px solid var(--bf-slate-gray);
    outline-offset: 2px;
  }
  :global(.bf-popover:has(.rating-rationale)) {
    background: var(--bf-warm-white);
    max-width: calc(100vw - 24px);
    border: 1px solid var(--bf-border-gray);
    border-radius: 6px;
  }
  .sentiment {
    text-align: center;
  }
  .positive {
    color: var(--investor-market-positive);
  }
  .negative {
    color: var(--investor-market-negative);
  }
  .neutral {
    color: var(--bf-slate-gray);
  }
  .missing {
    border: 0;
    padding: 5px 0;
    background: transparent;
    cursor: help;
    font: inherit;
    color: var(--bf-slate-gray);
    font-size: 11.5px;
  }
  td {
    height: 37px;
    padding: 0 11px;
    border-bottom: 1px solid
      color-mix(in srgb, var(--bf-border-gray) 58%, var(--bf-warm-white));
    font-weight: 400;
    line-height: 1;
    white-space: nowrap;
    background: var(--cell-heat, var(--bf-warm-white));
  }
  .numeric {
    text-align: right;
    padding-right: 28px;
  }
  .categorical {
    text-align: center;
  }
  .performance.numeric {
    font-weight: 500;
  }
  .session-return {
    font-weight: 600;
  }
  :global(tr:hover) td {
    box-shadow: inset 0 0 0 999px
      color-mix(in srgb, var(--bf-graphite) 2%, transparent);
  }
</style>
