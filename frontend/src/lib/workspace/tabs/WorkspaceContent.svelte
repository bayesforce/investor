<script lang="ts">
  import { tick } from 'svelte';
  import { beforeNavigate, goto } from '$app/navigation';
  import { page } from '$app/state';
  import { Alert, Button, Modal } from '@bayesforce/ui';
  import { getWorkspaceSection, workspaceNavigation } from '../navigation';
  import { panelElementId, tabElementId, tabTitle, type WorkspaceTab } from './tabDefinitions';
  import { useWorkspaceTabs } from './workspaceTabs.svelte.ts';
  import WorkspaceTabStrip from './WorkspaceTabStrip.svelte';
  import WorkspacePanel from './WorkspacePanel.svelte';

  const workspace = useWorkspaceTabs();
  let section = $derived(getWorkspaceSection(page.url.pathname) ?? 'markets');
  let home = $derived(workspaceNavigation.find(item => item.id === section)!);
  let navigationError = $state('');
  let pendingClose = $state<string[]>([]);
  let pendingLeave = $state<string | null>(null);
  let confirmOpen = $state(false);
  let busy = $state(false);
  let confirmError = $state('');
  let allowLeave = false;
  let dirtyTabs = $derived(workspace.tabs.filter(tab => tab.dirty && (pendingLeave !== null || pendingClose.includes(tab.id))));
  let canSaveAll = $derived(dirtyTabs.length > 0 && dirtyTabs.every(tab => workspace.canSave(tab.id)));

  $effect(() => {
    if (!workspace.hasDirtyTabs) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  });

  beforeNavigate(navigation => {
    if (allowLeave || !workspace.hasDirtyTabs || navigation.willUnload || (navigation.to && getWorkspaceSection(navigation.to.url.pathname))) return;
    navigation.cancel();
    if (!navigation.to) return;
    pendingLeave = navigation.to.url.href;
    pendingClose = [];
    confirmError = '';
    confirmOpen = true;
  });

  async function focusActive() {
    await tick();
    const id = workspace.activeId;
    document.getElementById(id ? tabElementId(id) : 'open-workspace')?.focus({ preventScroll: true });
  }

  async function selectTab(tab: WorkspaceTab, keepOpen = false) {
    navigationError = '';
    try {
      await goto(tab.href, { reset: false });
      if (page.url.pathname === tab.href) {
        workspace.activate(tab.id);
        if (keepOpen) workspace.keepOpen(tab.id);
      }
    } catch {
      navigationError = `Could not open ${tabTitle(tab)}. Please try again.`;
    }
  }

  async function closeCleanTabs(ids: string[]) {
    const next = workspace.nextAfterClosing(ids);
    // Navigate first so a failed navigation leaves every tab and document mounted.
    if (ids.includes(workspace.activeId ?? '') && next) await goto(next.href, { replace: true, reset: false });
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    workspace.close(ids);
    await focusActive();
  }

  async function requestClose(ids: string[]) {
    const closing = workspace.tabs.filter(tab => ids.includes(tab.id) && !tab.pinned);
    if (!closing.length) return;
    navigationError = '';
    if (closing.some(tab => tab.dirty)) {
      pendingClose = closing.map(tab => tab.id);
      pendingLeave = null;
      confirmError = '';
      confirmOpen = true;
      return;
    }
    try { await closeCleanTabs(closing.map(tab => tab.id)); }
    catch { navigationError = 'Could not close the selected tabs. Your workspaces are still open.'; }
  }

  async function confirmClose(save: boolean) {
    if (busy) return;
    busy = true;
    confirmError = '';
    try {
      for (const tab of dirtyTabs) {
        if (save) await workspace.saveDocument(tab.id);
        else await workspace.discardDocument(tab.id);
      }
      if (pendingLeave) {
        allowLeave = true;
        try { await goto(pendingLeave); }
        finally { allowLeave = false; }
      } else await closeCleanTabs(pendingClose);
      confirmOpen = false;
      pendingClose = [];
      pendingLeave = null;
    } catch (error) {
      confirmError = error instanceof Error ? error.message : 'The operation failed. Your tabs remain open.';
    } finally { busy = false; }
  }

  async function cancelClose() {
    if (busy) return;
    confirmOpen = false;
    pendingClose = [];
    pendingLeave = null;
    confirmError = '';
    await focusActive();
  }

  async function reopenClosed() {
    const previousId = workspace.activeId;
    const reopened = workspace.reopenClosed();
    if (!reopened) return;
    try {
      await goto(reopened.href, { reset: false });
      await focusActive();
    } catch {
      if (previousId) workspace.activate(previousId);
      navigationError = 'The tab was restored, but could not be displayed. Select it to try again.';
    }
  }

  async function openHome() {
    navigationError = '';
    try {
      await goto(home.href, { reset: false });
      workspace.openRoute(home.href);
      await focusActive();
    } catch { navigationError = `Could not open ${home.label}. Please try again.`; }
  }
