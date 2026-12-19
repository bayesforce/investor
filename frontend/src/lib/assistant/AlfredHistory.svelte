<script lang="ts">
  import { tick } from 'svelte';
  import { Button, Icon, Modal, SearchInput, Tooltip } from '@bayesforce/ui';
  import type { Alfred } from './alfred.svelte.ts';

  let { alfred, onselect }: { alfred: Alfred; onselect: (id: string) => void } = $props();
  let root: HTMLElement;
  let query = $state('');
  let pendingDelete = $state<string | null>(null);
  let confirmOpen = $state(false);
  let announcement = $state('');
  let chats = $derived([...alfred.chats].sort((a, b) => b.updatedAt - a.updatedAt).filter((chat) => chat.title.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())));
  let deletingChat = $derived(alfred.chats.find((chat) => chat.id === pendingDelete));
  const date = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' });

  function askDelete(id: string) {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    pendingDelete = id;
    confirmOpen = true;
  }

  async function focusHistory() {
    await tick();
    root?.querySelector<HTMLElement>('input, h2')?.focus({ preventScroll: true });
  }

  async function remove() {
    confirmOpen = false;
    await tick();
    if (pendingDelete === 'all') { alfred.clearHistory(); query = ''; announcement = 'Chat history cleared.'; }
    else if (pendingDelete) { alfred.deleteChat(pendingDelete); announcement = 'Conversation deleted.'; }
    pendingDelete = null;
    void focusHistory();
  }
</script>

<section class="chat-history" aria-labelledby="alfred-history-heading" bind:this={root}>
  <header class="history-header">
    <div><h2 id="alfred-history-heading" tabindex="-1">Chat history</h2><p>{alfred.chats.length} {alfred.chats.length === 1 ? 'conversation' : 'conversations'}</p></div>
    {#if alfred.chats.length}<Tooltip content="Clear chat history" placement="bottom" class="history-action-tooltip"><button type="button" class="history-icon" aria-label="Clear chat history" onclick={() => askDelete('all')}><Icon name="Trash" size={16} strokeWidth={1.6} /></button></Tooltip>{/if}
  </header>
  {#if alfred.chats.length}
    <SearchInput aria-label="Search conversations" placeholder="Search conversations" bind:value={query} size="sm" />
    <div class="history-list">
      {#each chats as chat (chat.id)}
        <div class="history-entry" class:current={chat.id === alfred.activeChatId}>
          <button type="button" class="history-chat" aria-current={chat.id === alfred.activeChatId ? 'true' : undefined} onclick={() => onselect(chat.id)}>
            <span class="chat-title">{chat.title}</span><span class="chat-metadata"><time datetime={new Date(chat.updatedAt).toISOString()}>{date.format(chat.updatedAt)}</time><span>{chat.messages.length} {chat.messages.length === 1 ? 'message' : 'messages'}</span></span>
          </button>
          <Tooltip content="Delete conversation" placement="left" class="history-delete-tooltip"><button type="button" class="history-icon delete-chat" aria-label={`Delete ${chat.title}`} onclick={() => askDelete(chat.id)}><Icon name="Trash" size={15} strokeWidth={1.6} /></button></Tooltip>
        </div>
      {:else}<div class="history-empty"><Icon name="Search" size={22} strokeWidth={1.4} /><h3>No matching conversations</h3><p>Try a different chat name.</p></div>{/each}
    </div>
  {:else}<div class="history-empty"><Icon name="Chat" size={24} strokeWidth={1.4} /><h3>No conversations yet</h3><p>Your conversations will appear here.</p></div>{/if}
  <p class="history-announcement" role="status">{announcement}</p>
</section>

<Modal bind:open={confirmOpen} title={pendingDelete === 'all' ? 'Clear chat history?' : 'Delete conversation?'} size="sm" class="alfred-confirm" onClose={() => { void focusHistory(); }}>
  <p>{pendingDelete === 'all' ? 'Delete all conversations and their drafts from this session? This cannot be undone.' : `Delete “${deletingChat?.title ?? ''}” and its draft? This cannot be undone.`}</p>
  {#snippet footer()}<Button variant="text" size="sm" onclick={() => (confirmOpen = false)}>Cancel</Button><Button variant="accent" size="sm" onclick={remove}>{pendingDelete === 'all' ? 'Clear history' : 'Delete conversation'}</Button>{/snippet}
</Modal>

<style>
  .chat-history { padding: 20px 16px; }
  .history-header { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 18px; }
  h2 { font-size: 16px; font-weight: 600; }
  .history-header p { margin-top: 3px; color: var(--bf-slate-gray); font-size: 12px; }
  .history-header :global(.history-action-tooltip), .history-entry :global(.history-delete-tooltip) { display: flex; align-items: center; flex: none; }
  .history-list { display: grid; gap: 4px; margin-top: 14px; }
  .history-entry { display: flex; align-items: center; gap: 6px; padding-right: 8px; border: 1px solid transparent; border-radius: 7px; }
  .history-entry:hover, .history-entry:focus-within { background: color-mix(in srgb, var(--bf-surface-ivory) 55%, var(--bf-warm-white)); }
  .history-entry.current { border-color: var(--bf-border-gray); background: color-mix(in srgb, var(--bf-signal-red) 3%, var(--bf-warm-white)); box-shadow: inset 2px 0 0 var(--bf-signal-red); }
  .history-chat { display: flex; flex-direction: column; gap: 5px; flex: 1; min-width: 0; padding: 11px 10px; border: 0; border-radius: 6px; background: transparent; color: var(--bf-graphite); text-align: left; cursor: pointer; }
  .chat-title { width: 100%; overflow: hidden; font-size: 13px; font-weight: 500; text-overflow: ellipsis; white-space: nowrap; }
  .current .chat-title { color: var(--bf-graphite); }
  .chat-metadata { display: flex; gap: 10px; color: var(--bf-slate-gray); font-size: 11px; }
  .history-icon { display: grid; place-items: center; width: 28px; height: 28px; padding: 0; border: 0; border-radius: 5px; background: transparent; color: var(--bf-slate-gray); cursor: pointer; }
  .history-icon:hover { background: var(--bf-surface-ivory); color: var(--bf-accent-text); }
  .delete-chat { opacity: 0; }
  .history-entry:hover .delete-chat, .history-entry:focus-within .delete-chat, .history-entry.current .delete-chat { opacity: 1; }
  .history-icon:focus-visible, .history-chat:focus-visible { outline: 2px solid var(--bf-slate-gray); outline-offset: -2px; }
  .history-empty { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 44px 12px; color: var(--bf-slate-gray); text-align: center; }
  .history-empty :global(.bf-icon) { margin-bottom: 4px; }
  h3 { color: var(--bf-graphite); font-size: 13px; font-weight: 500; }
  .history-empty p { font-size: 12px; }
  .history-announcement { margin-top: 14px; color: var(--bf-slate-gray); font-size: 11px; }
  @media (hover: none) { .delete-chat { opacity: 1; } }
</style>
