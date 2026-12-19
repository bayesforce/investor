export const portfolioNavigation = [
  { id: 'overview', label: 'Overview', href: '/portfolios', description: 'Whole-book summary, AUM, exposures, exceptions, and pending actions.' },
  { id: 'portfolios', label: 'Portfolios', href: '/portfolios/portfolios', description: 'Managed portfolios, accounts, collections, ownership, and comparisons.' },
  { id: 'baskets-models', label: 'Baskets & Models', href: '/portfolios/baskets-models', description: 'Discover and manage reusable baskets and target portfolio models.' },
  { id: 'holdings-exposures', label: 'Holdings & Exposures', href: '/portfolios/holdings-exposures', description: 'Positions, concentration, underlying exposures, and look-through analysis.' },
  { id: 'cash-liquidity', label: 'Cash & Liquidity', href: '/portfolios/cash-liquidity', description: 'Available and projected cash, funding needs, settlements, and liquidity.' },
  { id: 'performance-attribution', label: 'Performance & Attribution', href: '/portfolios/performance-attribution', description: 'Returns, benchmark comparisons, and sources of performance.' },
  { id: 'risk-analytics', label: 'Risk Analytics', href: '/portfolios/risk-analytics', description: 'Portfolio risk, factor exposures, concentration, and risk contributions.' },
  { id: 'scenarios-stress-tests', label: 'Scenarios & Stress Tests', href: '/portfolios/scenarios-stress-tests', description: 'Historical and hypothetical shocks, with portfolio impact comparisons.' },
  { id: 'allocation-optimization', label: 'Allocation & Optimization', href: '/portfolios/allocation-optimization', description: 'Target allocations and portfolio construction under explicit constraints.' },
  { id: 'rebalancing-trades', label: 'Rebalancing & Trades', href: '/portfolios/rebalancing-trades', description: 'Rebalance proposals, approvals, trade handoff, and implementation status.' },
  { id: 'mandates-limits', label: 'Mandates & Limits', href: '/portfolios/mandates-limits', description: 'Objectives, benchmarks, restrictions, allocation bounds, and risk budgets.' },
  { id: 'monitoring-alerts', label: 'Monitoring & Alerts', href: '/portfolios/monitoring-alerts', description: 'Drift, breaches, cash issues, and exceptions requiring attention.' },
  { id: 'reports', label: 'Reports', href: '/portfolios/reports', description: 'Investment committee, client, management, and scheduled reporting.' }
] as const;

export type PortfolioNavigationItem = (typeof portfolioNavigation)[number];
