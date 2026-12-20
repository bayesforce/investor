import type { IndexQuoteMetrics } from '#lib/data/markets/indices/indexTypes.ts';
import type { IndexRow } from './indexView.ts';
import { formatLevel, formatReturn } from './indexFormatting.ts';

export type QuoteTab = 'price' | 'performance' | 'technical' | 'ratings';
export const quoteTabs: QuoteTab[] = [
  'price',
  'performance',
  'technical',
  'ratings'
];
export const quoteLabels: Record<QuoteTab, string> = {
  price: 'Price',
  performance: 'Performance',
  technical: 'Technical',
  ratings: 'Ratings'
};
export const quoteColumns = {
  price: [
    'level',
    'change',
    'day',
    'open',
    'close',
    'high',
    'low',
    'sentiment'
  ],
  performance: [
    'day',
    'week',
    'month',
    'quarter',
    'halfYear',
    'year',
    'twoYear',
    'fiveYear',
    'awayLow',
    'awayHigh',
    'yearLow',
    'yearHigh'
  ],
  technical: [
    'volatility',
    'sma20',
    'sma50',
    'sma200',
    'rsi',
    'macd',
    'macdSignal',
    'stochastic',
    'cci',
    'roc',
    'atr',
    'adx'
  ],
  ratings: [
    'summary',
    'movingAverages',
    'momentum',
    'macdRating',
    'cciRating',
    'alfred'
  ]
} as const;
export type QuoteColumn = (typeof quoteColumns)[QuoteTab][number];
export type QuoteSort = QuoteColumn | 'rank' | 'name' | 'market';
export type QuoteRow = IndexRow & { metrics?: IndexQuoteMetrics };
export type Rating = 'Strong Sell' | 'Sell' | 'Neutral' | 'Buy' | 'Strong Buy';
export const ratingColumns: readonly QuoteColumn[] = [
  'summary',
  'movingAverages',
  'momentum',
  'macdRating',
  'cciRating',
  'alfred'
];
export const labels: Record<QuoteColumn, string> = {
  level: 'LTP',
  change: '1D change',
  day: '1D change %',
  open: 'Open',
  close: 'Close',
  high: 'High',
  low: 'Low',
  sentiment: 'Sentiment',
  week: '1W',
  month: '1M',
  quarter: '3M',
  halfYear: '6M',
  year: '1Y',
  twoYear: '2Y',
  fiveYear: '5Y',
  awayLow: 'Away from 52W low',
  awayHigh: 'Away from 52W high',
  yearLow: '52W low',
  yearHigh: '52W high',
  volatility: 'Volatility',
  sma20: 'SMA 20',
  sma50: 'SMA 50',
  sma200: 'SMA 200',
  rsi: 'RSI (14)',
  macd: 'MACD (12,26)',
  macdSignal: 'Signal (9)',
  stochastic: 'Stoch %K (14)',
  cci: 'CCI (20)',
  roc: 'ROC (12)',
  atr: 'ATR (14)',
  adx: 'ADX (14)',
  summary: 'Technical summary',
  movingAverages: 'Moving averages',
  momentum: 'RSI',
  macdRating: 'MACD',
  cciRating: 'CCI',
  alfred: 'Alfred'
};
export const notes: Partial<Record<QuoteColumn, string>> = {
  day: 'Percentage change from the previous available session close. Local-currency price return.',
  week: 'One-week local-currency price return against the exact reference close; unavailable if that observation is missing.',
  month: 'One-month local-currency price return.',
  quarter: 'Three-month local-currency price return.',
  halfYear: 'Six-month local-currency price return.',
  year: 'One-year local-currency price return.',
  twoYear:
    'Two-year cumulative price return. Unavailable because this fixture contains only one year of observations.',
  fiveYear:
    'Five-year cumulative price return. Unavailable because this fixture contains only one year of observations.',
  open: 'Session opening level in index points. Authored OHLC fixture, not a reported market observation.',
  high: 'Session intraday high in index points. Authored OHLC fixture.',
  low: 'Session intraday low in index points. Authored OHLC fixture.',
  summary:
    'Equal-weight technical summary of moving averages, RSI, MACD and CCI. Inspect each rating for its inputs, thresholds and calculation. This is a derived design-data signal.',
  movingAverages:
    'Rule-based signal comparing the closing level with daily SMA 20, 50 and 200. Inspect a rating for its inputs and voting rule.',
  momentum:
    'Contrarian RSI (14) signal: oversold conditions lean Buy and overbought conditions lean Sell. Inspect a rating for exact thresholds.',
  macdRating:
    'Signal based on daily MACD (12,26) relative to its 9-period signal line. Inspect each rating for the values and neutral band.',
  cciRating:
    'Contrarian CCI (20) signal. Inspect a rating for its value and thresholds.',

  sma20:
    '20-session simple moving average in index points. Authored daily indicator fixture.',
  sma50:
    '50-session simple moving average in index points. Authored daily indicator fixture.',
  sma200:
    '200-session simple moving average in index points. Authored daily indicator fixture.',
  rsi: '14-session relative strength index, on a 0–100 scale. Authored daily indicator fixture.',
  macd: '12-session EMA minus 26-session EMA, in index points. Authored daily indicator fixture.',
  macdSignal:
    '9-session EMA of MACD, in index points. Authored daily indicator fixture.',
  cci: '20-session commodity channel index, dimensionless. Authored daily indicator fixture.',
  roc: '12-session rate of change in percent. Authored daily indicator fixture.',

  level:
    'Latest available closing level in index points; a live last trade is not connected.',
  close: 'Latest session close. LTP equals close in this closing snapshot.',
  change: 'Latest close minus previous session close, in index points.',
  sentiment:
    'Derived from the share of advancing constituents: below 20% very bearish, below 40% bearish, 40–60% neutral, above 60% bullish, above 80% very bullish.',
  volatility:
    'Annualized standard deviation of weekly log returns across the available year. Derived from the weekly design history.',
  yearLow:
    'Lowest available close over the year. Intraday 52-week coverage is unavailable.',
  yearHigh:
    'Highest available close over the year. Intraday 52-week coverage is unavailable.',
  awayLow:
    '(Latest close / lowest available 52-week close − 1) × 100. Close-based proxy.',
  awayHigh:
    '(Latest close / highest available 52-week close − 1) × 100. Close-based proxy; zero at the high and negative below it.',
  stochastic: 'Daily stochastic %K, 14 periods. Illustrative fixture.',
  atr: 'Daily average true range, 14 periods, in points. Illustrative fixture.',
  adx: 'Daily average directional index, 14 periods. Trend strength only, without direction. Illustrative fixture.',
  alfred:
    'Alfred has no connected recommendation model. No recommendation is generated.'
};
export const signedColumns: readonly QuoteColumn[] = [
  'change',
  'day',
  'week',
  'month',
  'quarter',
  'halfYear',
  'year',
  'twoYear',
  'fiveYear',
  'awayLow',
  'awayHigh',
  'roc'
];
const pointColumns: readonly QuoteColumn[] = [
  'level',
  'change',
  'open',
  'close',
  'high',
  'low',
  'yearLow',
  'yearHigh',
  'sma20',
  'sma50',
  'sma200',
  'macd',
  'macdSignal',
  'atr'
];
const rating = (score: number): Rating =>
  score <= -1.5
    ? 'Strong Sell'
    : score < -0.5
      ? 'Sell'
      : score <= 0.5
        ? 'Neutral'
        : score < 1.5
          ? 'Buy'
          : 'Strong Buy';
