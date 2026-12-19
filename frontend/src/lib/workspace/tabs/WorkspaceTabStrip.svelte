<script lang="ts">
  import { tick } from 'svelte';
  import { Dropdown, Icon, Tooltip, type DropdownMenuItem } from '@bayesforce/ui';
  import { CircleSmallIcon, MoreHorizontalIcon } from '@hugeicons/core-free-icons';
  import { tabElementId, panelElementId, tabTitle, type WorkspaceTab } from './tabDefinitions';
  import { tabContext, tabIcon, tabLabel } from './tabPresentation';
  import { useWorkspaceTabs } from './workspaceTabs.svelte.ts';

  let { onselect, onclose, onreopen }: {
    onselect: (tab: WorkspaceTab, keepOpen?: boolean) => Promise<void>;
    onclose: (ids: string[]) => Promise<void>;
    onreopen: () => Promise<void>;
  } = $props();

  const workspace = useWorkspaceTabs();
  let viewport: HTMLDivElement;
  let content: HTMLDivElement;
  let canScrollLeft = $state(false);
  let canScrollRight = $state(false);
  let draggingId = $state<string | null>(null);
  let dropTarget = $state<string | null>(null);
  let dropAfter = $state(false);
  let announcement = $state('');
  let editingId = $state<string | null>(null);
  let renameValue = $state('');
  let renameInput = $state<HTMLInputElement>();
  let menuOpen = $state(false);

  function measureOverflow() {
    if (!viewport) return;
    canScrollLeft = viewport.scrollLeft > 1;
    canScrollRight = viewport.scrollLeft + viewport.clientWidth < viewport.scrollWidth - 1;
  }
  $effect(() => {
    if (!viewport || !content) return;
    const observer = new ResizeObserver(() => {
      measureOverflow();
      if (workspace.activeId) revealTab(workspace.activeId);
    });
    observer.observe(viewport);
    observer.observe(content);
    return () => observer.disconnect();
  });
  $effect(() => {
    const activeId = workspace.activeId;
    const length = workspace.tabs.length;
    if (activeId && length) void tick().then(() => revealTab(activeId));
  });

  function revealTab(id: string) {
    const item = document.getElementById(tabElementId(id))?.closest<HTMLElement>('[data-tab-id]');
    if (!item || !viewport) return;
    const bounds = item.getBoundingClientRect();
    const visible = viewport.getBoundingClientRect();
    if (bounds.left < visible.left) viewport.scrollLeft -= visible.left - bounds.left;
    else if (bounds.right > visible.right) viewport.scrollLeft += bounds.right - visible.right;
    measureOverflow();
  }
  function blurControl() { if (document.activeElement instanceof HTMLElement) document.activeElement.blur(); }
  function contextMenu(event: MouseEvent, tab: WorkspaceTab) {
    event.preventDefault();
    // Delegate to the sibling action's shared menu so tabs keep their panel ARIA controls.
    document.getElementById(`${tabElementId(tab.id)}-menu`)?.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: event.clientX, clientY: event.clientY }));
  }
  async function focusTab(id = workspace.activeId) {
    await tick();
    if (id) document.getElementById(tabElementId(id))?.focus({ preventScroll: true });
  }
  async function rename(tab: WorkspaceTab) {
    blurControl();
    workspace.keepOpen(tab.id);
    await onselect(tab);
    editingId = tab.id;
    renameValue = tabTitle(tab);
    await tick();
    revealTab(tab.id);
    renameInput?.focus();
    renameInput?.select();
  }
  async function finishRename(cancel = false, refocus = true) {
    const id = editingId;
    if (!id) return;
    editingId = null;
    if (!cancel && !workspace.rename(id, renameValue)) announcement = 'Tab name unchanged. Enter a name to rename the tab.';
    if (refocus) await focusTab(id);
  }
  function menuItems(tab: WorkspaceTab): DropdownMenuItem[] {
    const index = workspace.tabs.findIndex(item => item.id === tab.id);
    return [
      { key: 'keep', label: 'Keep open', icon: 'Bookmark', disabled: !tab.preview },
      { key: 'pin', label: tab.pinned ? 'Unpin tab' : 'Pin tab', icon: 'Pin' },
      { key: 'rename', label: 'Rename tab', icon: 'Edit', shortcut: 'F2' },
      { key: 'reset-name', label: 'Reset tab name', disabled: !tab.customTitle },
      { key: 'separator', type: 'divider' },
      { key: 'close', label: 'Close tab', icon: 'Close', shortcut: 'Del', disabled: tab.pinned },
      { key: 'close-others', label: 'Close other unpinned tabs', disabled: !workspace.tabs.some(item => item.id !== tab.id && !item.pinned) },
      { key: 'close-right', label: 'Close unpinned tabs to the right', disabled: !workspace.tabs.slice(index + 1).some(item => !item.pinned) }
    ];
  }
  let stripItems = $derived<DropdownMenuItem[]>([
    ...(workspace.activeTab ? menuItems(workspace.activeTab) : []),
    ...(workspace.tabs.length ? [{ key: 'all-separator', type: 'divider' as const }] : []),
    { key: 'close-all', label: 'Close unpinned tabs', icon: 'Close', disabled: !workspace.tabs.some(tab => !tab.pinned) },
    { key: 'reopen', label: 'Reopen closed tab', icon: 'Undo', disabled: !workspace.recentlyClosed.length },
    { key: 'open-tabs', label: 'Open tabs', icon: 'LayoutList', disabled: !workspace.tabs.length, children: workspace.tabs.map(tab => ({ key: `activate:${tab.id}`, label: `${tabLabel(tab, workspace.tabs)}${tab.pinned ? ' (pinned)' : ''}${tab.dirty ? ' (unsaved)' : ''}` })) }
  ]);

  async function action(key: string, tab = workspace.activeTab) {
    blurControl();
    // Let the shared menu close before moving focus or removing its trigger.
    await tick();
    if (key.startsWith('activate:')) {
      const target = workspace.tabs.find(item => item.id === key.slice(9));
      if (target) await onselect(target, true);
    } else if (key === 'reopen') await onreopen();
    else if (key === 'close-all') { await onclose(workspace.tabs.filter(item => !item.pinned).map(item => item.id)); return; }
    else if (tab) {
      if (key === 'rename') { await rename(tab); return; }
      if (key === 'pin') { workspace.togglePin(tab.id); announcement = `${tabTitle(tab)} ${tab.pinned ? 'pinned' : 'unpinned'}.`; }
      if (key === 'keep') workspace.keepOpen(tab.id);
      if (key === 'reset-name') workspace.rename(tab.id, tab.title);
      if (key === 'close') { await close(tab); return; }
      if (key === 'close-others') { await onclose(workspace.tabs.filter(item => item.id !== tab.id && !item.pinned).map(item => item.id)); return; }
      if (key === 'close-right') { await onclose(workspace.tabs.slice(workspace.tabs.findIndex(item => item.id === tab.id) + 1).filter(item => !item.pinned).map(item => item.id)); return; }
    }
    await focusTab();
  }
  async function close(tab: WorkspaceTab) {
    if (tab.pinned) { announcement = `Unpin ${tabTitle(tab)} before closing it.`; return; }
    blurControl();
    await onclose([tab.id]);
  }
  async function handleKey(event: KeyboardEvent, tab: WorkspaceTab) {
    const index = workspace.tabs.findIndex(item => item.id === tab.id);
    if (event.altKey && event.shiftKey && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
      workspace.moveBy(tab.id, event.key === 'ArrowLeft' ? -1 : 1);
      announcement = `${tabTitle(tab)}, position ${workspace.tabs.findIndex(item => item.id === tab.id) + 1} of ${workspace.tabs.length}`;
      await focusTab(tab.id);
      revealTab(tab.id);
      return;
    }
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'F2') { event.preventDefault(); await rename(tab); return; }
    if (event.key === 'Delete') { event.preventDefault(); await close(tab); return; }
    let next: WorkspaceTab | undefined;
    if (event.key === 'ArrowRight') next = workspace.tabs[(index + 1) % workspace.tabs.length];
    else if (event.key === 'ArrowLeft') next = workspace.tabs[(index - 1 + workspace.tabs.length) % workspace.tabs.length];
    else if (event.key === 'Home') next = workspace.tabs[0];
    else if (event.key === 'End') next = workspace.tabs.at(-1);
    if (!next) return;
    event.preventDefault();
    await onselect(next);
    await focusTab(next.id);
  }
  function dragStart(event: DragEvent, tab: WorkspaceTab) {
    if (!event.dataTransfer || editingId) { event.preventDefault(); return; }
    draggingId = tab.id;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', tab.id);
  }
  function dragOver(event: DragEvent, tab: WorkspaceTab) {
    const dragging = workspace.tabs.find(item => item.id === draggingId);
    if (!dragging || dragging.pinned !== tab.pinned || !event.dataTransfer) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    const bounds = (event.currentTarget as HTMLElement).getBoundingClientRect();
    dropTarget = tab.id;
    dropAfter = event.clientX > bounds.left + bounds.width / 2;
    const visible = viewport.getBoundingClientRect();
    if (event.clientX < visible.left + 32) viewport.scrollLeft -= 24;
    if (event.clientX > visible.right - 32) viewport.scrollLeft += 24;
  }
  function endDrag() { draggingId = null; dropTarget = null; }
  function drop(event: DragEvent, tab: WorkspaceTab) {
    if (!draggingId) return;
    event.preventDefault();
    workspace.reorder(draggingId, tab.id, dropAfter);
    endDrag();
  }
