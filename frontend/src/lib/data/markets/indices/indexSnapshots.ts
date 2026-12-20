import { buildIndexQuoteFixtures } from './indexQuoteFixtures.ts';
import { indexDefinitions } from './indexDefinitions.ts';
import {
  buildIndexHistory,
  historyReturn,
  indexPriceDate,
  indexRisk,
  type IndexHistorySeed
} from './buildIndexHistory.ts';
import type { IndexDataset, IndexSnapshot } from './indexTypes.ts';

// level, session return %, one-month %, YTD %, one-year %, breadth %, trailing P/E,
// P/B, dividend yield %, top-ten weight %, leading sector, sector weight %.
type ObservationSeed = readonly [
  number,
  number,
  number,
  number,
  number,
  number | null,
  number | null,
  number | null,
  number | null,
  number,
  string,
  number
];
const seeds: Record<string, ObservationSeed> = {
  'msci-acwi': [
    1024.36,
    0.42,
    1.86,
    13.48,
    15.26,
    null,
    22.1,
    3.1,
    1.78,
    24.6,
    'Information technology',
    25.8
  ],
  'msci-world': [
    4268.14,
    0.38,
    1.42,
    12.92,
    14.7,
    null,
    23.8,
    3.6,
    1.65,
    27.3,
    'Information technology',
    27.1
  ],
  'msci-em': [1248.67, 0.76, 3.21, 17.83, 19.12, null, 15.4, 1.9, 2.61, 32.4, 'Information technology', 28.2],
  'sp-500': [6248.36, 0.68, 2.14, 15.62, 17.38, 43, 25.6, 4.8, 1.24, 38.4, 'Information technology', 32.6],
  'nasdaq-100': [
    22684.72,
    1.12,
    3.86,
    20.48,
    23.16,
    58,
    31.2,
    7.1,
    0.68,
    51.7,
    'Information technology',
    52.4
  ],
  'dow-jones': [44876.21, 0.21, 0.86, 8.24, 9.62, 47, 23.4, 5.4, 1.62, 59.2, 'Financials', 23.8],
  'russell-2000': [2346.18, -0.34, -1.42, 5.62, 7.84, 37, null, 2.1, 1.38, 4.1, 'Industrials', 18.6],
  'nifty-50': [24862.35, 0.46, 1.72, 11.84, 13.26, 64, 22.4, 3.5, 1.23, 57.2, 'Financial services', 35.8],
  sensex: [81342.68, 0.41, 1.48, 10.92, 12.68, 63, 23.1, 3.7, 1.17, 67.4, 'Financial services', 37.2],
  'nikkei-225': [42186.74, -0.28, 2.36, 14.62, 16.48, 42, 21.8, 2.2, 1.72, 46.1, 'Technology', 46.2],
  topix: [3024.18, -0.12, 1.94, 12.18, 14.36, 46, 16.3, 1.5, 2.34, 23.4, 'Industrials', 24.6],
  'ftse-100': [8924.62, 0.32, 1.16, 8.68, 10.24, 57, 13.8, 1.9, 3.64, 49.8, 'Financials', 23.5],
  'csi-300': [4128.76, 0.84, 4.62, 16.74, 18.52, 72, 14.6, 1.6, 2.72, 39.2, 'Financials', 22.8],
  'sse-composite': [3428.54, 0.62, 3.48, 12.36, 14.82, 66, 14.2, 1.4, 2.91, 33.4, 'Financials', 26.2],
  taiex: [24816.38, 1.24, 5.16, 22.48, 26.12, 61, null, null, 2.38, 69.4, 'Semiconductors', 57.6],
  'hang-seng': [23486.92, 0.91, 4.12, 19.86, 23.42, 70, 11.8, 1.2, 3.42, 61.2, 'Financials', 32.4],
  'stoxx-600': [556.84, 0.27, 0.92, 9.62, 11.48, 56, 16.2, 2.1, 2.96, 24.2, 'Financials', 22.6],
  'euro-stoxx-50': [5428.16, 0.36, 1.28, 12.14, 14.36, 62, 15.8, 2.2, 2.84, 43.8, 'Industrials', 19.4],
  'dax-price': [8246.32, 0.48, 1.86, 13.62, 15.24, 65, 15.6, 1.9, 2.72, 62.4, 'Industrials', 29.6],
  'cac-40': [8046.74, -0.18, -0.64, 3.82, 5.46, 43, 16.1, 1.9, 2.88, 60.4, 'Consumer discretionary', 24.2],
  smi: [12684.32, 0.14, 0.76, 6.42, 8.16, 55, 19.4, 3.7, 2.81, 86.2, 'Healthcare', 36.8],
  'asx-200': [8614.76, 0.22, 1.38, 7.92, 9.64, 54, 19.2, 2.3, 3.42, 48.2, 'Financials', 33.6],
  'tsx-composite': [26482.54, 0.56, 2.62, 14.86, 17.24, 62, 17.8, 2.4, 2.78, 38.4, 'Financials', 31.2],
  'sp-bmv-ipc': [58642.18, -0.64, -2.36, 9.48, 11.72, 34, 15.6, 2.4, 2.42, 76.4, 'Consumer staples', 34.8],
  kospi: [2846.72, 0.78, 3.18, 13.64, 16.92, 63, 11.4, 0.9, 2.28, 52.8, 'Information technology', 38.4],
  sti: [3968.42, 0, 0.64, 6.84, 8.92, 50, 12.8, 1.2, 4.32, 78.6, 'Financials', 52.8],
  'nifty-500': [23142.86, 0.28, 1.24, 12.42, 14.82, 54, 26.2, 3.9, 1.08, 35.4, 'Financial services', 28.6],
  'nifty-midcap-150': [21846.52, -0.42, -1.86, 15.62, 18.48, 38, 34.8, 5.1, 0.72, 17.6, 'Industrials', 24.2],
  'nifty-smallcap-250': [17426.38, -0.68, -2.74, 9.84, 13.26, 32, 29.6, 3.6, 0.84, 12.4, 'Industrials', 22.8],
  'nifty-bank': [54286.74, 0.82, 3.16, 14.24, 16.82, 75, 15.2, 2.1, 0.96, 96.4, 'Banking', 100],
  'nifty-it': [38426.18, -1.14, -3.42, 4.86, 7.92, 20, 27.8, 7.2, 2.16, 100, 'Information technology', 100],
  'nifty-50-equal-weight': [
    31784.62,
    0.18,
    0.68,
    8.48,
    10.26,
    64,
    24.6,
    3.2,
    1.36,
    20,
    'Financial services',
    22
  ],
  'sp-500-equal-weight': [8124.48, 0.14, 0.86, 9.42, 11.68, 43, 19.8, 2.9, 1.82, 2.1, 'Industrials', 15.8],
  'phlx-semiconductor': [5846.72, 1.86, 6.42, 28.64, 32.18, 73, 34.2, 8.4, 0.62, 64.8, 'Semiconductors', 100],
  'sp-500-it': [4528.16, 1.26, 4.86, 24.18, 28.42, 65, 33.4, 9.2, 0.68, 79.6, 'Information technology', 100],
  'jpx-nikkei-400': [27486.32, -0.08, 1.86, 11.94, 13.82, 47, 16.8, 1.8, 2.12, 31.6, 'Industrials', 23.8],
  'ftse-250': [21684.52, -0.26, -1.18, 4.62, 6.84, 39, 13.2, 1.4, 3.18, 14.2, 'Financials', 34.6],
  'ftse-all-share': [4918.64, 0.16, 0.82, 7.64, 9.28, null, 13.6, 1.8, 3.52, 39.4, 'Financials', 26.4],
  chinext: [2486.34, 1.42, 6.18, 23.64, 27.92, 78, 32.8, 4.2, 0.74, 52.6, 'Industrials', 32.8],
  'taiwan-50': [21486.72, 1.38, 5.48, 24.86, 28.42, 66, 21.6, 3.4, 2.12, 85.4, 'Semiconductors', 68.2],
  'hang-seng-tech': [5628.14, 1.64, 7.12, 31.48, 35.86, 80, 24.2, 2.8, 0.48, 72.6, 'Technology', 100]
};

