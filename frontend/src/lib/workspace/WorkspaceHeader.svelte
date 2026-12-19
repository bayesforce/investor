<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import { getWorkspaceSection, workspaceNavigation } from './navigation';
  import { Avatar, Icon, Tooltip } from '@bayesforce/ui';
  import InvestorWordmark from '#lib/brand/InvestorWordmark.svelte';
  import AlfredMark from '#lib/brand/AlfredMark.svelte';
  import { useWorkspaceTabs } from './tabs/workspaceTabs.svelte.ts';

  let { assistantOpen = false, onAssistantToggle }: { assistantOpen?: boolean; onAssistantToggle?: () => void } = $props();
  const tabs = useWorkspaceTabs();
  let activeSection = $derived(getWorkspaceSection(page.url.pathname));
  let now = $state<Date | null>(null);
  const timeFormatter = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true, timeZoneName: 'short' });
  const dateFormatter = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

  const actions = [
    { label: 'AI assistant', icon: 'Sparkles' },
    { label: 'Notifications', icon: 'Bell' },
    { label: 'Help', icon: 'HelpCircle' },
    { label: 'Settings', icon: 'SettingsAlt' }
  ] as const;

  onMount(() => {
    // Use the browser's local timezone, rather than the static build server's time.
    now = new Date();
    const timer = window.setInterval(() => { now = new Date(); }, 1000);
    return () => window.clearInterval(timer);
  });
</script>