</script>

<div class="tab-strip" aria-label="Open workspaces">
  <div class="tab-viewport" bind:this={viewport} onscroll={measureOverflow}>
    <div class="tab-columns" style={`--tab-count: ${Math.max(1, workspace.tabs.length)}`} bind:this={content}>
      <div class="tab-list" role="tablist" aria-label="Workspace tabs" aria-describedby="workspace-tab-instructions">
        {#each workspace.tabs as tab (tab.id)}
          <div class="tab-shell" class:active={tab.id === workspace.activeId} class:preview={tab.preview} class:pinned={tab.pinned} class:pin-boundary={tab.pinned && !workspace.tabs[workspace.tabs.indexOf(tab) + 1]?.pinned} class:dragging={draggingId === tab.id} class:drop-before={dropTarget === tab.id && !dropAfter && draggingId !== tab.id} class:drop-after={dropTarget === tab.id && dropAfter && draggingId !== tab.id} role="presentation" data-tab-id={tab.id}>
            <Tooltip content={`${tabLabel(tab, workspace.tabs)}${tab.preview ? ' · Preview. Click to keep open.' : ''}${tab.pinned ? ' · Pinned in this browser' : ''}`} placement="bottom" disabled={draggingId !== null || editingId === tab.id} class="tab-label-tooltip">
                <button id={tabElementId(tab.id)} class="workspace-tab" type="button" role="tab" aria-selected={tab.id === workspace.activeId} aria-controls={panelElementId(tab.id)} aria-label={tabLabel(tab, workspace.tabs)} aria-describedby={`${tabElementId(tab.id)}-state`} tabindex={tab.id === workspace.activeId ? 0 : -1} draggable={editingId !== tab.id} onclick={event => { if (event.detail < 2) void onselect(tab, true); }} ondblclick={() => rename(tab)} oncontextmenu={event => contextMenu(event, tab)} onkeydown={event => handleKey(event, tab)} onauxclick={event => { if (event.button === 1) { event.preventDefault(); void close(tab); } }} onmousedown={event => { if (event.button === 1) event.preventDefault(); }} ondragstart={event => dragStart(event, tab)} ondragover={event => dragOver(event, tab)} ondrop={event => drop(event, tab)} ondragend={endDrag}>
                  <Icon icon={tabIcon(tab)} size={15} strokeWidth={1.65} />
                  <span class="tab-title" class:editing={editingId === tab.id}>{tabTitle(tab)}</span>
                  {#if tabContext(tab, workspace.tabs)}<span class="tab-section">{tabContext(tab, workspace.tabs)}</span>{/if}
                </button>
            </Tooltip>
            <span class="visually-hidden" id={`${tabElementId(tab.id)}-state`}>{tab.pinned ? 'Pinned. ' : tab.preview ? 'Preview. ' : 'Kept open for this session. '}{tab.dirty ? 'Unsaved changes.' : ''}</span>
          </div>
        {/each}
      </div>
      <!-- Sibling grid layers keep action buttons and rename inputs out of the tablist. -->
      <div class="tab-controls">
        {#each workspace.tabs as tab (tab.id)}
          <div class="tab-control-slot" class:active={tab.id === workspace.activeId} class:pinned={tab.pinned} data-tab-id={tab.id}>
            {#if editingId === tab.id}
              <input class="tab-rename" aria-label="Tab name" maxlength="80" bind:value={renameValue} bind:this={renameInput} onkeydown={event => { event.stopPropagation(); if (event.key === 'Enter' || event.key === 'Escape') { event.preventDefault(); void finishRename(event.key === 'Escape'); } }} onblur={() => { void finishRename(false, false); }} />
            {/if}
            {#if tab.dirty}<Tooltip content="Unsaved changes" placement="bottom" class="tab-dirty-tooltip"><span class="dirty-indicator"><Icon icon={CircleSmallIcon} size={12} /></span></Tooltip>{/if}
            <Tooltip content={tab.pinned ? 'Unpin tab' : 'Pin tab'} placement="bottom" class="tab-action-tooltip" disabled={draggingId !== null}>
              <Dropdown trigger="contextMenu" items={menuItems(tab)} onSelect={item => { void action(String(item.key), tab); }} classNames={{ root: 'tab-context-trigger', overlay: 'workspace-tab-menu' }}>
                <button type="button" id={`${tabElementId(tab.id)}-menu`} class="tab-action pin-tab" aria-label={`${tab.pinned ? 'Unpin' : 'Pin'} ${tabLabel(tab, workspace.tabs)}`} tabindex="-1" onclick={() => action('pin', tab)}><Icon name="Pin" size={13} strokeWidth={1.7} /></button>
              </Dropdown>
            </Tooltip>
            {#if !tab.pinned}<Tooltip content={`Close ${tabTitle(tab)}`} placement="bottom" class="tab-action-tooltip" disabled={draggingId !== null}><button type="button" class="tab-action close-tab" aria-label={`Close ${tabLabel(tab, workspace.tabs)}`} tabindex="-1" onclick={() => close(tab)}><Icon name="Close" size={13} strokeWidth={1.75} /></button></Tooltip>{/if}
          </div>
        {/each}
      </div>
    </div>
  </div>
  <div class="strip-tools">
    {#if canScrollLeft || canScrollRight}
      <Tooltip content="Scroll tabs left" placement="bottom"><button type="button" class="tab-action" aria-label="Scroll tabs left" disabled={!canScrollLeft} onclick={() => viewport.scrollBy({ left: -Math.max(160, viewport.clientWidth * .65) })}><Icon name="ChevronLeft" size={15} /></button></Tooltip>
      <Tooltip content="Scroll tabs right" placement="bottom"><button type="button" class="tab-action" aria-label="Scroll tabs right" disabled={!canScrollRight} onclick={() => viewport.scrollBy({ left: Math.max(160, viewport.clientWidth * .65) })}><Icon name="ChevronRight" size={15} /></button></Tooltip>
    {/if}
    <Tooltip content="Tab actions" placement="bottom" disabled={menuOpen}>
      <Dropdown items={stripItems} bind:open={menuOpen} placement="bottomRight" onSelect={item => { void action(String(item.key)); }} classNames={{ overlay: 'workspace-tab-menu' }}>
        <button type="button" class="tab-action strip-menu" aria-label="Tab actions" aria-expanded={menuOpen}><Icon icon={MoreHorizontalIcon} size={17} /></button>
      </Dropdown>
    </Tooltip>
  </div>
</div>
<p class="visually-hidden" id="workspace-tab-instructions">Click a preview tab to keep it open. Double-click or press F2 to rename. Use Left and Right to switch tabs, Delete to close, and Alt Shift Left or Right to reorder. Right-click for tab actions. Pinned tabs must be unpinned before closing.</p>
<span class="visually-hidden" role="status">{announcement}</span>

<style>
  .tab-strip { display: flex; flex: 0 0 32px; min-width: 0; height: 32px; background: color-mix(in srgb, var(--bf-surface-ivory) 52%, var(--bf-warm-white)); box-shadow: inset 0 -1px var(--bf-border-gray); }
  .tab-viewport { flex: 1; min-width: 0; overflow-x: auto; overflow-y: hidden; scrollbar-width: none; }
  .tab-viewport::-webkit-scrollbar { display: none; }
  .tab-columns { display: grid; grid-template-columns: repeat(var(--tab-count), max-content); width: max-content; min-width: 100%; height: 32px; }
  .tab-list, .tab-controls { display: grid; grid-template-columns: subgrid; grid-column: 1 / -1; grid-row: 1; height: 32px; }
  .tab-list { z-index: 0; }
  .tab-controls { z-index: 1; pointer-events: none; }
  .tab-shell { position: relative; display: flex; align-items: center; height: 32px; border-right: 1px solid var(--bf-border-gray); box-shadow: inset 0 -1px var(--bf-border-gray); color: var(--bf-slate-gray); }
  .tab-shell:hover { background: color-mix(in srgb, var(--bf-surface-ivory) 75%, var(--bf-warm-white)); color: var(--bf-graphite); }
  .tab-shell.active { background: var(--bf-warm-white); box-shadow: inset 0 2px var(--bf-graphite); color: var(--bf-graphite); }
  .tab-shell.pin-boundary { border-right-color: var(--bf-slate-gray); }
  .tab-shell :global(.tab-label-tooltip), .tab-control-slot :global(.tab-context-trigger) { display: flex; min-width: 0; }
  .workspace-tab { display: flex; align-items: center; gap: 7px; min-width: 110px; max-width: 350px; height: 32px; padding: 0 76px 0 12px; border: 0; background: transparent; color: inherit; font-size: 12px; font-weight: 450; line-height: 1; white-space: nowrap; cursor: pointer; user-select: none; }
  .pinned .workspace-tab { padding-right: 52px; }
  /* Keep italic glyph overhang inside the ellipsis clipping box. */
  .tab-title { min-width: 28px; padding-inline: 1px 3px; overflow: hidden; text-overflow: ellipsis; }
  .tab-title.editing { visibility: hidden; }
  .preview .tab-title { font-style: italic; font-synthesis: style; }
  .tab-section { padding-left: 7px; border-left: 1px solid var(--bf-border-gray); color: var(--bf-slate-gray); font-size: 11px; }
  .workspace-tab :global(.bf-icon) { flex: none; }
  .active .workspace-tab { font-weight: 550; }
  .tab-control-slot { position: relative; display: flex; justify-content: flex-end; align-items: center; padding-right: 4px; }
  .tab-control-slot :global(.tab-action-tooltip) { display: flex; align-items: center; width: 24px; height: 32px; pointer-events: auto; }
  .tab-action { display: grid; place-items: center; flex: none; width: 24px; height: 24px; padding: 0; border: 0; border-radius: 4px; background: transparent; color: var(--bf-slate-gray); cursor: pointer; }
  .pin-tab { opacity: 0; }
  .active .pin-tab, .pinned .pin-tab, .tab-control-slot:hover .pin-tab, .pin-tab:focus-visible { opacity: 1; }
  .pinned .pin-tab { color: var(--bf-graphite); }
  .close-tab { opacity: .6; }
  .active .close-tab, .close-tab:hover, .close-tab:focus-visible { opacity: 1; }
  .tab-action:hover:not(:disabled) { background: var(--bf-surface-ivory); color: var(--bf-graphite); }
  .workspace-tab:focus-visible { outline: 2px solid var(--bf-slate-gray); outline-offset: -3px; }
  .tab-action:focus-visible { outline: 2px solid var(--bf-slate-gray); outline-offset: 0; }
  .tab-action:disabled { opacity: .3; cursor: default; }
  .dirty-indicator { display: grid; place-items: center; width: 16px; color: var(--bf-graphite); }
  .dirty-indicator :global(circle) { fill: currentColor; }
  .tab-control-slot :global(.tab-dirty-tooltip) { display: flex; pointer-events: auto; }
  .tab-rename { position: absolute; z-index: 2; left: 32px; right: 53px; width: calc(100% - 85px); min-width: 24px; height: 24px; padding: 0 4px; border: 1px solid var(--bf-slate-gray); border-radius: 3px; outline: none; background: var(--bf-warm-white); color: var(--bf-graphite); font-size: 12px; pointer-events: auto; }
  .pinned .tab-rename { right: 29px; width: calc(100% - 61px); }
  .strip-tools { display: flex; align-items: center; flex: none; gap: 1px; padding-inline: 4px; border-left: 1px solid var(--bf-border-gray); }
  .strip-tools :global(.bf-tooltip-trigger), .strip-tools :global(.bf-dropdown__trigger) { display: flex; align-items: center; }
  .strip-menu { width: 28px; }
  .dragging { opacity: .45; }
  .drop-before::before, .drop-after::after { position: absolute; z-index: 2; top: 0; bottom: 0; width: 2px; background: var(--bf-graphite); content: ''; pointer-events: none; }
  .drop-before::before { left: 0; }
  .drop-after::after { right: -1px; }
  :global(.workspace-tab-menu) { min-width: 224px; max-width: min(304px, calc(100vw - 24px)); padding: 4px; border-color: var(--bf-border-gray); border-radius: 6px; background: var(--bf-warm-white); color: var(--bf-graphite); box-shadow: 0 4px 14px color-mix(in srgb, var(--bf-graphite) 10%, transparent), 0 1px 3px color-mix(in srgb, var(--bf-graphite) 5%, transparent); font-size: 12px; }
  :global(.workspace-tab-menu .bf-dropdown__menu) { gap: 0; max-height: calc(100dvh - 36px); scrollbar-width: thin; }
  :global(.workspace-tab-menu .bf-dropdown__item) { display: grid; grid-template-columns: 16px minmax(0, 1fr) auto; column-gap: 8px; min-height: 28px; padding: 4px 7px; border-radius: 3px; font-size: 12px; font-weight: 450; line-height: 1.35; }
  :global(.workspace-tab-menu .bf-dropdown__label) { grid-column: 2; }
  :global(.workspace-tab-menu .bf-dropdown__item > .bf-icon) { color: var(--bf-slate-gray); }
  :global(.workspace-tab-menu .bf-dropdown__item > .bf-icon:first-child) { grid-column: 1; grid-row: 1; }
  :global(.workspace-tab-menu .bf-dropdown__item > .bf-icon:last-child:not(:first-child)) { grid-column: 3; grid-row: 1; }
  :global(.workspace-tab-menu .bf-dropdown__shortcut) { grid-column: 3; margin-left: 10px; padding: 0; border-radius: 0; background: transparent; color: var(--bf-slate-gray); font-family: var(--bf-font-body); font-size: 10px; font-weight: 450; }
  :global(.workspace-tab-menu .bf-dropdown__divider) { margin: 3px 5px; }
  :global(.workspace-tab-menu .bf-dropdown__item:hover:not(:disabled)), :global(.workspace-tab-menu .bf-dropdown__item--active:not(:disabled)), :global(.workspace-tab-menu .bf-dropdown__item:focus-visible:not(:disabled)) { background: var(--bf-surface-ivory); color: var(--bf-graphite); }
  :global(.workspace-tab-menu .bf-dropdown__item:focus-visible:not(:disabled)) { outline: 1px solid var(--bf-slate-gray); outline-offset: -1px; }
  .visually-hidden { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  @media (hover: none) { .pin-tab { opacity: 1; } }
  @media (max-width: 640px) { .tab-rename { font-size: 16px; } }
</style>
