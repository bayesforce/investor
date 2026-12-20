<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import { useWorkspaceTabs } from './tabs/workspaceTabs.svelte.ts';
  import { Icon, Tooltip, type IconGlyph } from '@bayesforce/ui';
  import { marketIcons } from './marketIcons';
  import { economicAtlasIcons } from './economic-atlas/atlasIcons';
  import { economicAtlasNavigation } from './economic-atlas/atlasNavigation';
  import { portfolioIcons } from './portfolios/portfolioIcons';
  import { portfolioNavigation } from './portfolios/portfolioNavigation';
  import { quantStudioIcons } from './quant-studio/quantIcons';
  import { quantStudioNavigation } from './quant-studio/quantNavigation';
  import { getWorkspaceSection } from './navigation';
  import { legalNavigation } from '#lib/legal/legalNavigation.ts';
  import { marketNavigation } from './marketNavigation';

  type SidebarLink = { label: string; href: string };

  const workspaceTabs = useWorkspaceTabs();
  let activeSection = $derived(getWorkspaceSection(page.url.pathname));
  let activeHref = $derived(workspaceTabs.activeTab?.viewId === 'index-detail' ? '/markets/indices' : workspaceTabs.activeId);
  let compactViewport = $state(false);
  let transitioning = $state(false);
  let collapseChoice = $state<boolean | null>(null);
  let collapsed = $derived(collapseChoice ?? compactViewport);
  let isMarkets = $derived(activeSection === 'markets');
  onMount(() => {
    const viewport = window.matchMedia('(max-width: 800px)');
    compactViewport = viewport.matches;
    const change = () => { compactViewport = viewport.matches; collapseChoice = null; };
    viewport.addEventListener('change', change);
    return () => viewport.removeEventListener('change', change);
  });

  function trackTransition(event: TransitionEvent, moving: boolean) {
    if (event.target === event.currentTarget && event.propertyName === 'width') transitioning = moving;
  }


</script>

