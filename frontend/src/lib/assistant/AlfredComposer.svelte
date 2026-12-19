<script lang="ts">
  import { tick } from 'svelte';
  import { Dropdown, Icon, Textarea, Tooltip } from '@bayesforce/ui';
  import type { Alfred } from './alfred.svelte.ts';
  import { thinkingEfforts, type ThinkingEffort } from './alfredTypes';

  let { alfred }: { alfred: Alfred } = $props();
  let root: HTMLFormElement;
  let effortOpen = $state(false);
  const effortItems = thinkingEfforts.map((effort) => ({ key: effort.value, label: effort.label }));
  let effortLabel = $derived(thinkingEfforts.find((effort) => effort.value === alfred.effort)?.label);

  $effect(() => {
    // Resize on input and when restoring a conversation's draft.
    const draft = alfred.draft;
    tick().then(() => {
      const textarea = root?.querySelector('textarea');
      if (!textarea) return;
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(180, Math.max(64, textarea.scrollHeight))}px`;
    });
    void draft;
  });

  function send(event?: SubmitEvent) {
    event?.preventDefault();
    void alfred.send();
  }

  function keydown(event: KeyboardEvent) {
    if (event.isComposing || event.key !== 'Enter' || event.shiftKey || event.altKey) return;
    if (alfred.enterToSend || event.ctrlKey || event.metaKey) {
      event.preventDefault();
      send();
    }
  }
</script>

<form class="alfred-composer" aria-label="Message Alfred" bind:this={root} onsubmit={send}>
  <Textarea id="alfred-message" aria-label="Message Alfred" aria-describedby={!alfred.activeChat ? 'alfred-welcome-description' : undefined} placeholder={alfred.activeChat ? 'Ask a follow-up' : 'Ask Alfred a question'} value={alfred.draft} onValueChange={(value) => alfred.setDraft(value)} onkeydown={keydown} maxlength={12000} rows={2} class="alfred-message-input" />
  <div class="composer-controls">
    <Dropdown items={effortItems} bind:open={effortOpen} selectable selectedKeys={[alfred.effort]} placement="topLeft" menuHeader="Thinking effort" menuStyle="min-width: 180px;" classNames={{ overlay: 'alfred-effort-menu' }} onSelect={(item) => alfred.setEffort(item.key as ThinkingEffort)} disabled={alfred.isSending} class="effort-dropdown">
      <button type="button" class="effort-trigger" aria-expanded={effortOpen} aria-label={`Thinking effort: ${effortLabel}`} disabled={alfred.isSending}>
        <Icon name="Brain" size={15} strokeWidth={1.6} /><span>{effortLabel} effort</span><Icon name="ChevronDown" size={12} strokeWidth={1.6} />
      </button>
    </Dropdown>
    <Tooltip content={alfred.enterToSend ? 'Send message (Enter)' : 'Send message (Ctrl or Command + Enter)'} placement="top" class="send-tooltip">
      <button type="submit" class="send-message" aria-label="Send message" disabled={!alfred.draft.trim() || alfred.isSending} aria-busy={alfred.isSending}>
        <Icon name={alfred.isSending ? 'Loading' : 'ArrowUp'} size={17} strokeWidth={1.8} />
      </button>
    </Tooltip>
  </div>
</form>

<style>
  .alfred-composer { padding: 12px; border: 1px solid color-mix(in srgb, var(--bf-slate-gray) 12%, var(--bf-border-gray)); border-radius: 20px; background: color-mix(in srgb, var(--bf-surface-ivory) 18%, var(--bf-warm-white)); box-shadow: 0 2px 6px color-mix(in srgb, var(--bf-graphite) 4%, transparent); transition: border-color 140ms ease, box-shadow 140ms ease; }
  .alfred-composer:focus-within { border-color: color-mix(in srgb, var(--bf-slate-gray) 45%, var(--bf-border-gray)); box-shadow: 0 0 0 1px color-mix(in srgb, var(--bf-graphite) 6%, transparent), 0 3px 8px color-mix(in srgb, var(--bf-graphite) 4%, transparent); }
  .alfred-composer :global(.alfred-message-input.bf-textarea) { display: block; width: 100%; min-height: 64px; max-height: 180px; padding: 0 2px 8px; border: 0; border-radius: 0; background: transparent; box-shadow: none; color: var(--bf-graphite); font-family: var(--bf-font-body); font-size: 14px; line-height: 1.65; resize: none; }
  .alfred-composer :global(.alfred-message-input:focus-visible) { outline: none; box-shadow: none; }
  .alfred-composer :global(.alfred-message-input::placeholder) { color: var(--bf-slate-gray); }
  .composer-controls { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding-top: 6px; }
  .composer-controls :global(.effort-dropdown), .composer-controls :global(.send-tooltip) { display: flex; align-items: center; }
  .effort-trigger { display: flex; align-items: center; gap: 6px; height: 28px; padding: 0 8px; border: 1px solid var(--bf-border-gray); border-radius: 14px; background: var(--bf-warm-white); color: var(--bf-graphite); font-size: 12px; font-weight: 450; cursor: pointer; }
  .effort-trigger :global(.bf-icon) { color: var(--bf-slate-gray); }
  .effort-trigger:hover:not(:disabled), .effort-trigger[aria-expanded='true'] { border-color: color-mix(in srgb, var(--bf-signal-red) 14%, var(--bf-border-gray)); background: color-mix(in srgb, var(--bf-signal-red) 4%, var(--bf-warm-white)); }
  .send-message { display: grid; place-items: center; width: 32px; height: 32px; padding: 0; border: 0; border-radius: 50%; background: var(--bf-signal-red); color: var(--bf-warm-white); cursor: pointer; }
  .send-message:hover:not(:disabled) { background: var(--bf-accent-text); }
  .send-message:disabled { background: var(--bf-surface-ivory); color: var(--bf-slate-gray); cursor: default; }
  button:focus-visible { outline: 2px solid var(--bf-slate-gray); outline-offset: 2px; }
  :global(.alfred-effort-menu) { border-color: var(--bf-border-gray); border-radius: 8px; background: var(--bf-warm-white); box-shadow: 0 8px 24px color-mix(in srgb, var(--bf-graphite) 10%, transparent); }
  :global(.alfred-effort-menu .bf-dropdown__header) { color: var(--bf-slate-gray); font-size: 11px; font-weight: 500; }
  :global(.alfred-effort-menu .bf-dropdown__item) { color: var(--bf-graphite); font-size: 12px; }
  :global(.alfred-effort-menu .bf-dropdown__item--selected), :global(.alfred-effort-menu .bf-dropdown__item--active) { background: var(--bf-surface-ivory); }
  :global(.alfred-effort-menu .bf-dropdown__item--selected > .bf-icon:last-child) { color: var(--bf-signal-red); }
  @media (max-width: 800px) { .alfred-composer :global(.alfred-message-input.bf-textarea) { font-size: 16px; } }
</style>
