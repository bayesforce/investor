export type IndexQuoteMetrics = Readonly<{
  indexId: string;
  open: number;
  high: number;
  low: number;
  sma20: number;
  sma50: number;
  sma200: number;
  rsi: number;
  macd: number;
  macdSignal: number;
  stochastic: number;
  cci: number;
  roc: number;
  atr: number;
  adx: number;
}>;

export type IndexExposure = 'broad' | 'sector' | 'strategy';
export type IndexSize = 'large' | 'mid' | 'small' | 'large-mid' | 'all';
export type IndexWeighting = 'cap' | 'price' | 'equal';
export type IndexRegion = 'Global' | 'Americas' | 'Europe' | 'Asia Pacific';

export type IndexDefinition = Readonly<{
  id: string;
  name: string;
  market: string;
  marketLabel: string;
  region: IndexRegion;
  currency: string;
  provider: string;
  exposure: IndexExposure;
  size: IndexSize;
  weighting: IndexWeighting;
  key: boolean;
  constituents: number;
  description: string;
  methodologyUrl: string;
}>;

export type IndexObservation = Readonly<{ date: string; close: number }>;
export type IndexReturns = Readonly<{
  day: number;
  month: number;
  quarter: number;
  ytd: number;
  year: number;
}>;
export type IndexSnapshot = Readonly<{
  indexId: string;
  asOf: string;
  priceDate: string;
  level: number;
  previousClose: number;
  returns: IndexReturns;
  history: readonly IndexObservation[];
  breadth: Readonly<{
    advancing: number;
    declining: number;
    unchanged: number;
    above50Day: number;
    above200Day: number;
  }> | null;
  valuation: Readonly<{
    asOf: string;
    pe: number | null;
    pb: number | null;
    dividendYield: number | null;
  }>;
  risk: Readonly<{
    volatility: number;
    drawdown: number;
    belowHigh: number;
    low: number;
    high: number;
  }>;
  topTenWeight: number;
  leadingSector: string;
  sectorWeight: number;
}>;

export type IndexDataset = Readonly<{
  mode: 'fixture';
  source: string;
  asOf: string;
  valuationAsOf: string;
  returnBasis: 'price';
  currencyBasis: 'local';
  definitions: readonly IndexDefinition[];
  snapshots: readonly IndexSnapshot[];
  quoteMetrics?: readonly IndexQuoteMetrics[];
}>;
