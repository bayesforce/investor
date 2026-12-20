<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { Dropdown, Icon } from '@bayesforce/ui';
  import { Chart02Icon, GoldIngotsIcon, OilBarrelIcon, MoneyExchange01Icon, SlidersHorizontalIcon } from '@hugeicons/core-free-icons';
  import type { TickerCategory, TickerQuote, TickerQuotes } from '#lib/data/markets/tickerTypes.ts';
  import { tickerCategories } from './tickerCategories';
  import { formatTickerPrice } from './formatTickerQuote';

  let { quotes }: { quotes: TickerQuotes } = $props();

  let selected = $state<TickerCategory>('equities');
  let paused = $state(false);
  let hovering = $state(false);
  let ready = $state(false);
  let viewportWidth = $state(0);
  let baseWidth = $state(0);
  let groupWidth = $state(0);
  let trigger: HTMLButtonElement;
  const categoryGlyphs = { equities: Chart02Icon, metals: GoldIngotsIcon, commodities: OilBarrelIcon, forex: MoneyExchange01Icon, custom: SlidersHorizontalIcon };
  let category = $derived(tickerCategories.find((item) => item.key === selected) ?? tickerCategories[0]);
  let stopped = $derived(!ready || paused || hovering);
  // Repeat the natural-width quotes instead of stretching gaps on wider viewports.
  let repetitions = $derived(baseWidth > 0 ? Math.max(1, Math.ceil(viewportWidth / baseWidth)) : 1);

  onMount(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    paused = preference.matches;
    ready = true;
    const change = () => { if (preference.matches) paused = true; };
    preference.addEventListener('change', change);
    return () => preference.removeEventListener('change', change);
  });

  async function selectCategory(key: string | number) {
    const next = tickerCategories.find((item) => item.key === key);
    if (!next) return;
    selected = next.key;
    await tick();
    trigger?.focus({ preventScroll: true });
  }

  function formatChange(value: number) {
    return `${value > 0 ? '+' : ''}${value.toFixed(2)}%`;
  }
</script>

