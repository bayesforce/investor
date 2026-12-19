import { getContext, setContext } from 'svelte';
import { SvelteMap } from 'svelte/reactivity';
import { workspaceNavigation, type WorkspaceSection } from '../navigation';
import { normalizeTabTitle, resolveWorkspaceTab, type WorkspaceTab } from './tabDefinitions';
import { decodePinnedTabs, encodePinnedTabs, pinnedTabsStorageKey, type TabStorage } from './pinnedTabs';

export type WorkspaceDocument = {
  save?: () => Promise<void>;
  discard?: () => void | Promise<void>;
};
const contextKey = Symbol('investor-workspace-tabs');

export class WorkspaceTabs {
  tabs = $state<WorkspaceTab[]>([]);
  activeId = $state<string | null>(null);
  persistenceError = $state('');
  recentlyClosed = $state<WorkspaceTab[]>([]);
  private history: string[] = [];
  private sectionHistory = $state<Partial<Record<WorkspaceSection, string>>>({});
  private documents = new SvelteMap<string, WorkspaceDocument>();
  private revisions = new Map<string, number>();
  private storageProvider?: () => TabStorage;
  private pinsLoaded = false;
  private pendingUnpins = new Set<string>();

  constructor(pathname: string) { this.openRoute(pathname); }

  get activeTab() { return this.tabs.find(tab => tab.id === this.activeId); }
  get hasDirtyTabs() { return this.tabs.some(tab => tab.dirty); }

  openRoute(pathname: string, keepOpen = false) {
    const definition = resolveWorkspaceTab(pathname);
    if (!definition) return;
    const existing = this.tabs.find(tab => tab.id === definition.id);
    if (!existing) {
      // One replaceable preview per section keeps cross-section research adjacent.
      const index = this.tabs.findIndex(tab => tab.section === definition.section && tab.preview && !tab.dirty && !tab.pinned);
      if (index >= 0) {
        const removed = this.tabs[index];
        this.history = this.history.filter(id => id !== removed.id);
        this.documents.delete(removed.id);
        this.revisions.delete(removed.id);
        this.tabs.splice(index, 1, { ...definition, preview: !keepOpen });
      } else this.tabs.push({ ...definition, preview: !keepOpen });
    } else if (keepOpen) this.keepOpen(existing.id);
    this.activate(definition.id);
  }

  activate(id: string) {
    const tab = this.tabs.find(item => item.id === id);
    if (!tab) return;
    this.activeId = id;
    this.history = [...this.history.filter(item => item !== id), id];
    this.sectionHistory[tab.section] = id;
  }

  sectionHref(section: WorkspaceSection) {
    return this.tabs.find(tab => tab.id === this.sectionHistory[section])?.href
      ?? this.tabs.filter(tab => tab.section === section).at(-1)?.href
      ?? workspaceNavigation.find(item => item.id === section)?.href ?? '/';
  }

  keepOpen(id: string) {
    const tab = this.tabs.find(item => item.id === id);
    if (tab) tab.preview = false;
  }

  rename(id: string, value: string) {
    const title = normalizeTabTitle(value);
    const tab = this.tabs.find(item => item.id === id);
    if (!tab || !title) return false;
    tab.customTitle = title === tab.title ? undefined : title;
    tab.preview = false;
    if (tab.pinned) this.persistPins();
    return true;
  }

  togglePin(id: string) {
    const tab = this.tabs.find(item => item.id === id);
    if (!tab) return;
    tab.pinned = !tab.pinned;
    if (tab.pinned) this.pendingUnpins.delete(id);
    else this.pendingUnpins.add(id);
    tab.preview = false;
    const others = this.tabs.filter(item => item.id !== id);
    const boundary = others.filter(item => item.pinned).length;
    others.splice(boundary, 0, tab);
    this.tabs = others;
    this.persistPins();
  }

  markDirty(id: string, dirty = true) {
    const tab = this.tabs.find(item => item.id === id);
    if (!tab) return;
    tab.dirty = dirty;
    if (dirty) {
      tab.preview = false;
      this.revisions.set(id, (this.revisions.get(id) ?? 0) + 1);
    }
  }

  // Editors own persistence. Pinning never implies that document edits were saved.
  registerDocument(id: string, document: WorkspaceDocument) {
    this.documents.set(id, document);
    return () => { if (this.documents.get(id) === document) this.documents.delete(id); };
  }

  canSave(id: string) { return Boolean(this.documents.get(id)?.save); }

