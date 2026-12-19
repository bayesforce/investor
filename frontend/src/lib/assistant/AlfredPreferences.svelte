<script lang="ts">
  import { onMount } from 'svelte';
  import { Switch, Tabs } from '@bayesforce/ui';
  import type { Alfred } from './alfred.svelte.ts';
  import AlfredPersonalization from './settings/AlfredPersonalization.svelte';
  import AlfredUsage from './settings/AlfredUsage.svelte';
  import AlfredExtensions from './settings/AlfredExtensions.svelte';
  import { settingsSections, type SettingsSection } from './settings/alfredSettings.svelte.ts';

  let { alfred }: { alfred: Alfred } = $props();
  let compact = $state(false);
  onMount(() => {
    const viewport = window.matchMedia('(max-width: 900px)');
    compact = viewport.matches;
    const change = () => (compact = viewport.matches);
    viewport.addEventListener('change', change);
    return () => viewport.removeEventListener('change', change);
  });
</script>

<section class="alfred-settings" aria-labelledby="alfred-settings-heading">
  <header class="settings-header"><h2 id="alfred-settings-heading" tabindex="-1">Alfred settings</h2><p>Manage your preferences, tools, and usage.</p></header>
  <div class="settings-layout">
    <nav class="settings-navigation" aria-label="Alfred settings sections">
      <Tabs items={settingsSections} value={alfred.settings.section} onValueChange={(value) => (alfred.settings.section = value as SettingsSection)} direction={compact ? 'row' : 'column'} variant="pill" size="sm" class="alfred-settings-tabs" />
    </nav>
    <div class="settings-content">
      <div class="settings-section" hidden={alfred.settings.section !== 'personalization'}><AlfredPersonalization settings={alfred.settings} /></div>
      <div class="settings-section" hidden={alfred.settings.section !== 'conversation'}>
        <h3>Conversation</h3><p class="section-description">Adjust message density and keyboard behavior.</p>
        <div class="preference-row"><div><h4>Enter to send</h4><p>{alfred.enterToSend ? 'Use Shift + Enter for a new line.' : 'Use Ctrl + Enter or Command + Enter to send.'}</p></div><Switch size="sm" aria-label="Enter to send" bind:checked={alfred.enterToSend} /></div>
        <div class="preference-row"><div><h4>Compact messages</h4><p>Reduce the space between messages in conversations.</p></div><Switch size="sm" aria-label="Compact messages" bind:checked={alfred.settings.compactMessages} /></div>
      </div>
      <div class="settings-section" hidden={alfred.settings.section !== 'usage'}><AlfredUsage {alfred} /></div>
      {#each ['mcp', 'skills', 'plugins'] as kind}
        <div class="settings-section" hidden={alfred.settings.section !== kind}><AlfredExtensions settings={alfred.settings} kind={kind as 'mcp' | 'skills' | 'plugins'} /></div>
      {/each}
    </div>
  </div>
  <footer>Preferences and configurations are kept for this session.</footer>
</section>

<style>
  .alfred-settings { display: flex; flex-direction: column; height: 100%; min-width: 0; min-height: 0; }
  .settings-header { flex: none; padding: 20px 22px 18px; border-bottom: 1px solid var(--bf-border-gray); }
  .settings-header h2 { font-size: 17px; font-weight: 600; line-height: 1.4; }
  .settings-header p { margin-top: 4px; color: var(--bf-slate-gray); font-size: 12px; }
  .settings-layout { display: grid; grid-template-columns: 148px minmax(0, 1fr); flex: 1; min-height: 0; }
  .settings-navigation { min-width: 0; padding: 12px 8px; border-right: 1px solid var(--bf-border-gray); background: color-mix(in srgb, var(--bf-surface-ivory) 20%, var(--bf-warm-white)); overflow-y: auto; }
  .settings-navigation :global(.alfred-settings-tabs) { gap: 3px; width: 100%; padding: 0; border: 0; background: transparent; }
  .settings-navigation :global(.bf-tabs__tab) { justify-content: flex-start; gap: 8px; min-height: 34px; padding: 7px 9px; border-radius: 5px; color: var(--bf-slate-gray); font-size: 12px; font-weight: 450; white-space: nowrap; }
  .settings-navigation :global(.bf-tabs__tab--active) { background: color-mix(in srgb, var(--bf-signal-red) 4%, var(--bf-warm-white)); color: var(--bf-graphite); font-weight: 550; box-shadow: inset 2px 0 0 var(--bf-signal-red); }
  .settings-navigation :global(.bf-tabs__tab--active .bf-icon) { color: var(--bf-accent-text); }
  .settings-navigation :global(.bf-tabs__tab:focus-visible) { outline: 2px solid var(--bf-slate-gray); outline-offset: -2px; }
  .settings-content { min-width: 0; min-height: 0; padding: 24px 22px; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
  .settings-section[hidden] { display: none; }
  .settings-content :global(.bf-field-label) { margin-bottom: 6px; color: var(--bf-graphite); font-size: 12px; font-weight: 550; }
  .settings-content :global(.bf-input-shell), .settings-content :global(.bf-textarea) { border-color: var(--bf-border-gray); border-radius: 6px; background: var(--bf-warm-white); color: var(--bf-graphite); font-size: 13px; }
  .settings-content :global(.bf-textarea) { width: 100%; min-height: 88px; padding: 10px; line-height: 1.65; resize: vertical; }
  .settings-content :global(.bf-textarea:focus) { outline: none; border-color: var(--bf-slate-gray); box-shadow: 0 0 0 1px color-mix(in srgb, var(--bf-slate-gray) 16%, transparent); }
  .settings-content :global(.bf-input-shell:focus-within) { border-color: var(--bf-slate-gray); box-shadow: none; }
  .settings-content :global(.bf-input) { color: var(--bf-graphite); font-size: 13px; font-weight: 450; }
  .settings-content :global(.bf-input::placeholder), .settings-content :global(.bf-textarea::placeholder) { color: var(--bf-slate-gray); font-weight: 400; }
  .settings-content :global(.bf-input-shell[data-error='true']), .settings-content :global(.bf-textarea[data-error='true']) { border-color: var(--bf-accent-text); }
  .settings-content :global(.bf-button--outline) { border-color: var(--bf-border-gray); background: var(--bf-warm-white); }
  .settings-content :global(.bf-switch .track) { background: var(--bf-border-gray); }
  .settings-content :global(.bf-switch input:checked + .track) { background: var(--bf-signal-red); }
  .settings-content :global(.bf-switch input:focus-visible + .track) { outline-color: var(--bf-slate-gray); }
  h3 { font-size: 16px; font-weight: 600; }
  .section-description { margin-top: 6px; margin-bottom: 12px; color: var(--bf-slate-gray); font-size: 12px; }
  .preference-row { display: flex; align-items: center; gap: 18px; padding-block: 20px; border-bottom: 1px solid var(--bf-border-gray); }
  .preference-row > div { flex: 1; }
  h4 { font-size: 13px; font-weight: 550; }
  .preference-row p { margin-top: 5px; color: var(--bf-slate-gray); font-size: 12px; line-height: 1.65; }
  footer { flex: none; padding: 10px 18px; border-top: 1px solid var(--bf-border-gray); color: var(--bf-slate-gray); font-size: 11px; }
  @media (max-width: 1100px) and (min-width: 901px) { .settings-layout { grid-template-columns: 134px minmax(0, 1fr); } .settings-content { padding: 20px 16px; } }
  @media (max-width: 900px) {
    .settings-layout { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); }
    .settings-navigation { padding: 8px 10px; border-right: 0; border-bottom: 1px solid var(--bf-border-gray); overflow-x: auto; overflow-y: hidden; scrollbar-width: thin; }
    .settings-navigation :global(.alfred-settings-tabs) { width: max-content; }
    .settings-content { padding: 22px 16px; }
    .settings-header { padding-inline: 16px; }
    .settings-content :global(.bf-input), .settings-content :global(.bf-textarea) { font-size: 16px; }
  }
</style>
