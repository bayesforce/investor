<script lang="ts">
  import { onMount, tick, untrack } from 'svelte';
  import { page } from '$app/state';
  import TickerTape from '#lib/workspace/market-tape/TickerTape.svelte';
  import { tickerQuoteSnapshot } from '#lib/data/markets/tickerQuotes.ts';
  import WorkspaceHeader from '#lib/workspace/WorkspaceHeader.svelte';
  import WorkspaceSidebar from '#lib/workspace/WorkspaceSidebar.svelte';
  import WorkspaceContent from '#lib/workspace/tabs/WorkspaceContent.svelte';
  import { createWorkspaceTabs } from '#lib/workspace/tabs/workspaceTabs.svelte.ts';
  import { Alfred } from '#lib/assistant/alfred.svelte.ts';
  import AlfredPanel from '#lib/assistant/AlfredPanel.svelte';
  import { createIndicesResearch } from '#lib/markets/indices/indicesResearch.svelte.ts';

  let { children } = $props();
  const tabs = createWorkspaceTabs(page.url.pathname);
  createIndicesResearch();
  const alfred = new Alfred();
  let compactAssistant = $state(false);
  onMount(() => {
    tabs.restorePins(() => window.localStorage);
    const viewport = window.matchMedia('(max-width: 900px)');
    compactAssistant = viewport.matches;
    const change = () => (compactAssistant = viewport.matches);
    viewport.addEventListener('change', change);
    return () => viewport.removeEventListener('change', change);
  });

  function closeAssistant() {
    document.getElementById('alfred-toggle')?.focus({ preventScroll: true });
    alfred.isOpen = false;
  }

  async function toggleAssistant() {
    if (alfred.isOpen) { closeAssistant(); return; }
    alfred.isOpen = true;
    await tick();
    const target = alfred.view === 'chat' ? '#alfred-message' : '.assistant-auxiliary:not([hidden]) h2';
    document.querySelector<HTMLElement>(target)?.focus({ preventScroll: true });
  }
  $effect(() => {
    const pathname = page.url.pathname;
    // Route changes open tabs; closing a tab must not reopen the current URL.
    untrack(() => tabs.openRoute(pathname));
  });
</script>

<div class="workspace">
  <div class="workspace-chrome"><WorkspaceHeader assistantOpen={alfred.isOpen} onAssistantToggle={toggleAssistant} /><TickerTape quotes={tickerQuoteSnapshot.quotes} /></div>
  <div class="workspace-body">
    <div class="research-area" inert={alfred.isOpen && compactAssistant} aria-hidden={alfred.isOpen && compactAssistant}>
      <WorkspaceSidebar />
      <main aria-label="Research workspace"><WorkspaceContent />{@render children()}</main>
    </div>
    <AlfredPanel {alfred} onclose={closeAssistant} />
  </div>
</div>

<style>
  .workspace { display: flex; flex-direction: column; height: 100svh; min-height: 0; overflow: hidden; background: var(--bf-warm-white); }
  .workspace-chrome { --workspace-navigation-font-size: 13px; flex: none; min-width: 0; }
  .workspace-body { position: relative; display: flex; flex: 1; min-width: 0; min-height: 0; }
  .research-area { display: flex; flex: 1; min-width: 0; min-height: 0; }
  main { display: flex; flex-direction: column; flex: 1; min-width: 0; min-height: 0; overflow: hidden; }
  @media (max-width: 640px) { .workspace-chrome { --workspace-navigation-font-size: clamp(12px, 3.4vw, 13px); } }
</style>
