<script lang="ts">
  import { goto } from '$app/navigation';
  import { Alert, Button, Icon, Tooltip } from '@bayesforce/ui';
  import type { IndexDataset, IndexDefinition, IndexSnapshot } from '#lib/data/markets/indices/indexTypes.ts';
  import { useWorkspaceTabs } from '#lib/workspace/tabs/workspaceTabs.svelte.ts';
  import { useIndicesResearch } from './indicesResearch.svelte.ts';
  import { exposureLabels, sizeLabels, weightingLabels } from './indexView';
  import { formatFullDate, formatLevel, formatReturn } from './indexFormatting';
  import IndexPriceChart from './IndexPriceChart.svelte';
  let {
    definition: index,
    snapshot,
    source
  }: { definition: IndexDefinition; snapshot: IndexSnapshot; source: IndexDataset['source'] } = $props();
  const research = useIndicesResearch();
  const workspace = useWorkspaceTabs();
  let error = $state('');
  let saved = $derived(research.watchlist.includes(index.id));
  let advancingPercent = $derived(
    snapshot.breadth ? (snapshot.breadth.advancing / index.constituents) * 100 : null
  );
  const ratio = (value: number | null) => (value === null ? 'N/A' : value.toFixed(1) + '×');
  async function openBrowser(event: MouseEvent) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    workspace.keepOpen(`/markets/indices/${index.id}`);
    try {
      await goto('/markets/indices', { reset: false });
      workspace.openRoute('/markets/indices', true);
    } catch {
      error = 'Could not open the indices browser. Please try again.';
    }
  }
</script>

