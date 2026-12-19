<script lang="ts">
  let { inverse = false, compact = false }: { inverse?: boolean; compact?: boolean } = $props();
</script>

<div class="brand-lockup" class:compact>
  <span class="wordmark">Investor<span class="brand-dot" aria-hidden="true">.</span></span>
  {#if !compact}<span class="byline"><span>by</span><img src={inverse ? '/brand/bayesforce-wordmark-inverse.svg' : '/brand/bayesforce-wordmark.svg'} alt="Bayesforce" width="104" height="20" /></span>{/if}
</div>

<style>
  .brand-lockup { display: inline-flex; flex-direction: column; align-items: flex-start; gap: 10px; }
  .wordmark { display: inline-block; font-family: var(--bf-font-body); font-size: 48px; font-weight: 650; letter-spacing: -2.6px; line-height: 1.1; font-kerning: normal; }
  .brand-dot { color: var(--bf-signal-red); }
  .byline { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; line-height: 1; }
  img { display: block; width: 104px; height: 20px; }
  .compact .wordmark { font-size: 23px; letter-spacing: -1.2px; line-height: 1; }
  @media (max-width: 800px) { .wordmark { font-size: 36px; letter-spacing: -1.9px; } .brand-lockup { gap: 8px; } .byline { font-size: 12px; } img { width: 93px; height: 18px; } }
</style>
