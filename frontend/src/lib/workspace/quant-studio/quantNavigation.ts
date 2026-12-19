export const quantStudioNavigation = [
  { id: 'overview', label: 'Overview', href: '/quant-studio', description: 'Recent research, active projects, running work, and important results.' },
  { id: 'projects', label: 'Projects', href: '/quant-studio/projects', description: 'Research questions, notebooks, code, dependencies, and associated outputs.' },
  { id: 'data-workbench', label: 'Data Workbench', href: '/quant-studio/data-workbench', description: 'Datasets, transformations, features, investment universes, and quality checks.' },
  { id: 'statistics-signals', label: 'Statistics & Signals', href: '/quant-studio/statistics-signals', description: 'Exploratory analysis, statistical tests, relationships, factors, and signal research.' },
  { id: 'forecasting-inference', label: 'Forecasting & Inference', href: '/quant-studio/forecasting-inference', description: 'Estimation, forecasting, uncertainty, and predictive-model evaluation.' },
  { id: 'valuation-pricing', label: 'Valuation & Pricing', href: '/quant-studio/valuation-pricing', description: 'Company valuation, instrument pricing, calibration, and sensitivities.' },
  { id: 'simulation', label: 'Simulation', href: '/quant-studio/simulation', description: 'Monte Carlo experiments, stochastic processes, and synthetic scenarios.' },
  { id: 'backtesting', label: 'Backtesting', href: '/quant-studio/backtesting', description: 'Historical strategy evaluation, execution assumptions, costs, and robustness.' },
  { id: 'optimization', label: 'Optimization', href: '/quant-studio/optimization', description: 'Research objectives, constraints, parameter searches, and solution comparisons.' },
  { id: 'models-strategies', label: 'Models & Strategies', href: '/quant-studio/models-strategies', description: 'Versioned, reusable models and strategy definitions, with validation status.' },
  { id: 'experiments-runs', label: 'Experiments & Runs', href: '/quant-studio/experiments-runs', description: 'Compare executions, parameters, metrics, artifacts, and research outcomes.' },
  { id: 'jobs-schedules', label: 'Jobs & Schedules', href: '/quant-studio/jobs-schedules', description: 'Recurring computations, batch processing, dependencies, failures, and retries.' }
] as const;

export type QuantStudioNavigationItem = (typeof quantStudioNavigation)[number];
