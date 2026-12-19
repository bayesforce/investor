<script lang="ts">
  import { Icon } from '@bayesforce/ui';

  let { size = 18, framed = false, tone = 'brand' }: { size?: number; framed?: boolean; tone?: 'brand' | 'neutral' } = $props();
</script>

<span class="alfred-mark" class:framed class:neutral={tone === 'neutral'} aria-hidden="true" style:width={`${size + (framed ? 8 : 0)}px`} style:height={`${size + (framed ? 8 : 0)}px`}>
  <Icon name="Sparkles" {size} strokeWidth={1.7} />
</span>

<style>
  .alfred-mark { display: inline-grid; place-items: center; flex: none; color: var(--bf-signal-red); }
  .alfred-mark.neutral { color: inherit; }
  .framed { border: 1px solid color-mix(in srgb, var(--bf-signal-red) 12%, var(--bf-warm-white)); border-radius: 7px; background: color-mix(in srgb, var(--bf-signal-red) 4%, var(--bf-warm-white)); }
</style>
