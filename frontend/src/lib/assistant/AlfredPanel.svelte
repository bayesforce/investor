<script lang="ts">
  import { tick } from 'svelte';
  import { Alert, Button, Icon, InputError, TextInput, Tooltip } from '@bayesforce/ui';
  import type { Alfred } from './alfred.svelte.ts';
  import AlfredComposer from './AlfredComposer.svelte';
  import AlfredHistory from './AlfredHistory.svelte';
  import AlfredPreferences from './AlfredPreferences.svelte';
  import AlfredMark from '#lib/brand/AlfredMark.svelte';
  import AlfredWelcome from './AlfredWelcome.svelte';

  let { alfred, onclose }: { alfred: Alfred; onclose: () => void } = $props();
  let panel: HTMLElement;
  let renaming = $state(false);
  let title = $state('');
  let titleError = $state('');
  let awayFromLatest = $state(false);
  const messageCounts = new Map<string, number>();

  async function focusComposer() {
    await tick();
    panel?.querySelector<HTMLTextAreaElement>('#alfred-message')?.focus({ preventScroll: true });
  }

  function newChat() {
    renaming = false;
    alfred.newChat();
    void focusComposer();
  }

  async function startPrompt(prompt: string) {
    alfred.setDraft(prompt);
    await focusComposer();
    panel.querySelector<HTMLTextAreaElement>('#alfred-message')?.setSelectionRange(prompt.length, prompt.length);
  }

  function returnToChat() {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    alfred.view = 'chat';
    void focusComposer();
  }

  async function showView(view: 'history' | 'settings') {
    renaming = false;
    alfred.view = alfred.view === view ? 'chat' : view;
    await tick();
    if (alfred.view === 'chat') void focusComposer();
    else panel.querySelector<HTMLElement>('.assistant-auxiliary:not([hidden]) h2')?.focus({ preventScroll: true });
  }

  async function rename() {
    title = alfred.activeChat?.title ?? '';
    titleError = '';
    renaming = true;
    await tick();
    const input = panel.querySelector<HTMLInputElement>('#alfred-chat-title');
    input?.focus({ preventScroll: true });
    input?.select();
  }

  function saveTitle(event: SubmitEvent) {
    event.preventDefault();
    if (!title.trim()) {
      titleError = 'Enter a chat name.';
      panel.querySelector<HTMLInputElement>('#alfred-chat-title')?.focus({ preventScroll: true });
      return;
    }
    alfred.renameChat(title);
    renaming = false;
    void focusComposer();
  }

  function selectChat(id: string) {
    alfred.selectChat(id);
    renaming = false;
    void focusComposer();
  }

  function escape(event: KeyboardEvent) {
    if (document.querySelector('dialog[open]')) return;
    if (!alfred.isOpen || event.key !== 'Escape' || event.defaultPrevented || !panel?.contains(event.target as Node)) return;
    event.preventDefault();
    if (renaming) { renaming = false; void focusComposer(); }
    else if (alfred.view !== 'chat') returnToChat();
    else onclose();
  }

  function trackScroll(transcript: HTMLElement) {
    if (transcript.hidden) return;
    awayFromLatest = transcript.scrollHeight - transcript.clientHeight - transcript.scrollTop > 100;
  }

  function goToLatest() {
    const transcript = document.getElementById(`alfred-conversation-${alfred.activeChatId}`);
    if (!transcript) return;
    transcript.scrollTop = transcript.scrollHeight;
    transcript.focus({ preventScroll: true });
    trackScroll(transcript);
  }

  $effect(() => {
    const chat = alfred.activeChat;
    if (!chat) { awayFromLatest = false; return; }
    const count = chat.messages.length;
    const added = count > (messageCounts.get(chat.id) ?? 0);
    messageCounts.set(chat.id, count);
    tick().then(() => {
      const transcript = document.getElementById(`alfred-conversation-${chat.id}`);
      if (!transcript) return;
      if (added) transcript.scrollTop = transcript.scrollHeight;
      trackScroll(transcript);
    });
  });
</script>

<svelte:window onkeydown={escape} />

