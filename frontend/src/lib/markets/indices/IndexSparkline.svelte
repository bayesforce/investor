<script lang="ts">
  import type { IndexObservation } from '#lib/data/markets/indices/indexTypes.ts';
  let { history, name, change }: { history: readonly IndexObservation[]; name: string; change: number } =
    $props();
  let points = $derived.by(() => {
    const values = history.map((point) => point.close),
      low = Math.min(...values),
      high = Math.max(...values);
    const start = Date.parse(history[0].date),
      end = Date.parse(history.at(-1)!.date);
    return history
      .map(
        (point) =>
          `${3 + ((Date.parse(point.date) - start) / (end - start || 1)) * 82},${23 - ((point.close - low) / (high - low || 1)) * 20}`
      )
      .join(' ');
  });
</script>

<svg
  class="sparkline"
  class:negative={change < 0}
  viewBox="0 0 88 26"
  role="img"
  aria-label={`${name}, one-year price trend. ${Math.abs(change).toFixed(2)} percent ${change < 0 ? 'lower' : 'higher'} over the year.`}
  ><polyline
    {points}
    fill="none"
    stroke="currentColor"
    stroke-width="1.35"
    stroke-linejoin="round"
    stroke-linecap="round"
  /></svg
>

<style>
  .sparkline {
    display: block;
    width: 88px;
    height: 26px;
    color: var(--investor-market-positive);
  }
  .negative {
    color: var(--investor-market-negative);
  }
</style>
