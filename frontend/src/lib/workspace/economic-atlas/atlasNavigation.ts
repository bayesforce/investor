export const economicAtlasNavigation = [
  { id: 'overview', label: 'Overview', href: '/economic-atlas', description: 'A summary of the selected country or region.' },
  { id: 'map', label: 'Map', href: '/map', description: 'Interactive administrative map and geographic layers.' },
  { id: 'geography', label: 'Geography', href: '/economic-atlas/geography', description: 'Terrain, settlements, administrative boundaries, and spatial context.' },
  { id: 'demographics', label: 'Demographics', href: '/economic-atlas/demographics', description: 'Population, migration, labour, education, and living conditions.' },
  { id: 'macroeconomy', label: 'Macroeconomy', href: '/economic-atlas/macroeconomy', description: 'Output, growth, inflation, investment, and productivity.' },
  { id: 'industries', label: 'Industries', href: '/economic-atlas/industries', description: 'Economic composition, sector profiles, value chains, and operating constraints.' },
  { id: 'public-finance', label: 'Public Finance', href: '/economic-atlas/public-finance', description: 'Budgets, taxation, expenditure, public debt, and fiscal policy.' },
  { id: 'money-banking', label: 'Money & Banking', href: '/economic-atlas/money-banking', description: 'Central banks, monetary policy, liquidity, credit, and financial stability.' },
  { id: 'consumption', label: 'Consumption', href: '/economic-atlas/consumption', description: 'Household spending, consumption patterns, retail, and demand signals.' },
  { id: 'energy-resources', label: 'Energy & Resources', href: '/economic-atlas/energy-resources', description: 'Energy systems, production, reserves, and resource dependencies.' },
  { id: 'infrastructure', label: 'Infrastructure', href: '/economic-atlas/infrastructure', description: 'Transport, logistics, utilities, and digital connectivity.' },
  { id: 'trade-capital', label: 'Trade & Capital', href: '/economic-atlas/trade-capital', description: 'Trade partners, products, tariffs, external accounts, and cross-border investment.' },
  { id: 'geopolitics', label: 'Geopolitics', href: '/economic-atlas/geopolitics', description: 'Bilateral relationships, agreements, sanctions, security, and strategic dependencies.' },
  { id: 'developments', label: 'Developments', href: '/economic-atlas/developments', description: 'Economic releases, policy changes, disruptions, and consequential events.' }
] as const;

export type EconomicAtlasNavigationItem = (typeof economicAtlasNavigation)[number];