<header class="workspace-header">
  <a class="brand" href="/" aria-label="Investor home"><InvestorWordmark compact /></a>

  <nav class="primary-nav" aria-label="Primary navigation">
    {#each workspaceNavigation as item}
      <a href={tabs.sectionHref(item.id)} aria-current={activeSection === item.id ? 'page' : undefined} onclick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const href = tabs.sectionHref(item.id);
        if (page.url.pathname === href) {
          event.preventDefault();
          tabs.openRoute(href);
        }
      }}>{item.label}</a>
    {/each}
  </nav>

  <div class="workspace-clock">
    {#if now}
      <time datetime={now.toISOString()} aria-label={now.toLocaleString(undefined, { dateStyle: 'full', timeStyle: 'short' })}>
        <span class="local-time">{timeFormatter.format(now)}</span>
        <span class="local-date">{dateFormatter.format(now)}</span>
      </time>
    {/if}
  </div>

  <div class="header-tools">
    <div class="global-search" role="search" aria-label="Workspace search">
      <Icon name="Search" size={17} strokeWidth={1.6} />
      <input type="search" aria-label="Search Investor" placeholder="Search" autocomplete="off" />
    </div>

    <div class="header-actions" role="group" aria-label="Workspace actions">
      {#each actions as action}
        <Tooltip content={action.icon === 'Sparkles' ? (assistantOpen ? 'Close Alfred' : 'Open Alfred') : action.label} placement="bottom" class="header-icon-tooltip">
          <button type="button" id={action.icon === 'Sparkles' ? 'alfred-toggle' : undefined} class="icon-button" class:assistant-active={action.icon === 'Sparkles' && assistantOpen} aria-label={action.label} aria-expanded={action.icon === 'Sparkles' ? assistantOpen : undefined} aria-controls={action.icon === 'Sparkles' ? 'alfred-panel' : undefined} onclick={action.icon === 'Sparkles' ? onAssistantToggle : undefined}>{#if action.icon === 'Sparkles'}<AlfredMark tone="neutral" />{:else}<Icon name={action.icon} size={18} strokeWidth={1.6} />{/if}</button>
        </Tooltip>
      {/each}
      <Tooltip content="Your account" placement="bottom" class="header-icon-tooltip">
        <button type="button" class="icon-button account-button" aria-label="Your account">
          <span class="account-avatar"><Avatar size="xs" /><span class="avatar-fallback"><Icon name="User" size={16} strokeWidth={1.6} /></span></span>
        </button>
      </Tooltip>
    </div>
  </div>
</header>

<style>
  .workspace-header { display: grid; grid-template-columns: auto auto minmax(0, 1fr) auto; align-items: center; column-gap: 24px; min-height: 44px; padding: 0 16px; border-bottom: 1px solid var(--bf-border-gray); background: var(--bf-warm-white); color: var(--bf-graphite); }
  .brand { display: inline-flex; align-items: center; justify-self: start; color: inherit; text-decoration: none; }
  .primary-nav { display: flex; align-items: stretch; gap: 4px; height: 43px; white-space: nowrap; }
  .primary-nav a { position: relative; display: inline-flex; align-items: center; padding-inline: 12px; color: var(--bf-slate-gray); font-size: var(--workspace-navigation-font-size, 13px); font-weight: 500; line-height: 1; text-decoration: none; }
  .primary-nav a:hover { color: var(--bf-graphite); }
  .primary-nav a[aria-current='page'] { color: var(--bf-graphite); font-weight: 600; }
  .primary-nav a[aria-current='page']::after { position: absolute; right: 12px; bottom: -1px; left: 12px; height: 2px; background: var(--bf-signal-red); content: ''; }
  .primary-nav a:focus-visible { outline: 2px solid var(--bf-slate-gray); outline-offset: -4px; border-radius: 4px; }
  .workspace-clock { justify-self: end; min-width: 184px; color: var(--bf-slate-gray); font-size: 12px; font-variant-numeric: tabular-nums; white-space: nowrap; }
  time { display: inline-flex; align-items: center; gap: 10px; }
  .local-date { padding-left: 10px; border-left: 1px solid var(--bf-border-gray); }
  .header-tools { display: flex; align-items: center; justify-content: flex-end; gap: 12px; min-width: 0; }
  .global-search { display: flex; align-items: center; gap: 8px; width: clamp(140px, 14vw, 220px); min-width: 0; height: 30px; padding: 0 10px; border: 1px solid var(--bf-border-gray); border-radius: 6px; color: var(--bf-slate-gray); }
  input { width: 100%; min-width: 0; height: 100%; padding: 0; border: 0; border-radius: 0; background: transparent; color: var(--bf-graphite); font: inherit; font-size: 13px; text-overflow: ellipsis; }
  input::placeholder { color: var(--bf-slate-gray); }
  input:focus-visible { outline: none; }
  .global-search:focus-within { border-color: var(--bf-slate-gray); }
  .header-actions { display: flex; flex: none; align-items: center; gap: 2px; }
  .header-actions :global(.header-icon-tooltip) { display: flex; align-items: center; flex: none; height: 32px; }
  .icon-button { display: inline-grid; place-items: center; flex: none; width: 32px; height: 32px; padding: 0; border: 0; border-radius: 6px; background: transparent; color: var(--bf-slate-gray); cursor: pointer; }
  .icon-button.assistant-active { background: var(--bf-surface-ivory); color: var(--bf-graphite); box-shadow: inset 0 0 0 1px var(--bf-border-gray); }
  .icon-button:focus-visible, .brand:focus-visible { outline: 2px solid var(--bf-slate-gray); outline-offset: 2px; }
  .account-button { margin-left: 4px; }
  .account-avatar { position: relative; display: inline-flex; }
  .avatar-fallback { position: absolute; inset: 0; display: grid; place-items: center; color: var(--bf-graphite); }
  @media (max-width: 1200px) and (min-width: 961px) {
    .workspace-header { column-gap: 14px; padding-inline: 12px; }
    .primary-nav { gap: 0; }
    .primary-nav a { padding-inline: 9px; }
    .primary-nav a[aria-current='page']::after { left: 9px; right: 9px; }
    .workspace-clock { min-width: 96px; }
    time { flex-direction: column; align-items: flex-end; gap: 0; line-height: 1.4; }
    .local-date { padding-left: 0; border-left: 0; }
    .header-tools { gap: 8px; }
    .global-search { width: 130px; }
    .header-actions { gap: 0; }
  }
  @media (max-width: 960px) and (min-width: 641px) {
    .workspace-header { grid-template-columns: auto minmax(0, 1fr); gap: 4px 20px; padding: 0 16px 8px; }
    .brand { grid-column: 1; grid-row: 1; }
    .primary-nav { grid-column: 2; grid-row: 1; justify-self: end; }
    .primary-nav a { padding-inline: 10px; }
    .primary-nav a[aria-current='page']::after { left: 10px; right: 10px; }
    .workspace-clock { grid-column: 1; grid-row: 2; justify-self: start; }
    .header-tools { grid-column: 2; grid-row: 2; justify-self: stretch; gap: 8px; }
    .global-search { flex: 1; width: auto; }
    .header-actions { gap: 0; }
  }
  @media (max-width: 640px) {
    .workspace-header { grid-template-columns: minmax(0, 1fr) auto; gap: 6px 16px; padding: 6px 12px 0; }
    .brand { grid-column: 1; grid-row: 1; }
    .workspace-clock { grid-column: 2; grid-row: 1; justify-self: end; min-width: 0; }
    time { align-items: flex-end; flex-direction: column; gap: 0; line-height: 1.5; }
    .local-date { padding-left: 0; border-left: 0; }
    .header-tools { grid-column: 1 / -1; grid-row: 2; gap: 8px; }
    .global-search { flex: 1; width: auto; height: 32px; }
    input { font-size: 16px; }
    .header-actions { gap: 0; }
    .primary-nav { grid-column: 1 / -1; grid-row: 3; justify-content: space-between; gap: 0; height: 38px; }
    .primary-nav a { padding-inline: 3px; }
    .primary-nav a[aria-current='page']::after { left: 3px; right: 3px; }
  }
</style>
