<script lang="ts">
  import { Icon } from '@bayesforce/ui';
  import AlfredMark from '#lib/brand/AlfredMark.svelte';

  let { onprompt }: { onprompt: (prompt: string) => void } = $props();
  const prompts = [
    { label: 'Research a company', icon: 'Building', prompt: 'Help me understand the business model and key risks of ' },
    { label: 'Compare businesses', icon: 'Chart', prompt: 'Compare the business models and financial performance of ' },
    { label: 'Explore economic context', icon: 'Globe', prompt: 'How do country, sector and value-chain conditions affect ' }
  ] as const;
</script>

<section class="alfred-welcome" aria-labelledby="alfred-welcome-heading">
  <div class="welcome-content">
    <div class="welcome-identity"><AlfredMark size={24} framed /><h3 id="alfred-welcome-heading">Meet Alfred</h3></div>
    <p id="alfred-welcome-description">Your investment research assistant for companies, markets and the wider economy.</p>
    <div class="starting-points" role="group" aria-label="Start a conversation with Alfred">
      {#each prompts as prompt}
        <button type="button" onclick={() => onprompt(prompt.prompt)}><Icon name={prompt.icon} size={16} strokeWidth={1.6} /><span>{prompt.label}</span></button>
      {/each}
    </div>
  </div>
</section>

<style>
  .alfred-welcome { position: absolute; inset: 0; display: flex; flex-direction: column; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
  .welcome-content { flex: none; width: min(100%, 338px); margin: auto; padding: 32px 22px; }
  .welcome-identity { display: flex; align-items: center; gap: 10px; }
  h3 { color: var(--bf-graphite); font-size: 19px; font-weight: 600; letter-spacing: -.35px; line-height: 1.4; }
  p { margin-top: 13px; color: var(--bf-slate-gray); font-size: 13px; line-height: 1.7; }
  .starting-points { display: grid; gap: 7px; margin-top: 22px; }
  button { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 38px; padding: 8px 11px; border: 1px solid var(--bf-border-gray); border-radius: 9px; background: var(--bf-warm-white); color: var(--bf-graphite); font-size: 12px; font-weight: 450; line-height: 1.5; text-align: left; cursor: pointer; transition: border-color 120ms ease, background-color 120ms ease; }
  button :global(.bf-icon) { flex: none; color: var(--bf-slate-gray); }
  button:hover { border-color: color-mix(in srgb, var(--bf-slate-gray) 35%, var(--bf-border-gray)); background: color-mix(in srgb, var(--bf-surface-ivory) 50%, var(--bf-warm-white)); }
  button:focus-visible { outline: 2px solid var(--bf-slate-gray); outline-offset: 2px; }
</style>
