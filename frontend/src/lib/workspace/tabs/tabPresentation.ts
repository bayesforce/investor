import type { IconGlyph } from '@bayesforce/ui';
import { marketIcons } from '../marketIcons';
import type { MarketNavigationItem } from '../marketNavigation';
import { economicAtlasIcons } from '../economic-atlas/atlasIcons';
import type { EconomicAtlasNavigationItem } from '../economic-atlas/atlasNavigation';
import { portfolioIcons } from '../portfolios/portfolioIcons';
import type { PortfolioNavigationItem } from '../portfolios/portfolioNavigation';
import { quantStudioIcons } from '../quant-studio/quantIcons';
import type { QuantStudioNavigationItem } from '../quant-studio/quantNavigation';
import { tabTitle, type WorkspaceTab } from './tabDefinitions';

const sectionLabels = { markets: 'Markets', 'economic-atlas': 'Atlas', portfolios: 'Portfolios', 'quant-studio': 'Quant Studio' };

export function tabContext(tab: WorkspaceTab, tabs: WorkspaceTab[]) {
  const duplicates = tabs.filter(item => tabTitle(item).toLocaleLowerCase() === tabTitle(tab).toLocaleLowerCase());
  if (duplicates.length < 2) return '';
  return duplicates.some(item => item.id !== tab.id && item.section === tab.section)
    ? `${sectionLabels[tab.section]} · ${tab.title}` : sectionLabels[tab.section];
}

export function tabLabel(tab: WorkspaceTab, tabs: WorkspaceTab[]) {
  const context = tabContext(tab, tabs);
  return `${tabTitle(tab)}${context ? ` | ${context}` : ''}`;
}

export function tabIcon(tab: WorkspaceTab): IconGlyph {
  if (tab.section === 'markets') return tab.viewId === 'index-detail' ? marketIcons.indices : marketIcons[tab.viewId as MarketNavigationItem['id']];
  if (tab.section === 'economic-atlas') return economicAtlasIcons[tab.viewId as EconomicAtlasNavigationItem['id']];
  if (tab.section === 'portfolios') return portfolioIcons[tab.viewId as PortfolioNavigationItem['id']];
  return quantStudioIcons[tab.viewId as QuantStudioNavigationItem['id']];
}