{#snippet navigationLink(item: SidebarLink, icon: IconGlyph)}
  <Tooltip content={item.label} placement="right" disabled={!collapsed || transitioning} class="sidebar-item-tooltip">
    <a href={item.href} aria-current={activeHref === item.href ? 'page' : undefined} onclick={(event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (page.url.pathname === item.href) {
        event.preventDefault();
        workspaceTabs.openRoute(item.href);
      }
      if (compactViewport) collapseChoice = true;
    }} ondblclick={() => workspaceTabs.keepOpen(item.href)}>
      <Icon {icon} size={16} strokeWidth={1.65} />
      <span class="item-label">{item.label}</span>
    </a>
  </Tooltip>
{/snippet}

<aside class="workspace-sidebar" class:collapsed aria-label="Section sidebar" ontransitionrun={(event) => trackTransition(event, true)} ontransitionend={(event) => trackTransition(event, false)} ontransitioncancel={(event) => trackTransition(event, false)}>
  <div class="sidebar-contents" id="section-navigation">
    <div class="sidebar-navigation">
      {#if isMarkets}
        <nav id="markets-navigation" class="asset-navigation" aria-label="Markets navigation">
          {#each marketNavigation as item}{@render navigationLink(item, marketIcons[item.id])}{/each}
        </nav>
      {:else if activeSection === 'economic-atlas'}
        <nav id="economic-atlas-navigation" class="asset-navigation" aria-label="Economic Atlas navigation">
          {#each economicAtlasNavigation as item}{@render navigationLink(item, economicAtlasIcons[item.id])}{/each}
        </nav>
      {:else if activeSection === 'portfolios'}
        <nav id="portfolios-navigation" class="asset-navigation" aria-label="Portfolios navigation">
          {#each portfolioNavigation as item}{@render navigationLink(item, portfolioIcons[item.id])}{/each}
        </nav>
      {:else if activeSection === 'quant-studio'}
        <nav id="quant-studio-navigation" class="asset-navigation" aria-label="Quant Studio navigation">
          {#each quantStudioNavigation as item}{@render navigationLink(item, quantStudioIcons[item.id])}{/each}
        </nav>
      {/if}
    </div>
  </div>
  <footer class="sidebar-footer" aria-label="Legal information">
    <nav class="legal-links" aria-label="Legal documents" aria-hidden={collapsed} inert={collapsed}>
      {#each legalNavigation as item}<a href={item.href}>{item.label}</a>{/each}
    </nav>
    <div class="footer-bottom">
      <p class="copyright" aria-hidden={collapsed}>© {new Date().getFullYear()} Bayesforce</p>
      <Tooltip content={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} placement="right" disabled={transitioning} class="sidebar-toggle-tooltip">
        <button type="button" class="sidebar-toggle" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded={!collapsed} aria-controls="section-navigation" onclick={() => (collapseChoice = !collapsed)}><Icon name={collapsed ? 'ChevronRight' : 'ChevronLeft'} size={16} strokeWidth={1.75} /></button>
      </Tooltip>
    </div>
  </footer>
</aside>

<style>
  .workspace-sidebar { display: flex; flex-direction: column; flex: 0 0 auto; width: 224px; min-width: 0; min-height: 0; border-right: 1px solid var(--bf-border-gray); background: var(--bf-warm-white); transition: width 220ms cubic-bezier(.2, .8, .2, 1); }
  .sidebar-contents { display: flex; flex-direction: column; flex: 1; min-height: 0; overflow: hidden; }
  .sidebar-navigation { flex: 1; min-height: 0; padding: 8px; overflow-y: auto; overflow-x: hidden; scrollbar-width: thin; }
  .asset-navigation { display: grid; gap: 1px; }
  .asset-navigation :global(.sidebar-item-tooltip) { display: block; min-width: 0; height: 32px; }
  .asset-navigation a { position: relative; display: flex; align-items: center; gap: 8px; height: 32px; overflow: hidden; min-height: 32px; padding: 0 6px 0 10px; border-radius: 4px; color: var(--bf-graphite); font-size: 13px; font-weight: 450; line-height: 1.4; text-decoration: none; }
  .asset-navigation a :global(.bf-icon) { flex: none; color: var(--bf-slate-gray); }
  .asset-navigation a:hover { background: color-mix(in srgb, var(--bf-surface-ivory) 60%, var(--bf-warm-white)); }
  .asset-navigation a[aria-current='page'] { background: var(--bf-surface-ivory); font-weight: 550; }
  .asset-navigation a[aria-current='page'] :global(.bf-icon) { color: var(--bf-graphite); }
  a:focus-visible, .sidebar-toggle:focus-visible { outline: 2px solid var(--bf-slate-gray); outline-offset: -2px; }
  .item-label { position: absolute; left: 34px; right: 4px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; opacity: 1; transition: opacity 120ms ease 60ms; }
  .sidebar-footer { display: flex; flex-direction: column; justify-content: space-between; flex: 0 0 80px; height: 80px; padding: 4px 12px 3px; overflow: hidden; border-top: 1px solid var(--bf-border-gray); color: var(--bf-slate-gray); font-size: 11px; line-height: 1.4; }
  .legal-links, .copyright { opacity: 1; visibility: visible; transition: opacity 120ms ease 60ms, visibility 0s; }
  .legal-links { display: flex; flex-wrap: wrap; flex: none; gap: 0 12px; width: 190px; }
  .legal-links a { display: inline-flex; align-items: center; min-height: 24px; color: inherit; text-decoration: none; }
  .legal-links a:first-child { flex-basis: 100%; }
  .legal-links a:hover { color: var(--bf-graphite); text-decoration: underline; text-underline-offset: 3px; }
  .footer-bottom { display: grid; grid-template-columns: minmax(0, 1fr) 28px; align-items: center; flex: none; min-height: 24px; }
  .copyright { min-width: 0; overflow: hidden; white-space: nowrap; font-size: 10px; }
  .footer-bottom :global(.sidebar-toggle-tooltip) { display: block; width: 28px; height: 24px; }
  .sidebar-toggle { display: grid; place-items: center; width: 28px; height: 24px; padding: 0; border: 0; border-radius: 4px; background: transparent; color: var(--bf-slate-gray); cursor: pointer; }
  .sidebar-toggle:hover { background: var(--bf-surface-ivory); color: var(--bf-graphite); }
  .workspace-sidebar.collapsed { width: 52px; }
  /* Keep row heights, icon padding, and footer geometry unchanged. */
  .collapsed .item-label { opacity: 0; pointer-events: none; transition-delay: 0s; }
  .collapsed .legal-links, .collapsed .copyright { opacity: 0; visibility: hidden; transition: opacity 80ms ease, visibility 0s linear 80ms; }
</style>
