import { marketNavigation } from '../marketNavigation';
import { economicAtlasNavigation } from '../economic-atlas/atlasNavigation';
import { portfolioNavigation } from '../portfolios/portfolioNavigation';
import { quantStudioNavigation } from '../quant-studio/quantNavigation';
import { getWorkspaceSection, workspaceNavigation, type WorkspaceSection } from '../navigation';
import { findIndex } from '#lib/data/markets/indices/indexDefinitions.ts';

export type WorkspaceTab = {
  id: string;
  section: WorkspaceSection;
  viewId: string;
  entityId?: string;
  title: string;
  href: string;
  customTitle?: string;
  preview: boolean;
  pinned: boolean;
  dirty: boolean;
};

export function resolveWorkspaceTab(pathname: string): WorkspaceTab | undefined {
  const section = getWorkspaceSection(pathname);
  if (!section) return;
  if (section === 'markets' && pathname.startsWith('/markets/indices/')) {
    const index = findIndex(pathname.slice('/markets/indices/'.length));
    if (index) return { id: pathname, section, viewId: 'index-detail', entityId: index.id, title: index.name, href: pathname, preview: true, pinned: false, dirty: false };
    return;
  }
  const sectionView = section === 'markets'
    ? marketNavigation.find((item) => item.href === pathname)
    : section === 'economic-atlas' ? economicAtlasNavigation.find((item) => item.href === pathname)
    : section === 'portfolios' ? portfolioNavigation.find((item) => item.href === pathname)
    : section === 'quant-studio' ? quantStudioNavigation.find((item) => item.href === pathname) : undefined;
  if (sectionView) return { id: sectionView.href, section, viewId: sectionView.id, title: sectionView.label, href: sectionView.href, preview: true, pinned: false, dirty: false };
  const view = workspaceNavigation.find((item) => item.id === section && item.href === pathname);
  if (view) return { id: view.href, section, viewId: 'home', title: view.label, href: view.href, preview: true, pinned: false, dirty: false };
}

export function tabTitle(tab: WorkspaceTab) { return tab.customTitle ?? tab.title; }

export function normalizeTabTitle(value: string) {
  return value.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
}

export function tabElementId(id: string) {
  return `workspace-tab-${encodeURIComponent(id).replaceAll('%', '_')}`;
}

export function panelElementId(id: string) {
  return `workspace-panel-${encodeURIComponent(id).replaceAll('%', '_')}`;
}