<article class="index-detail" aria-labelledby={`index-heading-${index.id}`}>
  <div class="detail-topline">
    <a class="back-link" href="/markets/indices" onclick={openBrowser}
      ><Icon name="ArrowLeft" size={14} />Indices</a
    ><Button
      variant="text"
      size="xs"
      leftIcon="Bookmark"
      aria-pressed={saved}
      onclick={() => research.toggleWatchlist(index.id)}>{saved ? 'In watchlist' : 'Add to watchlist'}</Button
    >
  </div>
  {#if error}<Alert severity="error">{error}</Alert>{/if}
  <header class="detail-heading">
    <div>
      <h1 id={`index-heading-${index.id}`} tabindex="-1">{index.name}</h1>
      <p>{index.marketLabel}<span>/</span>{index.provider}<span>/</span>{sizeLabels[index.size]}</p>
    </div>
    <div class="detail-date">
      <span>Close · {formatFullDate(snapshot.asOf)}</span><span>{index.currency} · Price return</span>
    </div>
  </header>
  <div class="headline-level">
    <strong>{formatLevel(snapshot.level)}</strong><span
      class="daily-change"
      class:positive={snapshot.returns.day > 0}
      class:negative={snapshot.returns.day < 0}
      >{formatReturn(snapshot.returns.day)}<span
        >{formatLevel(Math.abs(snapshot.level - snapshot.previousClose))} pts</span
      ></span
    ><span class="level-unit">Index points</span>
  </div>
  <dl class="detail-summary">
    {#each [{ label: '1 month', value: formatReturn(snapshot.returns.month), change: snapshot.returns.month }, { label: 'Year to date', value: formatReturn(snapshot.returns.ytd), change: snapshot.returns.ytd }, { label: '1 year', value: formatReturn(snapshot.returns.year), change: snapshot.returns.year }, { label: 'Advancing', value: advancingPercent === null ? 'N/A' : advancingPercent.toFixed(1) + '%', change: null }, { label: 'P/E (TTM)', value: ratio(snapshot.valuation.pe), change: null }] as metric}<div
      >
        <dt>{metric.label}</dt>
        <dd
          class:positive={metric.change !== null && metric.change > 0}
          class:negative={metric.change !== null && metric.change < 0}
        >
          {metric.value}
        </dd>
      </div>{/each}
  </dl>
  <div class="detail-body">
    <div class="detail-main">
      <IndexPriceChart history={snapshot.history} name={index.name} currency={index.currency} />
      <div class="analysis-sections">
        <section class="participation">
          <h2>Market participation</h2>
          {#if snapshot.breadth}<p>
              <strong>{snapshot.breadth.advancing}</strong> of {index.constituents} constituents advanced in the
              latest session.
            </p>
            <div
              class="breadth-bar"
              role="img"
              aria-label={`${snapshot.breadth.advancing} advancing, ${snapshot.breadth.declining} declining, ${snapshot.breadth.unchanged} unchanged`}
            >
              <span class="up" style:width={`${(snapshot.breadth.advancing / index.constituents) * 100}%`}
              ></span><span
                class="down"
                style:width={`${(snapshot.breadth.declining / index.constituents) * 100}%`}
              ></span><span
                class="flat"
                style:width={`${(snapshot.breadth.unchanged / index.constituents) * 100}%`}
              ></span>
            </div>
            <div class="breadth-legend">
              <span class="positive">{snapshot.breadth.advancing} advancing</span><span class="negative"
                >{snapshot.breadth.declining} declining</span
              ><span>{snapshot.breadth.unchanged} unchanged</span>
            </div>
            <dl class="analysis-values">
              <div>
                <dt>Above 50-day average</dt>
                <dd>{((snapshot.breadth.above50Day / index.constituents) * 100).toFixed(1)}%</dd>
              </div>
              <div>
                <dt>Above 200-day average</dt>
                <dd>{((snapshot.breadth.above200Day / index.constituents) * 100).toFixed(1)}%</dd>
              </div>
            </dl>{:else}<p>Constituent breadth is unavailable for this index.</p>{/if}
        </section>
        <section>
          <div class="section-heading">
            <h2>Risk measures</h2>
            <Tooltip
              content="Calculated from the displayed closing observations. Volatility is annualized using weekly log returns; highs and drawdowns use observed closes."
              ><span><Icon name="InfoCircle" size={14} /></span></Tooltip
            >
          </div>
          <dl class="analysis-values">
            <div>
              <dt>1Y annualized volatility</dt>
              <dd>{snapshot.risk.volatility.toFixed(1)}%</dd>
            </div>
            <div>
              <dt>1Y maximum drawdown</dt>
              <dd class="negative">{formatReturn(snapshot.risk.drawdown)}</dd>
            </div>
            <div>
              <dt>Below observed 1Y high</dt>
              <dd>{formatReturn(snapshot.risk.belowHigh)}</dd>
            </div>
            <div>
              <dt>Observed close range</dt>
              <dd>{formatLevel(snapshot.risk.low)} – {formatLevel(snapshot.risk.high)}</dd>
            </div>
          </dl>
          <p class="method-note">Derived from closing observations.</p>
        </section>
      </div>
    </div>
    <aside class="index-profile" aria-label="Index profile">
      <section>
        <h2>About this index</h2>
        <p>{index.description}</p>
        <dl>
          <div>
            <dt>Exposure</dt>
            <dd>{exposureLabels[index.exposure]}</dd>
          </div>
          <div>
            <dt>Weighting</dt>
            <dd>{weightingLabels[index.weighting]}</dd>
          </div>
          <div>
            <dt>Constituents</dt>
            <dd>{index.constituents.toLocaleString('en-US')}</dd>
          </div>
          <div>
            <dt>Top 10 weight</dt>
            <dd>{snapshot.topTenWeight.toFixed(1)}%</dd>
          </div>
          <div>
            <dt>Largest sector</dt>
            <dd>{snapshot.leadingSector}</dd>
          </div>
          <div>
            <dt>Sector weight</dt>
            <dd>{snapshot.sectorWeight.toFixed(1)}%</dd>
          </div>
        </dl>
        <a class="provider-link" href={index.methodologyUrl} target="_blank" rel="noopener noreferrer"
          >Provider index resources</a
        >
      </section>
      <section>
        <div class="section-heading">
          <h2>Valuation</h2>
          <span>{formatFullDate(snapshot.valuation.asOf)}</span>
        </div>
        <dl>
          <div>
            <dt>Trailing P/E</dt>
            <dd>{ratio(snapshot.valuation.pe)}</dd>
          </div>
          <div>
            <dt>Price / book</dt>
            <dd>{ratio(snapshot.valuation.pb)}</dd>
          </div>
          <div>
            <dt>Dividend yield</dt>
            <dd>
              {snapshot.valuation.dividendYield === null
                ? 'N/A'
                : snapshot.valuation.dividendYield.toFixed(2) + '%'}
            </dd>
          </div>
        </dl>
        <p class="method-note">Valuation dates differ from price dates. Unavailable measures are not zero.</p>
      </section>
      <section class="source-section">
        <h2>Data basis</h2>
        <p>Local-currency price returns. Dividends and currency conversion are not included.</p>
        <p class="method-note">Source: {source}</p>
      </section>
    </aside>
  </div>
</article>

<style>
  .index-detail {
    container: index-detail / inline-size;
    height: 100%;
    min-height: 0;
    overflow: auto;
    padding: 12px 22px 24px;
    color: var(--bf-graphite);
    scrollbar-width: thin;
  }
  .detail-topline,
  .detail-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .detail-topline {
    margin-bottom: 15px;
  }
  .back-link {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    min-height: 28px;
    color: var(--bf-slate-gray);
    font-size: 12px;
    text-decoration: none;
  }
  .back-link:hover {
    color: var(--bf-graphite);
  }
  h1 {
    font-size: 23px;
    line-height: 1.25;
    font-weight: 550;
    letter-spacing: -0.4px;
  }
  h1:focus {
    outline: none;
  }
  .detail-heading p {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
    margin-top: 7px;
    color: var(--bf-slate-gray);
    font-size: 11px;
  }
  .detail-heading p span {
    color: var(--bf-border-gray);
  }
  .detail-date {
    display: grid;
    gap: 4px;
    flex: none;
    color: var(--bf-slate-gray);
    font-size: 10px;
    text-align: right;
  }
  .headline-level {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 12px;
    margin: 18px 0 20px;
    font-variant-numeric: tabular-nums;
  }
  .headline-level > strong {
    font-size: 29px;
    font-weight: 550;
    line-height: 1.1;
    letter-spacing: -0.6px;
  }
  .daily-change {
    font-size: 13px;
    font-weight: 550;
  }
  .daily-change span {
    margin-left: 7px;
    color: var(--bf-slate-gray);
    font-size: 11px;
    font-weight: 400;
  }
  .level-unit {
    color: var(--bf-slate-gray);
    font-size: 10px;
  }
  .positive {
    color: var(--investor-market-positive);
  }
  .negative {
    color: var(--investor-market-negative);
  }
  .detail-summary {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 16px;
    margin: 0;
    padding: 14px 0;
    border-block: 1px solid var(--bf-border-gray);
  }
  .detail-summary dt {
    margin-bottom: 6px;
    color: var(--bf-slate-gray);
    font-size: 10px;
  }
  .detail-summary dd {
    margin: 0;
    font-size: 15px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }
  .detail-body {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 245px;
    gap: 24px;
  }
  .detail-main {
    min-width: 0;
  }
  .index-profile {
    padding-left: 20px;
    border-left: 1px solid var(--bf-border-gray);
  }
  .index-profile section {
    padding-block: 18px;
    border-bottom: 1px solid var(--bf-border-gray);
  }
  .index-profile section:last-child {
    border-bottom: 0;
  }
  h2 {
    margin-bottom: 10px;
    font-size: 12px;
    font-weight: 550;
  }
  .index-profile p,
  .participation p {
    color: var(--bf-slate-gray);
    font-size: 11px;
    line-height: 1.6;
  }
  .index-profile dl {
    display: grid;
    gap: 10px;
    margin: 16px 0 0;
  }
  .index-profile dl > div,
  .analysis-values > div {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 12px;
  }
  .index-profile dt,
  .analysis-values dt {
    color: var(--bf-slate-gray);
    font-size: 10.5px;
  }
  .index-profile dd,
  .analysis-values dd {
    max-width: 145px;
    margin: 0;
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    text-align: right;
  }
  .provider-link {
    display: inline-flex;
    align-items: center;
    min-height: 28px;
    margin-top: 12px;
    color: var(--bf-accent-text);
    font-size: 10px;
    text-decoration: none;
  }
  .provider-link:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  .section-heading {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
  }
  .section-heading > span {
    color: var(--bf-slate-gray);
    font-size: 9px;
  }
  .section-heading :global(.bf-icon) {
    color: var(--bf-slate-gray);
  }
  .method-note {
    margin-top: 12px;
    color: var(--bf-slate-gray);
    font-size: 10px;
    line-height: 1.6;
  }
  .analysis-sections {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 26px;
    margin-top: 12px;
    padding-top: 19px;
    border-top: 1px solid var(--bf-border-gray);
  }
  .analysis-values {
    display: grid;
    gap: 12px;
    margin: 14px 0 0;
  }
  .participation p strong {
    color: var(--bf-graphite);
    font-weight: 550;
  }
  .breadth-bar {
    display: flex;
    height: 6px;
    overflow: hidden;
    margin-top: 14px;
    border-radius: 2px;
  }
  .up {
    background: var(--investor-market-positive);
  }
  .down {
    background: var(--investor-market-negative);
  }
  .flat {
    background: var(--bf-border-gray);
  }
  .breadth-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 10px;
    margin-top: 8px;
    color: var(--bf-slate-gray);
    font-size: 9px;
  }
  a:focus-visible {
    outline: 2px solid var(--bf-slate-gray);
    outline-offset: 2px;
  }
  @container index-detail (max-width: 900px) {
    .detail-body {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
    }
    .index-profile {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 18px;
      margin-top: 18px;
      padding-left: 0;
      border-left: 0;
      border-top: 1px solid var(--bf-border-gray);
    }
    .source-section {
      grid-column: 1 / -1;
    }
    .index-profile section {
      border-bottom: 0;
    }
  }
  @media (max-width: 640px) {
    .index-detail {
      padding: 8px 12px 20px;
    }
  }
  @container index-detail (max-width: 560px) {
    .detail-heading {
      align-items: flex-start;
      flex-wrap: wrap;
    }
    h1 {
      font-size: 20px;
    }
    .detail-date {
      text-align: left;
    }
    .headline-level > strong {
      font-size: 26px;
    }
    .detail-summary {
      grid-template-columns: repeat(3, 1fr);
      gap: 14px;
    }
    .analysis-sections,
    .index-profile {
      grid-template-columns: 1fr;
    }
    .detail-topline {
      gap: 8px;
    }
    .source-section {
      grid-column: auto;
    }
  }
</style>