</script>

<WorkspaceTabStrip onselect={selectTab} onclose={requestClose} onreopen={reopenClosed} />
{#if navigationError}<div class="workspace-error"><Alert severity="error">{navigationError}</Alert></div>{/if}
{#if workspace.persistenceError}<div class="workspace-error"><Alert severity="warning" action="Retry" onAction={() => workspace.persistPins()}>{workspace.persistenceError}</Alert></div>{/if}
<div class="workspace-panels">
  {#each workspace.tabs as tab (tab.id)}
    <div id={panelElementId(tab.id)} class="workspace-panel" role="tabpanel" aria-labelledby={tabElementId(tab.id)} tabindex="0" hidden={tab.id !== workspace.activeId}><WorkspacePanel {tab} /></div>
  {/each}
  {#if !workspace.activeId}
    <div class="empty-workspace"><p>No open tabs</p><Button id="open-workspace" variant="secondary" size="sm" onclick={openHome}>Open Overview</Button></div>
  {/if}
</div>

<Modal bind:open={confirmOpen} title={pendingLeave ? 'Leave with unsaved changes?' : 'Close with unsaved changes?'} description="Pinning keeps a tab available. It does not save its document." size="sm" closeOnBackdrop={!busy} onClose={() => { if (!busy) void cancelClose(); else confirmOpen = true; }}>
  <div class="unsaved-content" aria-busy={busy}>
    <p>{dirtyTabs.length === 1 ? 'This workspace has unsaved changes:' : 'These workspaces have unsaved changes:'}</p>
    <ul>{#each dirtyTabs as tab (tab.id)}<li>{tabTitle(tab)}<span>{workspaceNavigation.find(item => item.id === tab.section)?.label}</span></li>{/each}</ul>
    {#if !canSaveAll}<p class="unsaved-note">Keep these tabs open to retain your changes, or discard the changes to continue.</p>{/if}
    {#if confirmError}<Alert severity="error">{confirmError}</Alert>{/if}
  </div>
  {#snippet footer()}
    <Button variant="text" size="sm" disabled={busy} onclick={cancelClose}>Keep open</Button>
    <Button variant="secondary" size="sm" disabled={busy} onclick={() => confirmClose(false)}>Discard changes</Button>
    {#if canSaveAll}<Button variant="accent" size="sm" disabled={busy} onclick={() => confirmClose(true)}>{busy ? 'Saving…' : pendingLeave ? 'Save & leave' : 'Save & close'}</Button>{/if}
  {/snippet}
</Modal>

<style>
  .workspace-panels { position: relative; flex: 1; min-width: 0; min-height: 0; }
  .workspace-panel { position: absolute; inset: 0; overflow: auto; background: var(--bf-warm-white); }
  .workspace-panel[hidden] { display: none; }
  .workspace-panel:focus-visible { outline: 2px solid var(--bf-slate-gray); outline-offset: -2px; }
  .workspace-error { padding: 8px 12px; }
  .empty-workspace { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; height: 100%; padding: 24px; }
  .empty-workspace p { color: var(--bf-slate-gray); font-size: 13px; }
  .unsaved-content { display: grid; gap: 12px; font-size: 13px; }
  .unsaved-content ul { display: grid; gap: 6px; max-height: 200px; overflow-y: auto; margin: 0; padding-left: 18px; }
  .unsaved-content li span { margin-left: 8px; color: var(--bf-slate-gray); font-size: 12px; }
  .unsaved-note { color: var(--bf-slate-gray); }
</style>