export function ratingDetail(
  row: QuoteRow,
  column: QuoteColumn
): { value: Rating | null; reason: string } {
  const m = row.metrics;
  if (column === 'alfred')
    return {
      value: null,
      reason:
        'Alfred’s recommendation model is not connected. No AI recommendation or rationale is available.'
    };
  if (!m)
    return {
      value: null,
      reason: 'Daily indicator coverage is unavailable for this index.'
    };
  const maVotes = [m.sma20, m.sma50, m.sma200].map((value) =>
    row.snapshot.level > value * 1.002
      ? 1
      : row.snapshot.level < value * 0.998
        ? -1
        : 0
  );
  const ma = (maVotes.reduce<number>((a, b) => a + b, 0) / 3) * 2;
  const rsi =
    m.rsi < 30 ? 2 : m.rsi < 40 ? 1 : m.rsi <= 60 ? 0 : m.rsi <= 70 ? -1 : -2;
  const macd =
    Math.abs(m.macd - m.macdSignal) < row.snapshot.level * 0.0001
      ? 0
      : m.macd > m.macdSignal
        ? 1
        : -1;
  const cci =
    m.cci < -100
      ? 2
      : m.cci < -50
        ? 1
        : m.cci <= 50
          ? 0
          : m.cci <= 100
            ? -1
            : -2;
  const scores: Partial<Record<QuoteColumn, number>> = {
    movingAverages: ma,
    momentum: rsi,
    macdRating: macd,
    cciRating: cci,
    summary: (ma + rsi + macd + cci) / 4
  };
  const reasons: Partial<Record<QuoteColumn, string>> = {
    movingAverages: `Close ${formatLevel(row.snapshot.level)} versus SMA 20 / 50 / 200: ${[m.sma20, m.sma50, m.sma200].map(formatLevel).join(' / ')}. Each average votes +1 above a 0.2% band, −1 below it, or 0 within it. Mean vote × 2.`,
    momentum: `RSI (14) is ${m.rsi.toFixed(2)}. Contrarian rule: below 30 strongly oversold (+2); 30–40 oversold (+1); 40–60 neutral; 60–70 overbought (−1); above 70 strongly overbought (−2).`,
    macdRating: `MACD ${formatLevel(m.macd)} versus signal ${formatLevel(m.macdSignal)}. Above signal votes +1; below votes −1; a difference under 0.01% of the index level is neutral.`,
    cciRating: `CCI (20) is ${m.cci.toFixed(2)}. Contrarian rule: below −100 scores +2; −100 to −50 scores +1; −50 to 50 neutral; 50 to 100 scores −1; above 100 scores −2.`,
    summary: `Equal-weight average of moving averages (${ma.toFixed(2)}), RSI (${rsi}), MACD (${macd}) and CCI (${cci}): ${((ma + rsi + macd + cci) / 4).toFixed(2)}. Scores ≤ −1.5 Strong Sell; < −0.5 Sell; −0.5 to 0.5 Neutral; < 1.5 Buy; ≥ 1.5 Strong Buy. Conflicting signals can offset each other.`
  };
  return { value: rating(scores[column] ?? 0), reason: reasons[column] ?? '' };
}
export function quoteValue(
  row: QuoteRow,
  column: QuoteSort
): string | number | null {
  const p = row.snapshot;
  if (column === 'rank') return row.rank;
  if (column === 'name') return row.definition.name;
  if (column === 'market') return row.definition.marketLabel;
  if (column === 'level' || column === 'close') return p.level;
  if (column === 'change') return p.level - p.previousClose;
  if (['day', 'month', 'quarter', 'year'].includes(column))
    return p.returns[column as 'day'];
  if (column === 'week' || column === 'halfYear') {
    const date = new Date(p.priceDate + 'T00:00:00Z');
    if (column === 'week') date.setUTCDate(date.getUTCDate() - 7);
    else date.setUTCMonth(date.getUTCMonth() - 6);
    const reference = p.history.find(
      (point) => point.date === date.toISOString().slice(0, 10)
    );
    return reference ? (p.level / reference.close - 1) * 100 : null;
  }
  if (column === 'twoYear' || column === 'fiveYear') return null;
  if (column === 'yearLow') return p.risk.low;
  if (column === 'yearHigh') return p.risk.high;
  if (column === 'awayLow') return (p.level / p.risk.low - 1) * 100;
  if (column === 'awayHigh') return (p.level / p.risk.high - 1) * 100;
  if (column === 'volatility') return p.risk.volatility;
  if (column === 'sentiment') {
    if (!p.breadth) return null;
    const share = (p.breadth.advancing / row.definition.constituents) * 100;
    return share < 20
      ? 'Very bearish'
      : share < 40
        ? 'Bearish'
        : share <= 60
          ? 'Neutral'
          : share <= 80
            ? 'Bullish'
            : 'Very bullish';
  }
  if (ratingColumns.includes(column)) return ratingDetail(row, column).value;
  return (
    row.metrics?.[column as keyof Omit<IndexQuoteMetrics, 'indexId'>] ?? null
  );
}
export function formatQuoteValue(row: QuoteRow, column: QuoteColumn) {
  const value = quoteValue(row, column);
  if (value === null) return column === 'alfred' ? 'Not available' : 'N/A';
  if (typeof value === 'string') return value;
  if (pointColumns.includes(column))
    return (column === 'change' && value > 0 ? '+' : '') + formatLevel(value);
  if (signedColumns.includes(column)) return formatReturn(value);
  return value.toFixed(2) + (column === 'volatility' ? '%' : '');
}
export function missingQuoteReason(column: QuoteColumn) {
  if (column === 'twoYear' || column === 'fiveYear')
    return 'The design dataset contains one year of history. This return is unavailable.';
  if (column === 'sentiment')
    return 'Constituent breadth is unavailable. No sentiment is inferred.';
  if (column === 'alfred')
    return 'Alfred’s recommendation model is not connected. No AI recommendation or rationale is available.';
  return 'Required observations are unavailable for this index.';
}
export function sortQuoteRows(
  rows: readonly QuoteRow[],
  key: QuoteSort,
  direction: 'asc' | 'desc'
) {
  const order: string[] = [
    'Very bearish',
    'Bearish',
    'Neutral',
    'Bullish',
    'Very bullish'
  ];
  const ratings: string[] = [
    'Strong Sell',
    'Sell',
    'Neutral',
    'Buy',
    'Strong Buy'
  ];
  return [...rows].sort((a, b) => {
    let left = quoteValue(a, key),
      right = quoteValue(b, key);
    if (left === null) return right === null ? a.rank - b.rank : 1;
    if (right === null) return -1;
    if (key === 'sentiment') {
      left = order.indexOf(String(left));
      right = order.indexOf(String(right));
    }
    if (ratingColumns.includes(key as QuoteColumn)) {
      left = ratings.indexOf(String(left));
      right = ratings.indexOf(String(right));
    }
    const result =
      typeof left === 'number' && typeof right === 'number'
        ? left - right
        : String(left).localeCompare(String(right));
    return (direction === 'asc' ? result : -result) || a.rank - b.rank;
  });
}
