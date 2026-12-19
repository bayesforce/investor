import type { IconGlyph } from '@bayesforce/ui';
import { AlgorithmIcon, Calculator01Icon, CalendarClockIcon, ChartEvaluationIcon, ChartHistogramIcon, ChartSplineIcon, CodeFolderIcon, DashboardSquare01Icon, Database01Icon, DiceIcon, Target01Icon, TestTube01Icon } from '@hugeicons/core-free-icons';
import type { QuantStudioNavigationItem } from './quantNavigation';

export const quantStudioIcons: Record<QuantStudioNavigationItem['id'], IconGlyph> = {
  overview: DashboardSquare01Icon,
  projects: CodeFolderIcon,
  'data-workbench': Database01Icon,
  'statistics-signals': ChartHistogramIcon,
  'forecasting-inference': ChartSplineIcon,
  'valuation-pricing': Calculator01Icon,
  simulation: DiceIcon,
  backtesting: ChartEvaluationIcon,
  optimization: Target01Icon,
  'models-strategies': AlgorithmIcon,
  'experiments-runs': TestTube01Icon,
  'jobs-schedules': CalendarClockIcon
};
