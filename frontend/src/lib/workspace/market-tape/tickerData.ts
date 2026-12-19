export type TickerCategory = 'equities' | 'metals' | 'commodities' | 'forex' | 'custom';

export type TickerQuote = {
  symbol: string;
  name: string;
  price: string;
  changePercent: number;
};

export const tickerCategories: { key: TickerCategory; label: string; shortLabel: string }[] = [
  { key: 'equities', label: 'Equities', shortLabel: 'Equities' },
  { key: 'metals', label: 'Metals', shortLabel: 'Metals' },
  { key: 'commodities', label: 'Commodities', shortLabel: 'Commodities' },
  { key: 'forex', label: 'Foreign exchange', shortLabel: 'Forex' },
  { key: 'custom', label: 'Custom', shortLabel: 'Custom' }
];

// Static UI fixtures. Prices and movements are not a market-data feed.
const equities: TickerQuote[] = [
  { symbol: 'AAPL', name: 'Apple', price: '$248.32', changePercent: 1.46 },
  { symbol: 'MSFT', name: 'Microsoft', price: '$426.18', changePercent: -0.58 },
  { symbol: 'NVDA', name: 'NVIDIA', price: '$139.54', changePercent: 2.73 },
  { symbol: 'RELIANCE', name: 'Reliance Industries', price: '₹1,284.60', changePercent: 0.84 },
  { symbol: 'GOOGL', name: 'Alphabet', price: '$192.76', changePercent: -0.92 },
  { symbol: 'TCS', name: 'Tata Consultancy Services', price: '₹4,162.35', changePercent: 1.12 },
  { symbol: 'AMZN', name: 'Amazon', price: '$224.85', changePercent: 1.38 },
  { symbol: 'HDFCBANK', name: 'HDFC Bank', price: '₹1,742.90', changePercent: -0.36 },
  { symbol: 'META', name: 'Meta Platforms', price: '$612.44', changePercent: 0.67 },
  { symbol: 'INFY', name: 'Infosys', price: '₹1,896.20', changePercent: 0 }
];

const metals: TickerQuote[] = [
  { symbol: 'GOLD', name: 'Gold, USD per troy ounce', price: '$2,684.50/oz', changePercent: 0.72 },
  { symbol: 'SILVER', name: 'Silver, USD per troy ounce', price: '$31.42/oz', changePercent: 1.24 },
  { symbol: 'COPPER', name: 'Copper, USD per pound', price: '$4.18/lb', changePercent: -0.83 },
  { symbol: 'PLATINUM', name: 'Platinum, USD per troy ounce', price: '$962.80/oz', changePercent: 0.46 },
  { symbol: 'PALLADIUM', name: 'Palladium, USD per troy ounce', price: '$984.25/oz', changePercent: -1.16 },
  { symbol: 'ALUMINIUM', name: 'Aluminium, USD per metric tonne', price: '$2,574.00/t', changePercent: 0.38 },
  { symbol: 'NICKEL', name: 'Nickel, USD per metric tonne', price: '$15,480.00/t', changePercent: -0.64 }
];

const commodities: TickerQuote[] = [
  { symbol: 'WTI', name: 'WTI crude oil, USD per barrel', price: '$71.24/bbl', changePercent: -1.08 },
  { symbol: 'BRENT', name: 'Brent crude oil, USD per barrel', price: '$74.68/bbl', changePercent: -0.94 },
  { symbol: 'NAT GAS', name: 'Natural gas, USD per million BTU', price: '$3.42/MMBtu', changePercent: 2.16 },
  { symbol: 'WHEAT', name: 'Wheat, USD per bushel', price: '$5.48/bu', changePercent: 0.64 },
  { symbol: 'CORN', name: 'Corn, USD per bushel', price: '$4.38/bu', changePercent: -0.42 },
  { symbol: 'COFFEE', name: 'Coffee, USD per pound', price: '$3.24/lb', changePercent: 1.87 },
  { symbol: 'COTTON', name: 'Cotton, USD per pound', price: '$0.69/lb', changePercent: 0.28 }
];

const forex: TickerQuote[] = [
  { symbol: 'EUR/USD', name: 'Euro to US dollar', price: '1.0428', changePercent: 0.18 },
  { symbol: 'GBP/USD', name: 'British pound to US dollar', price: '1.2634', changePercent: -0.24 },
  { symbol: 'USD/INR', name: 'US dollar to Indian rupee', price: '85.1420', changePercent: 0.12 },
  { symbol: 'USD/JPY', name: 'US dollar to Japanese yen', price: '156.4200', changePercent: -0.36 },
  { symbol: 'AUD/USD', name: 'Australian dollar to US dollar', price: '0.6248', changePercent: 0.42 },
  { symbol: 'USD/CHF', name: 'US dollar to Swiss franc', price: '0.8936', changePercent: -0.16 },
  { symbol: 'EUR/INR', name: 'Euro to Indian rupee', price: '88.7860', changePercent: 0.31 },
  { symbol: 'USD/SGD', name: 'US dollar to Singapore dollar', price: '1.3528', changePercent: 0 }
];

export const tickerQuotes: Record<TickerCategory, TickerQuote[]> = {
  equities,
  metals,
  commodities,
  forex,
  custom: [equities[0], equities[2], metals[0], forex[2], commodities[0], equities[3], forex[0], metals[1]]
};
