import type { TickerQuote, TickerQuotes } from './tickerTypes.ts';

const equities = [
  { instrumentId: 'equity:XNAS:AAPL', assetClass: 'equity', symbol: 'AAPL', name: 'Apple', price: 248.32, currency: 'USD', unit: 'share', changePercent: 1.46 },
  { instrumentId: 'equity:XNAS:MSFT', assetClass: 'equity', symbol: 'MSFT', name: 'Microsoft', price: 426.18, currency: 'USD', unit: 'share', changePercent: -0.58 },
  { instrumentId: 'equity:XNAS:NVDA', assetClass: 'equity', symbol: 'NVDA', name: 'NVIDIA', price: 139.54, currency: 'USD', unit: 'share', changePercent: 2.73 },
  { instrumentId: 'equity:XNSE:RELIANCE', assetClass: 'equity', symbol: 'RELIANCE', name: 'Reliance Industries', price: 1284.60, currency: 'INR', unit: 'share', changePercent: 0.84 },
  { instrumentId: 'equity:XNAS:GOOGL', assetClass: 'equity', symbol: 'GOOGL', name: 'Alphabet', price: 192.76, currency: 'USD', unit: 'share', changePercent: -0.92 },
  { instrumentId: 'equity:XNSE:TCS', assetClass: 'equity', symbol: 'TCS', name: 'Tata Consultancy Services', price: 4162.35, currency: 'INR', unit: 'share', changePercent: 1.12 },
  { instrumentId: 'equity:XNAS:AMZN', assetClass: 'equity', symbol: 'AMZN', name: 'Amazon', price: 224.85, currency: 'USD', unit: 'share', changePercent: 1.38 },
  { instrumentId: 'equity:XNSE:HDFCBANK', assetClass: 'equity', symbol: 'HDFCBANK', name: 'HDFC Bank', price: 1742.90, currency: 'INR', unit: 'share', changePercent: -0.36 },
  { instrumentId: 'equity:XNAS:META', assetClass: 'equity', symbol: 'META', name: 'Meta Platforms', price: 612.44, currency: 'USD', unit: 'share', changePercent: 0.67 },
  { instrumentId: 'equity:XNSE:INFY', assetClass: 'equity', symbol: 'INFY', name: 'Infosys', price: 1896.20, currency: 'INR', unit: 'share', changePercent: 0 }
] as const satisfies readonly TickerQuote[];

const metals = [
  { instrumentId: 'metal:gold', assetClass: 'metal', symbol: 'GOLD', name: 'Gold, USD per troy ounce', price: 2684.50, currency: 'USD', unit: 'troy-ounce', changePercent: 0.72 },
  { instrumentId: 'metal:silver', assetClass: 'metal', symbol: 'SILVER', name: 'Silver, USD per troy ounce', price: 31.42, currency: 'USD', unit: 'troy-ounce', changePercent: 1.24 },
  { instrumentId: 'metal:copper', assetClass: 'metal', symbol: 'COPPER', name: 'Copper, USD per pound', price: 4.18, currency: 'USD', unit: 'pound', changePercent: -0.83 },
  { instrumentId: 'metal:platinum', assetClass: 'metal', symbol: 'PLATINUM', name: 'Platinum, USD per troy ounce', price: 962.80, currency: 'USD', unit: 'troy-ounce', changePercent: 0.46 },
  { instrumentId: 'metal:palladium', assetClass: 'metal', symbol: 'PALLADIUM', name: 'Palladium, USD per troy ounce', price: 984.25, currency: 'USD', unit: 'troy-ounce', changePercent: -1.16 },
  { instrumentId: 'metal:aluminium', assetClass: 'metal', symbol: 'ALUMINIUM', name: 'Aluminium, USD per metric tonne', price: 2574.00, currency: 'USD', unit: 'metric-tonne', changePercent: 0.38 },
  { instrumentId: 'metal:nickel', assetClass: 'metal', symbol: 'NICKEL', name: 'Nickel, USD per metric tonne', price: 15480.00, currency: 'USD', unit: 'metric-tonne', changePercent: -0.64 }
] as const satisfies readonly TickerQuote[];

