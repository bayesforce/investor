export const marketNavigation = [
  { id: 'overview', label: 'Overview', href: '/' },
  { id: 'indices', label: 'Indices', href: '/markets/indices' },
  { id: 'equities', label: 'Equities', href: '/markets/equities' },
  { id: 'funds-etfs', label: 'Funds & ETFs', href: '/markets/funds-etfs' },
  { id: 'fixed-income-credit', label: 'Fixed Income & Credit', href: '/markets/fixed-income-credit' },
  { id: 'currencies-fx', label: 'Currencies & FX', href: '/markets/currencies-fx' },
  { id: 'gold-metals', label: 'Gold & Metals', href: '/markets/gold-metals' },
  { id: 'commodities', label: 'Commodities', href: '/markets/commodities' },
  { id: 'derivatives', label: 'Derivatives', href: '/markets/derivatives' },
  { id: 'digital-assets', label: 'Digital Assets', href: '/markets/digital-assets' },
  { id: 'my-screens', label: 'Screens', href: '/markets/my-screens' },
  { id: 'alerts', label: 'Alerts', href: '/markets/alerts' }
] as const;

export type MarketNavigationItem = (typeof marketNavigation)[number];
