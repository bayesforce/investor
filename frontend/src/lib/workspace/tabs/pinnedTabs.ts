import { normalizeTabTitle, resolveWorkspaceTab, type WorkspaceTab } from './tabDefinitions';

export const pinnedTabsStorageKey = 'investor.workspace.pins.v1';
export type TabStorage = Pick<Storage, 'getItem' | 'setItem'>;

// Navigation metadata only. Documents, drafts, and research data are never serialized.
export function encodePinnedTabs(tabs: WorkspaceTab[]) {
  return JSON.stringify({ version: 1, tabs: tabs.filter(tab => tab.pinned).map(tab => ({ href: tab.href, ...(tab.customTitle ? { title: tab.customTitle } : {}) })) });
}

export function decodePinnedTabs(raw: string | null): WorkspaceTab[] {
  if (!raw) return [];
  const saved: unknown = JSON.parse(raw);
  if (!saved || typeof saved !== 'object' || !('version' in saved) || saved.version !== 1 || !('tabs' in saved) || !Array.isArray(saved.tabs)) return [];
  const tabs: WorkspaceTab[] = [];
  for (const entry of saved.tabs.slice(0, 100)) {
    if (!entry || typeof entry !== 'object' || typeof entry.href !== 'string') continue;
    const tab = resolveWorkspaceTab(entry.href);
    if (!tab || tabs.some(item => item.id === tab.id)) continue;
    const title = typeof entry.title === 'string' ? normalizeTabTitle(entry.title) : '';
    tabs.push({ ...tab, preview: false, pinned: true, ...(title && title !== tab.title ? { customTitle: title } : {}) });
  }
  return tabs;
}