const commodities = [
  { instrumentId: 'commodity:wti', assetClass: 'commodity', symbol: 'WTI', name: 'WTI crude oil, USD per barrel', price: 71.24, currency: 'USD', unit: 'barrel', changePercent: -1.08 },
  { instrumentId: 'commodity:brent', assetClass: 'commodity', symbol: 'BRENT', name: 'Brent crude oil, USD per barrel', price: 74.68, currency: 'USD', unit: 'barrel', changePercent: -0.94 },
  { instrumentId: 'commodity:natural-gas', assetClass: 'commodity', symbol: 'NAT GAS', name: 'Natural gas, USD per million BTU', price: 3.42, currency: 'USD', unit: 'million-btu', changePercent: 2.16 },
  { instrumentId: 'commodity:wheat', assetClass: 'commodity', symbol: 'WHEAT', name: 'Wheat, USD per bushel', price: 5.48, currency: 'USD', unit: 'bushel', changePercent: 0.64 },
  { instrumentId: 'commodity:corn', assetClass: 'commodity', symbol: 'CORN', name: 'Corn, USD per bushel', price: 4.38, currency: 'USD', unit: 'bushel', changePercent: -0.42 },
  { instrumentId: 'commodity:coffee', assetClass: 'commodity', symbol: 'COFFEE', name: 'Coffee, USD per pound', price: 3.24, currency: 'USD', unit: 'pound', changePercent: 1.87 },
  { instrumentId: 'commodity:cotton', assetClass: 'commodity', symbol: 'COTTON', name: 'Cotton, USD per pound', price: 0.69, currency: 'USD', unit: 'pound', changePercent: 0.28 }
] as const satisfies readonly TickerQuote[];

const forex = [
  { instrumentId: 'fx:EUR-USD', assetClass: 'fx', symbol: 'EUR/USD', name: 'Euro to US dollar', price: 1.0428, currency: 'USD', baseCurrency: 'EUR', unit: 'exchange-rate', changePercent: 0.18 },
  { instrumentId: 'fx:GBP-USD', assetClass: 'fx', symbol: 'GBP/USD', name: 'British pound to US dollar', price: 1.2634, currency: 'USD', baseCurrency: 'GBP', unit: 'exchange-rate', changePercent: -0.24 },
  { instrumentId: 'fx:USD-INR', assetClass: 'fx', symbol: 'USD/INR', name: 'US dollar to Indian rupee', price: 85.1420, currency: 'INR', baseCurrency: 'USD', unit: 'exchange-rate', changePercent: 0.12 },
  { instrumentId: 'fx:USD-JPY', assetClass: 'fx', symbol: 'USD/JPY', name: 'US dollar to Japanese yen', price: 156.4200, currency: 'JPY', baseCurrency: 'USD', unit: 'exchange-rate', changePercent: -0.36 },
  { instrumentId: 'fx:AUD-USD', assetClass: 'fx', symbol: 'AUD/USD', name: 'Australian dollar to US dollar', price: 0.6248, currency: 'USD', baseCurrency: 'AUD', unit: 'exchange-rate', changePercent: 0.42 },
  { instrumentId: 'fx:USD-CHF', assetClass: 'fx', symbol: 'USD/CHF', name: 'US dollar to Swiss franc', price: 0.8936, currency: 'CHF', baseCurrency: 'USD', unit: 'exchange-rate', changePercent: -0.16 },
  { instrumentId: 'fx:EUR-INR', assetClass: 'fx', symbol: 'EUR/INR', name: 'Euro to Indian rupee', price: 88.7860, currency: 'INR', baseCurrency: 'EUR', unit: 'exchange-rate', changePercent: 0.31 },
  { instrumentId: 'fx:USD-SGD', assetClass: 'fx', symbol: 'USD/SGD', name: 'US dollar to Singapore dollar', price: 1.3528, currency: 'SGD', baseCurrency: 'USD', unit: 'exchange-rate', changePercent: 0 }
] as const satisfies readonly TickerQuote[];

// Synthetic values with a fixed reference time, not a live or historical provider feed.
export const tickerQuoteSnapshot = {
  mode: 'fixture',
  source: 'Investor design data',
  asOf: '2026-12-18T21:00:00Z',
  quotes: {
    equities,
    metals,
    commodities,
    forex,
    custom: [equities[0], equities[2], metals[0], forex[2], commodities[0], equities[3], forex[0], metals[1]]
  } satisfies TickerQuotes
} as const;
