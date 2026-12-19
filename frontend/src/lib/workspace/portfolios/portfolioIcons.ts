import type { IconGlyph } from '@bayesforce/ui';
import { Briefcase01Icon, ChartAnalysisIcon, ChartRadarIcon, ChartRelationshipIcon, DashboardSquare01Icon, Exchange01Icon, FileChartLineIcon, Layers01Icon, LegalDocument01Icon, Notification01Icon, PieChart01Icon, Target01Icon, Wallet01Icon } from '@hugeicons/core-free-icons';
import type { PortfolioNavigationItem } from './portfolioNavigation';

export const portfolioIcons: Record<PortfolioNavigationItem['id'], IconGlyph> = {
  overview: DashboardSquare01Icon,
  portfolios: Briefcase01Icon,
  'baskets-models': Layers01Icon,
  'holdings-exposures': PieChart01Icon,
  'cash-liquidity': Wallet01Icon,
  'performance-attribution': ChartAnalysisIcon,
  'risk-analytics': ChartRadarIcon,
  'scenarios-stress-tests': ChartRelationshipIcon,
  'allocation-optimization': Target01Icon,
  'rebalancing-trades': Exchange01Icon,
  'mandates-limits': LegalDocument01Icon,
  'monitoring-alerts': Notification01Icon,
  reports: FileChartLineIcon
};
