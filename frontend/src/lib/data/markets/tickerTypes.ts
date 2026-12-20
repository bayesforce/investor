export type TickerCategory = 'equities' | 'metals' | 'commodities' | 'forex' | 'custom';

export type QuoteCurrency = 'USD' | 'INR' | 'EUR' | 'GBP' | 'JPY' | 'AUD' | 'CHF' | 'SGD';
export type PriceUnit = 'share' | 'troy-ounce' | 'pound' | 'metric-tonne' | 'barrel' | 'million-btu' | 'bushel';

type QuoteFields = Readonly<{
  instrumentId: string;
  symbol: string;
  name: string;
  price: number;
  /** Percentage units: 1.46 means +1.46%, not +146%. */
  changePercent: number;
  currency: QuoteCurrency;
}>;

export type TickerQuote = QuoteFields & (
  | Readonly<{ assetClass: 'equity'; unit: 'share' }>
  | Readonly<{ assetClass: 'metal'; unit: 'troy-ounce' | 'pound' | 'metric-tonne' }>
  | Readonly<{ assetClass: 'commodity'; unit: 'barrel' | 'million-btu' | 'bushel' | 'pound' }>
  /** The price is units of currency per one unit of baseCurrency. */
  | Readonly<{ assetClass: 'fx'; unit: 'exchange-rate'; baseCurrency: QuoteCurrency }>
);

export type TickerQuotes = Readonly<Record<TickerCategory, readonly TickerQuote[]>>;