const closeTimes: Record<string, string> = {
  US: '21:00',
  IN: '10:00',
  JP: '06:30',
  GB: '16:30',
  CN: '07:00',
  TW: '05:30',
  HK: '08:00',
  EU: '16:30',
  DE: '16:30',
  FR: '16:30',
  CH: '16:30',
  AU: '05:00',
  CA: '21:00',
  MX: '21:00',
  KR: '06:30',
  SG: '09:00',
  GLOBAL: '22:00'
};
const valuationAsOf = '2026-11-30';

const snapshots: IndexSnapshot[] = indexDefinitions.map((index, rank) => {
  const [
    level,
    day,
    month,
    ytd,
    year,
    breadth,
    pe,
    pb,
    dividendYield,
    topTenWeight,
    leadingSector,
    sectorWeight
  ] = seeds[index.id];
  const date = index.id === 'ftse-all-share' ? '2026-12-17' : indexPriceDate;
  const seed: IndexHistorySeed = {
    level,
    day,
    month,
    ytd,
    year,
    cycle: rank * 0.71,
    amplitude:
      index.size === 'small' ? 13 : index.exposure === 'sector' ? 12 : index.region === 'Global' ? 6 : 9
  };
  const history = buildIndexHistory(seed, date);
  const end = new Date(`${date}T00:00:00Z`),
    previous = new Date(+end - 86_400_000),
    priorMonth = new Date(end),
    priorQuarter = new Date(end),
    priorYear = new Date(end);
  priorMonth.setUTCMonth(priorMonth.getUTCMonth() - 1);
  priorQuarter.setUTCMonth(priorQuarter.getUTCMonth() - 3);
  priorYear.setUTCFullYear(priorYear.getUTCFullYear() - 1);
  const iso = (value: Date) => value.toISOString().slice(0, 10);
  const advancing = breadth === null ? 0 : Math.round((index.constituents * breadth) / 100);
  const unchanged = Math.min(
    index.constituents - advancing,
    Math.max(0, Math.round(index.constituents * 0.02))
  );
  return {
    indexId: index.id,
    priceDate: date,
    asOf: `${date}T${closeTimes[index.market]}:00Z`,
    level,
    previousClose: history.find((point) => point.date === iso(previous))!.close,
    returns: {
      day: historyReturn(history, iso(previous)),
      month: historyReturn(history, iso(priorMonth)),
      quarter: historyReturn(history, iso(priorQuarter)),
      ytd: historyReturn(history, '2025-12-31'),
      year: historyReturn(history, iso(priorYear))
    },
    history,
    breadth:
      breadth === null
        ? null
        : {
            advancing,
            unchanged,
            declining: index.constituents - advancing - unchanged,
            above50Day: Math.round(index.constituents * Math.min(0.94, Math.max(0.12, (breadth + 4) / 100))),
            above200Day: Math.round(
              index.constituents * Math.min(0.95, Math.max(0.16, (55 + year * 0.7) / 100))
            )
          },
    valuation: { asOf: valuationAsOf, pe, pb, dividendYield },
    risk: indexRisk(history),
    topTenWeight,
    leadingSector,
    sectorWeight
  };
});

export const indicesDataset: IndexDataset = {
  mode: 'fixture',
  source: 'Investor design data',
  asOf: '2026-12-18T22:00:00Z',
  valuationAsOf,
  returnBasis: 'price',
  currencyBasis: 'local',
  definitions: indexDefinitions,
  snapshots,
  quoteMetrics: buildIndexQuoteFixtures(snapshots)
};