  async saveDocument(id: string) {
    const save = this.documents.get(id)?.save;
    if (!save) throw new Error('This workspace has not connected a save action yet. Keep the tab open to retain your changes.');
    const revision = this.revisions.get(id);
    await save();
    if (revision !== this.revisions.get(id)) throw new Error('New changes were made while saving. Save again before closing this tab.');
    this.markDirty(id, false);
  }

  async discardDocument(id: string) {
    await this.documents.get(id)?.discard?.();
    this.markDirty(id, false);
  }

  nextAfterClosing(ids: string[]) {
    const remaining = this.tabs.filter(tab => !ids.includes(tab.id));
    if (remaining.some(tab => tab.id === this.activeId)) return this.activeTab;
    const recent = [...this.history].reverse().find(id => remaining.some(tab => tab.id === id));
    return remaining.find(tab => tab.id === recent) ?? remaining.at(-1);
  }

  close(ids: string[]) {
    const closing = this.tabs.filter(tab => ids.includes(tab.id));
    if (closing.some(tab => tab.pinned || tab.dirty)) throw new Error('Pinned or unsaved tabs cannot be closed without resolving their state.');
    const next = this.nextAfterClosing(ids);
    for (const tab of closing) {
      if (!tab.preview) this.recentlyClosed = [{ ...tab }, ...this.recentlyClosed.filter(item => item.id !== tab.id)].slice(0, 20);
      this.documents.delete(tab.id);
      this.revisions.delete(tab.id);
    }
    this.tabs = this.tabs.filter(tab => !ids.includes(tab.id));
    this.history = this.history.filter(id => !ids.includes(id));
    if (next) this.activate(next.id);
    else this.activeId = null;
  }

  reopenClosed() {
    const tab = this.recentlyClosed.shift();
    if (!tab) return;
    const existing = this.tabs.find(item => item.id === tab.id);
    if (!existing) this.tabs.push({ ...tab, dirty: false, pinned: false, preview: false });
    else this.keepOpen(existing.id);
    this.activate(tab.id);
    return this.tabs.find(item => item.id === tab.id);
  }

  reorder(id: string, targetId: string, after = false) {
    const tab = this.tabs.find(item => item.id === id);
    const targetTab = this.tabs.find(item => item.id === targetId);
    if (!tab || !targetTab || id === targetId || tab.pinned !== targetTab.pinned) return;
    this.keepOpen(id);
    const remaining = this.tabs.filter(item => item.id !== id);
    remaining.splice(remaining.findIndex(item => item.id === targetId) + Number(after), 0, tab);
    this.tabs = remaining;
    if (tab.pinned) this.persistPins();
  }

  moveBy(id: string, direction: -1 | 1) {
    const target = this.tabs[this.tabs.findIndex(tab => tab.id === id) + direction];
    if (target) this.reorder(id, target.id, direction > 0);
  }

  restorePins(provider: () => TabStorage) {
    this.storageProvider = provider;
    try {
      const pinned = decodePinnedTabs(provider().getItem(pinnedTabsStorageKey));
      this.tabs = [...pinned.map(tab => {
        const current = this.tabs.find(item => item.id === tab.id);
        return current ? { ...current, pinned: true, preview: false, customTitle: tab.customTitle } : tab;
      }), ...this.tabs.filter(tab => !pinned.some(item => item.id === tab.id))];
      this.persistenceError = '';
      this.pinsLoaded = true;
    } catch {
      this.persistenceError = 'Pinned tabs could not be restored in this browser. Existing saved pins have not been changed.';
    }
  }

  persistPins() {
    if (!this.storageProvider) return;
    try {
      // Never overwrite unread pins after a temporary storage permission failure.
      if (!this.pinsLoaded) {
        const saved = decodePinnedTabs(this.storageProvider().getItem(pinnedTabsStorageKey));
        const current = this.tabs.filter(tab => tab.pinned);
        const pins = [...current, ...saved.filter(tab => !current.some(item => item.id === tab.id) && !this.pendingUnpins.has(tab.id))];
        this.tabs = [...pins, ...this.tabs.filter(tab => !pins.some(item => item.id === tab.id))];
        this.pinsLoaded = true;
      }
      this.storageProvider().setItem(pinnedTabsStorageKey, encodePinnedTabs(this.tabs));
      this.pendingUnpins.clear();
      this.persistenceError = '';
    } catch {
      this.persistenceError = 'Pinned tabs could not be saved in this browser. Keep this window open and retry to preserve your pins.';
    }
  }
}

export function createWorkspaceTabs(pathname: string) {
  return setContext(contextKey, new WorkspaceTabs(pathname));
}

export function useWorkspaceTabs() {
  const tabs = getContext<WorkspaceTabs>(contextKey);
  if (!tabs) throw new Error('Workspace tabs must be used inside the workspace layout.');
  return tabs;
}
