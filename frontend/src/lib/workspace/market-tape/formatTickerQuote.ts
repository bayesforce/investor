import type { PriceUnit, QuoteCurrency, TickerQuote } from '#lib/data/markets/tickerTypes.ts';

const currencyFormats = new Map<QuoteCurrency, Intl.NumberFormat>();
const exchangeRateFormat = new Intl.NumberFormat('en-US', { useGrouping: false, minimumFractionDigits: 4, maximumFractionDigits: 4 });
const unitSuffix: Record<PriceUnit, string> = {
  share: '',
  'troy-ounce': '/oz',
  pound: '/lb',
  'metric-tonne': '/t',
  barrel: '/bbl',
  'million-btu': '/MMBtu',
  bushel: '/bu'
};

export function formatTickerPrice(quote: TickerQuote) {
  if (quote.assetClass === 'fx') return exchangeRateFormat.format(quote.price);
  let format = currencyFormats.get(quote.currency);
  if (!format) {
    format = new Intl.NumberFormat('en-US', { style: 'currency', currency: quote.currency, minimumFractionDigits: 2, maximumFractionDigits: 2 });
    currencyFormats.set(quote.currency, format);
  }
  return format.format(quote.price) + unitSuffix[quote.unit];
}