{#snippet equitiesIcon()}<Icon icon={categoryGlyphs.equities} size={16} strokeWidth={1.75} />{/snippet}
{#snippet metalsIcon()}<Icon icon={categoryGlyphs.metals} size={16} strokeWidth={1.75} />{/snippet}
{#snippet commoditiesIcon()}<Icon icon={categoryGlyphs.commodities} size={16} strokeWidth={1.75} />{/snippet}
{#snippet forexIcon()}<Icon icon={categoryGlyphs.forex} size={16} strokeWidth={1.75} />{/snippet}
{#snippet customIcon()}<Icon icon={categoryGlyphs.custom} size={16} strokeWidth={1.75} />{/snippet}

{#snippet quoteItem(quote: TickerQuote, hidden = false)}
  <li class="quote" aria-hidden={hidden ? 'true' : undefined} aria-label={`${quote.name}, ${formatTickerPrice(quote)}, ${quote.changePercent > 0 ? 'up' : quote.changePercent < 0 ? 'down' : 'unchanged'} ${Math.abs(quote.changePercent).toFixed(2)} percent today`}>
    <span class="symbol">{quote.symbol}</span>
    <span class="price">{formatTickerPrice(quote)}</span>
    <span class="change" class:positive={quote.changePercent > 0} class:negative={quote.changePercent < 0}>
      {#if quote.changePercent !== 0}<Icon name={quote.changePercent > 0 ? 'ArrowUp' : 'ArrowDown'} size={12} strokeWidth={2} />{/if}
      <span>{formatChange(quote.changePercent)}</span>
    </span>
  </li>
{/snippet}

<section class="ticker-tape" aria-label="Market tickers">
  <div class="category-control">
    <Dropdown
      items={tickerCategories.map(({ key, label }) => ({ key, label, icon: ({ equities: equitiesIcon, metals: metalsIcon, commodities: commoditiesIcon, forex: forexIcon, custom: customIcon })[key] }))}
      selectable
      selectedKeys={[selected]}
      onSelect={(item) => selectCategory(item.key)}
      classNames={{ overlay: 'ticker-category-menu', item: 'ticker-category-option' }}
      menuStyle="min-width: 196px; width: 196px; background: var(--bf-warm-white); border-color: var(--bf-border-gray)"
    >
      <button bind:this={trigger} class="category-trigger" type="button" aria-label={`Ticker category: ${category.label}`}>
        <span class="category-icon"><Icon icon={categoryGlyphs[selected]} size={16} strokeWidth={1.75} /></span>
        <span class="category-name">{category.shortLabel}</span>
        <Icon name="ChevronDown" size={12} strokeWidth={1.75} />
      </button>
    </Dropdown>
  </div>

  <!-- svelte-ignore a11y_no_noninteractive_tabindex (This scrollable region needs keyboard focus for horizontal navigation.) -->
  <div class="ticker-window" bind:clientWidth={viewportWidth} tabindex="0" role="region" aria-label={`${category.label} quotes`} onpointerenter={() => (hovering = true)} onpointerleave={() => (hovering = false)}>
    <ul class="quote-measure" aria-hidden="true" bind:clientWidth={baseWidth}>
      {#each quotes[selected] as quote}{@render quoteItem(quote)}{/each}
    </ul>
    {#key selected}
      <div class="ticker-track" class:stopped style:--ticker-duration={`${Math.max(groupWidth / 34, 30)}s`}>
        {#each [false, true] as duplicate}
          <ul class="quote-group" aria-hidden={duplicate ? 'true' : undefined} bind:clientWidth={groupWidth}>
            {#each Array.from({ length: repetitions }, (_, index) => index) as repetition}
              {#each quotes[selected] as quote}{@render quoteItem(quote, repetition > 0)}{/each}
            {/each}
          </ul>
        {/each}
      </div>
    {/key}
  </div>

  <div class="playback-control">
    <button class="playback-button" type="button" aria-label={paused ? 'Resume ticker' : 'Pause ticker'} aria-pressed={paused} title={paused ? 'Resume ticker' : 'Pause ticker'} onclick={() => (paused = !paused)}><Icon name={paused ? 'Play' : 'Pause'} size={14} strokeWidth={1.6} /></button>
  </div>
</section>

<style>
  .ticker-tape { display: flex; align-items: center; min-width: 0; height: 37px; border-bottom: 1px solid var(--bf-border-gray); background: var(--bf-warm-white); }
  .category-control { flex: none; align-self: stretch; display: flex; align-items: center; border-right: 1px solid var(--bf-border-gray); }
  .category-trigger { display: inline-flex; align-items: center; gap: 7px; width: 144px; height: 36px; padding: 0 12px; border: 0; background: transparent; color: var(--bf-graphite); font: 600 12px/1 var(--bf-font-body); cursor: pointer; }
  .category-icon { display: inline-flex; color: var(--bf-graphite); }
  .category-name { flex: 1; text-align: left; }
  .category-trigger:hover, .playback-button:hover { background: var(--bf-surface-ivory); }
  .category-trigger:focus-visible, .playback-button:focus-visible { outline: 2px solid var(--bf-slate-gray); outline-offset: -3px; }
  :global(.ticker-category-menu) { padding: 4px; border-radius: 8px; }
  :global(.ticker-category-menu .ticker-category-option) { min-height: 31px; padding: 5px 8px; gap: 8px; border-radius: 5px; font-size: 12px; line-height: 1.4; }
  .ticker-window { position: relative; flex: 1; min-width: 0; height: 36px; overflow-x: auto; overflow-y: hidden; scrollbar-width: none; mask-image: linear-gradient(to right, transparent, #000 8px, #000 calc(100% - 8px), transparent); }
  .ticker-window::-webkit-scrollbar { display: none; }
  .ticker-window:focus-visible { outline: 1px solid var(--bf-slate-gray); outline-offset: -3px; }
  .ticker-track { display: flex; width: max-content; height: 36px; animation: ticker-scroll var(--ticker-duration, 60s) linear infinite; }
  .ticker-track.stopped { animation-play-state: paused; }
  .quote-group, .quote-measure { display: flex; align-items: center; flex: none; width: max-content; height: 36px; padding: 0; margin: 0; list-style: none; }
  .quote-measure { position: absolute; inset: 0 auto auto 0; visibility: hidden; pointer-events: none; }
  .quote { display: inline-flex; align-items: center; flex: none; gap: 8px; height: 18px; padding-inline: 12px; border-right: 1px solid var(--bf-border-gray); font-size: var(--workspace-navigation-font-size, 13px); line-height: 1; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .symbol { color: var(--bf-graphite); font-weight: 600; }
  .price { color: var(--bf-graphite); font-weight: 450; }
  .change { display: inline-flex; align-items: center; gap: 3px; color: var(--bf-slate-gray); font-weight: 600; }
  .change.positive { color: var(--investor-market-positive); }
  .change.negative { color: var(--investor-market-negative); }
  .playback-control { display: grid; place-items: center; flex: none; width: 36px; height: 36px; border-left: 1px solid var(--bf-border-gray); }
  .playback-button { display: grid; place-items: center; width: 28px; height: 28px; padding: 0; border: 0; border-radius: 4px; background: transparent; color: var(--bf-slate-gray); cursor: pointer; }
  @keyframes ticker-scroll { to { transform: translateX(-50%); } }
  @media (prefers-reduced-motion: reduce) {
    /* Start paused; explicit playback remains available without changing the user's preference. */
    .ticker-track { animation: ticker-scroll var(--ticker-duration, 60s) linear infinite !important; }
    .ticker-track.stopped { animation-play-state: paused !important; }
  }
  @media (max-width: 600px) { .category-trigger { width: 136px; padding-inline: 10px; gap: 6px; } .playback-control { width: 32px; } }
</style>