<div class="alfred-dock" class:open={alfred.isOpen} class:settings-open={alfred.view === 'settings'} aria-hidden={!alfred.isOpen} inert={!alfred.isOpen}>
<aside id="alfred-panel" class="alfred-panel" aria-label="Alfred assistant" bind:this={panel}>
  <header class="assistant-toolbar">
    <div class="assistant-identity">
      {#if alfred.view !== 'chat'}<Tooltip content="Back to chat" placement="bottom" class="alfred-back-tooltip"><button type="button" class="tool-button" aria-label="Back to chat" onclick={returnToChat}><Icon name="ArrowLeft" size={15} strokeWidth={1.6} /></button></Tooltip>{/if}
      <AlfredMark framed /><h2>Alfred</h2>
    </div>
    <div class="assistant-actions" role="group" aria-label="Alfred actions">
      {#if alfred.activeChat && alfred.view === 'chat'}
        <Tooltip content="Rename chat" placement="bottom" class="alfred-tool-tooltip"><button type="button" class="tool-button" aria-label="Rename chat" onclick={rename}><Icon name="Pencil" size={16} strokeWidth={1.6} /></button></Tooltip>
      {/if}
      <Tooltip content="Chat history" placement="bottom" class="alfred-tool-tooltip"><button type="button" class="tool-button" aria-label="Chat history" aria-pressed={alfred.view === 'history'} onclick={() => showView('history')}><Icon name="ClockAlt" size={16} strokeWidth={1.6} /></button></Tooltip>
      <Tooltip content="Alfred settings" placement="bottom" class="alfred-tool-tooltip"><button type="button" class="tool-button" aria-label="Alfred settings" aria-pressed={alfred.view === 'settings'} onclick={() => showView('settings')}><Icon name="SettingsAlt" size={16} strokeWidth={1.6} /></button></Tooltip>
      <Tooltip content="New chat" placement="bottom" class="alfred-tool-tooltip"><button type="button" class="tool-button" aria-label="New chat" onclick={newChat}><Icon name="Edit" size={16} strokeWidth={1.6} /></button></Tooltip>
    </div>
  </header>

  <div class="assistant-body">
    {#if alfred.view === 'chat' && alfred.activeChat}
      <div class="conversation-heading">
        {#if renaming}
          <form class="rename-form" onsubmit={saveTitle} novalidate>
            <div class="rename-controls"><TextInput id="alfred-chat-title" aria-label="Chat name" aria-describedby={titleError ? 'alfred-title-error' : undefined} error={Boolean(titleError)} size="sm" maxlength={100} bind:value={title} onValueChange={() => (titleError = '')} /><Button type="submit" variant="text" size="xs" aria-label="Save chat name"><Icon name="Check" size={15} /></Button><Button variant="text" size="xs" aria-label="Cancel rename" onclick={() => { renaming = false; void focusComposer(); }}><Icon name="Close" size={15} /></Button></div>
            {#if titleError}<InputError id="alfred-title-error">{titleError}</InputError>{/if}
          </form>
        {:else}<p title={alfred.activeChat.title}>{alfred.activeChat.title}</p>{/if}
      </div>
    {/if}
    <div class="assistant-content">
      {#if alfred.view === 'chat' && !alfred.activeChat}<AlfredWelcome onprompt={startPrompt} />{/if}
      {#each alfred.chats as chat (chat.id)}
        <!-- svelte-ignore a11y_no_noninteractive_tabindex (The scrollable transcript needs direct keyboard access.) -->
        <div id={`alfred-conversation-${chat.id}`} class="chat-transcript" role="region" aria-label="Chat messages" tabindex="0" onscroll={(event) => trackScroll(event.currentTarget)} hidden={alfred.view !== 'chat' || chat.id !== alfred.activeChatId}>
          <div class="chat-log" class:compact={alfred.settings.compactMessages} role="log" aria-label="Conversation with Alfred" aria-live="polite" aria-relevant="additions text">
            {#each chat.messages as message (message.id)}
              <div class="message" class:user-message={message.role === 'user'}>
                <p class="message-content"><span class="visually-hidden">{message.role === 'user' ? 'You' : 'Alfred'}: </span>{message.content}</p>
                {#if message.status === 'failed'}<div class="message-status"><span>Not sent</span><button type="button" onclick={() => alfred.retry(message.id)} disabled={alfred.isSending} aria-label="Retry message">Retry</button></div>
                {:else if message.status === 'pending'}<span class="message-status">Sending</span>{/if}
              </div>
            {/each}
          </div>
        </div>
      {/each}
      {#if alfred.view === 'chat' && awayFromLatest}
        <div class="latest-messages"><Button variant="outline" size="xs" leftIcon="ChevronDown" aria-label="Scroll to latest messages" aria-controls={`alfred-conversation-${alfred.activeChatId}`} onclick={goToLatest}>Latest messages</Button></div>
      {/if}
      <div class="assistant-auxiliary" hidden={alfred.view !== 'history'}><AlfredHistory {alfred} onselect={selectChat} /></div>
      <div class="assistant-auxiliary settings-view" hidden={alfred.view !== 'settings'}><AlfredPreferences {alfred} /></div>
    </div>
  </div>

  {#if alfred.view === 'chat'}
    <div class="composer-area">
      {#if alfred.activeChat?.error}<div class="chat-error"><Alert severity="error" icon={false}>{alfred.activeChat.error}</Alert></div>{/if}
      <AlfredComposer {alfred} />
    </div>
  {/if}
</aside>
</div>

<style>
  .alfred-dock { --alfred-width: clamp(380px, 32vw, 480px); position: relative; flex: 0 0 auto; width: 0; min-width: 0; overflow: clip; background: color-mix(in srgb, var(--bf-surface-ivory) 45%, var(--bf-warm-white)); visibility: hidden; pointer-events: none; transition: width 280ms cubic-bezier(.22, .75, .25, 1), visibility 0s linear 280ms; }
  .alfred-dock.settings-open { --alfred-width: min(660px, 52vw); }
  .alfred-dock.open { width: var(--alfred-width); visibility: visible; pointer-events: auto; transition: width 280ms cubic-bezier(.22, .75, .25, 1), visibility 0s; }
  .alfred-panel { position: absolute; inset: 8px 8px 8px auto; display: flex; flex-direction: column; width: calc(var(--alfred-width) - 16px); min-width: 0; min-height: 0; overflow: clip; border: 1px solid var(--bf-border-gray); border-radius: 16px; background: var(--bf-warm-white); color: var(--bf-graphite); box-shadow: 0 2px 8px color-mix(in srgb, var(--bf-graphite) 6%, transparent); opacity: 0; transform: translateX(16px); transition: width 280ms cubic-bezier(.22, .75, .25, 1), opacity 180ms ease, transform 280ms cubic-bezier(.22, .75, .25, 1); }
  .open .alfred-panel { opacity: 1; transform: translateX(0); }
  .assistant-identity { display: flex; align-items: center; gap: 8px; min-width: 0; }
  .assistant-identity :global(.alfred-back-tooltip) { display: flex; align-items: center; }
  .alfred-panel :global(.bf-input-shell) { border-color: var(--bf-border-gray); background: var(--bf-warm-white); }
  .alfred-panel :global(.bf-modal__surface) { border-color: var(--bf-border-gray); background: var(--bf-warm-white); }
  .alfred-panel :global(.bf-modal__body) { font-size: 13px; line-height: 1.7; }
  .alfred-panel :global(.bf-modal__header h2) { font-size: 17px; font-weight: 600; }
  .alfred-panel :global(.bf-button--text:hover:not(:disabled)) { background: var(--bf-surface-ivory); }
  .alfred-panel :global(.bf-input-shell:focus-within) { border-color: var(--bf-slate-gray); box-shadow: none; }
  .assistant-toolbar { display: flex; align-items: center; justify-content: space-between; flex: 0 0 36px; gap: 12px; height: 36px; padding: 0 8px 0 12px; border-bottom: 1px solid var(--bf-border-gray); background: var(--bf-warm-white); }
  .assistant-toolbar h2 { color: var(--bf-graphite); font-size: 14px; font-weight: 650; letter-spacing: -.2px; line-height: 1; }
  .assistant-actions { display: flex; align-items: center; gap: 3px; }
  .assistant-actions :global(.alfred-tool-tooltip) { display: flex; align-items: center; height: 28px; }
  .tool-button { display: grid; place-items: center; width: 28px; height: 28px; padding: 0; border: 0; border-radius: 5px; background: transparent; color: var(--bf-slate-gray); cursor: pointer; }
  .tool-button:hover { background: var(--bf-surface-ivory); color: var(--bf-graphite); }
  .tool-button[aria-pressed='true'] { background: color-mix(in srgb, var(--bf-signal-red) 6%, var(--bf-warm-white)); color: var(--bf-accent-text); }
  .tool-button:focus-visible { outline: 2px solid var(--bf-slate-gray); outline-offset: -1px; }
  .assistant-body { display: flex; flex-direction: column; flex: 1; min-height: 0; }
  .conversation-heading { flex: none; min-width: 0; padding: 10px 14px 2px; }
  .conversation-heading > p { overflow: hidden; color: var(--bf-slate-gray); font-size: 12px; text-overflow: ellipsis; white-space: nowrap; }
  .rename-controls { display: flex; align-items: center; gap: 4px; }
  .rename-controls :global(.bf-input-shell) { flex: 1; min-width: 0; }
  .assistant-content { position: relative; flex: 1; min-height: 0; }
  .chat-transcript, .assistant-auxiliary { position: absolute; inset: 0; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
  .chat-transcript[hidden], .assistant-auxiliary[hidden] { display: none; }
  .settings-view { overflow: hidden; }
  .chat-transcript:focus-visible { outline: 2px solid var(--bf-slate-gray); outline-offset: -2px; }
  .chat-log { display: flex; flex-direction: column; gap: 14px; padding: 16px 14px; }
  .chat-log.compact { gap: 10px; }
  .chat-log.compact .user-message .message-content { padding-block: 5px; }
  .message { display: flex; flex-direction: column; align-self: flex-start; gap: 3px; max-width: 100%; min-width: 0; }
  .message-content { font-size: 13px; line-height: 1.6; overflow-wrap: anywhere; white-space: pre-wrap; }
  .user-message { align-self: flex-end; align-items: flex-end; max-width: 92%; }
  .user-message .message-content { padding: 7px 11px; border: 1px solid color-mix(in srgb, var(--bf-border-gray) 65%, var(--bf-warm-white)); border-radius: 11px 11px 4px 11px; background: color-mix(in srgb, var(--bf-signal-red) 3%, var(--bf-warm-white)); }
  .message-status { display: flex; align-items: center; gap: 8px; padding-inline: 4px; color: var(--bf-slate-gray); font-size: 11px; }
  .message-status button { min-height: 24px; padding: 0 2px; border: 0; background: transparent; color: var(--bf-accent-text); font-size: inherit; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
  .latest-messages { position: absolute; right: 0; bottom: 8px; left: 0; display: flex; justify-content: center; pointer-events: none; }
  .latest-messages :global(.bf-button) { border-color: var(--bf-border-gray); border-radius: 16px; background: var(--bf-warm-white); color: var(--bf-graphite); box-shadow: 0 2px 8px color-mix(in srgb, var(--bf-graphite) 8%, transparent); pointer-events: auto; }
  .latest-messages :global(.bf-button:hover) { background: var(--bf-surface-ivory); }
  .composer-area { flex: none; padding: 10px 12px 12px; }
  .chat-error { margin: 0 0 10px; font-size: 12px; }
  .chat-error :global(.bf-alert) { padding: 8px 10px; border-radius: 8px; font-size: 12px; line-height: 1.5; }
  .visually-hidden { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  @media (max-width: 900px) {
    .alfred-dock, .alfred-dock.open { position: absolute; z-index: 10; inset: 0; width: 100%; transform: translateX(100%); transition: transform 280ms cubic-bezier(.22, .75, .25, 1), visibility 0s linear 280ms; }
    .alfred-dock.open { transform: translateX(0); transition: transform 280ms cubic-bezier(.22, .75, .25, 1), visibility 0s; }
    .alfred-panel { inset: 6px; width: auto; border-radius: 14px; transform: none; }
  }
  @media (max-width: 800px) { .alfred-panel :global(.bf-input) { font-size: 16px; } }
</style>
