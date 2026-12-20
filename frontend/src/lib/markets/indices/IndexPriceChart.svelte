<script lang="ts">
  import type { IndexObservation } from '#lib/data/markets/indices/indexTypes.ts';
  import { formatDate, formatLevel, formatReturn } from './indexFormatting';
  let { history, name, currency }: { history: readonly IndexObservation[]; name: string; currency: string } =
    $props();
  let range = $state('1Y');
  let availableWidth = $state(760);
  let chartWidth = $derived(Math.max(220, availableWidth));
  let displayed = $derived.by(() => {
    const end = new Date(history.at(-1)!.date + 'T00:00:00Z'),
      start = new Date(end);
    if (range === 'YTD') {
      start.setUTCFullYear(end.getUTCFullYear() - 1, 11, 31);
    } else if (range === '1Y') start.setUTCFullYear(end.getUTCFullYear() - 1);
    else start.setUTCMonth(end.getUTCMonth() - (range === '1M' ? 1 : range === '3M' ? 3 : 6));
    const date = start.toISOString().slice(0, 10);
    return history.filter((point) => point.date >= date);
  });
  let chart = $derived.by(() => {
    const values = displayed.map((point) => point.close),
      low = Math.min(...values),
      high = Math.max(...values),
      span = high - low || 1;
    const min = low - span * 0.12,
      max = high + span * 0.12;
    const start = Date.parse(displayed[0].date),
      end = Date.parse(displayed.at(-1)!.date);
    const x = (date: string) => 72 + ((Date.parse(date) - start) / (end - start || 1)) * (chartWidth - 94);
    const y = (value: number) => 17 + ((max - value) / (max - min)) * 206;
    return {
      points: displayed.map((point) => `${x(point.date)},${y(point.close)}`).join(' '),
      ticks: Array.from({ length: 5 }, (_, i) => ({
        value: min + ((max - min) * i) / 4,
        y: y(min + ((max - min) * i) / 4)
      })),
      dates: (chartWidth < 500
        ? [0, displayed.length - 1]
        : [
            0,
            Math.round((displayed.length - 1) / 3),
            Math.round(((displayed.length - 1) * 2) / 3),
            displayed.length - 1
          ]
      ).map((i) => ({ date: displayed[i].date, x: x(displayed[i].date) }))
    };
  });
  let change = $derived((displayed.at(-1)!.close / displayed[0].close - 1) * 100);
</script>

<section class="price-chart" aria-label={`${name} price chart`}>
  <header>
    <div>
      <h2>Price performance</h2>
      <span class:negative={change < 0} class:positive={change > 0}
        >{formatReturn(change)}<span class="chart-period"
          >{range === 'YTD' ? 'year to date' : `over ${range.toLowerCase()}`}</span
        ></span
      >
    </div>
    <div class="chart-ranges" role="group" aria-label="Chart period">
      {#each ['1M', '3M', '6M', 'YTD', '1Y'] as value}<button
          type="button"
          class:active={value === range}
          aria-pressed={value === range}
          onclick={() => (range = value)}>{value}</button
        >{/each}
    </div>
  </header>
  <div class="chart-scroll" bind:clientWidth={availableWidth}>
    <svg
      viewBox={`0 0 ${chartWidth} 258`}
      role="img"
      aria-label={`${name}, ${formatDate(displayed[0].date)} to ${formatDate(displayed.at(-1)!.date)}, ${formatReturn(change)} price return. Native index points in ${currency}.`}
    >
      {#each chart.ticks as tick}<line
          x1="72"
          y1={tick.y}
          x2={chartWidth - 22}
          y2={tick.y}
          class="grid-line"
        /><text x="60" y={tick.y + 4} text-anchor="end" class="axis-label">{formatLevel(tick.value)}</text
        >{/each}
      <polyline
        points={chart.points}
        fill="none"
        class="price-line"
        stroke-width="1.8"
        stroke-linejoin="round"
        stroke-linecap="round"
      />
      {#each chart.dates as tick, index}<text
          x={tick.x}
          y="249"
          text-anchor={index === 0 ? 'start' : index === chart.dates.length - 1 ? 'end' : 'middle'}
          class="axis-label">{formatDate(tick.date)}</text
        >{/each}
    </svg>
  </div>
  <footer>
    <span>{displayed[0].date} to {displayed.at(-1)!.date}</span><span
      >Closing observations · {currency} · Price return</span
    >
  </footer>
</section>

<style>
  .price-chart {
    min-width: 0;
    padding: 18px 0 12px;
  }
  header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 14px;
  }
  h2 {
    margin-bottom: 5px;
    font-size: 13px;
    font-weight: 550;
  }
  header > div > span {
    font-size: 14px;
    font-weight: 550;
    font-variant-numeric: tabular-nums;
  }
  .chart-period {
    margin-left: 7px;
    color: var(--bf-slate-gray);
    font-size: 11px;
    font-weight: 400;
  }
  .positive {
    color: var(--investor-market-positive);
  }
  .negative {
    color: var(--investor-market-negative);
  }
  .chart-ranges {
    display: inline-flex;
    gap: 3px;
  }
  button {
    min-width: 29px;
    height: 25px;
    padding-inline: 6px;
    border: 1px solid transparent;
    border-radius: 3px;
    background: transparent;
    color: var(--bf-slate-gray);
    font-size: 10px;
    cursor: pointer;
  }
  button:hover {
    color: var(--bf-graphite);
    background: var(--bf-surface-ivory);
  }
  button.active {
    border-color: var(--bf-border-gray);
    background: var(--bf-surface-ivory);
    color: var(--bf-graphite);
    font-weight: 600;
  }
  button:focus-visible {
    outline: 2px solid var(--bf-slate-gray);
    outline-offset: 1px;
  }
  .chart-scroll {
    overflow-x: auto;
    scrollbar-width: thin;
  }
  svg {
    display: block;
    width: 100%;
    min-width: 220px;
    height: auto;
  }
  .grid-line {
    stroke: var(--bf-border-gray);
    stroke-width: 0.7;
  }
  .axis-label {
    fill: var(--bf-slate-gray);
    font-family: var(--bf-font-body);
    font-size: 11px;
    font-variant-numeric: tabular-nums;
  }
  .price-line {
    stroke: var(--bf-graphite);
  }
  footer {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    padding-top: 10px;
    color: var(--bf-slate-gray);
    font-size: 10px;
  }
  @media (max-width: 640px) {
    header {
      flex-wrap: wrap;
    }
    .chart-ranges {
      margin-left: auto;
    }
    footer {
      flex-wrap: wrap;
    }
  }
</style>
