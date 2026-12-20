import type { IndexObservation } from './indexTypes.ts';

export type IndexHistorySeed = Readonly<{
  level: number;
  day: number;
  month: number;
  ytd: number;
  year: number;
  cycle: number;
  amplitude: number;
}>;

export const indexPriceDate = '2026-12-18';
const time = (date: string) => Date.parse(`${date}T00:00:00Z`);
const iso = (timestamp: number) => new Date(timestamp).toISOString().slice(0, 10);
const round = (value: number) => Math.round(value * 100) / 100;

// Authored, deterministic paths anchored to the same closes used by the return columns.
// Weekly observations are supplemented by exact return reference dates; no render-time randomness.
export function buildIndexHistory(
  seed: IndexHistorySeed,
  endDate = indexPriceDate
): readonly IndexObservation[] {
  const end = time(endDate);
  const startDate = new Date(end);
  startDate.setUTCFullYear(startDate.getUTCFullYear() - 1);
  const monthDate = new Date(end);
  monthDate.setUTCMonth(monthDate.getUTCMonth() - 1);
  const anchors = [
    { timestamp: +startDate, close: seed.level / (1 + seed.year / 100) },
    { timestamp: time('2025-12-31'), close: seed.level / (1 + seed.ytd / 100) },
    { timestamp: +monthDate, close: seed.level / (1 + seed.month / 100) },
    { timestamp: end - 86_400_000, close: seed.level / (1 + seed.day / 100) },
    { timestamp: end, close: seed.level }
  ];
  const dates = new Set(anchors.map((point) => point.timestamp));
  for (const months of [3, 6]) {
    const reference = new Date(end);
    reference.setUTCMonth(reference.getUTCMonth() - months);
    dates.add(+reference);
  }
  for (let date = +startDate; date <= end; date += 86_400_000)
    if (new Date(date).getUTCDay() === 5) dates.add(date);
  return [...dates]
    .sort((a, b) => a - b)
    .map((timestamp) => {
      const segment = Math.max(
        0,
        anchors.findIndex(
          (point, i) =>
            i < anchors.length - 1 && timestamp >= point.timestamp && timestamp <= anchors[i + 1].timestamp
        )
      );
      const left = anchors[segment];
      const right = anchors[Math.min(segment + 1, anchors.length - 1)];
      const progress = (timestamp - left.timestamp) / Math.max(1, right.timestamp - left.timestamp);
      const trend = Math.exp(Math.log(left.close) * (1 - progress) + Math.log(right.close) * progress);
      const variation =
        Math.sin(Math.PI * progress) *
        (Math.sin(progress * Math.PI * 4 + seed.cycle) * 0.65 +
          Math.sin(progress * Math.PI * 9 + seed.cycle) * 0.35);
      return { date: iso(timestamp), close: round(trend * (1 + (variation * seed.amplitude) / 100)) };
    });
}

export function indexRisk(history: readonly IndexObservation[]) {
  const weekly = history.filter((point) => new Date(`${point.date}T00:00:00Z`).getUTCDay() === 5);
  const changes = weekly.slice(1).map((point, i) => Math.log(point.close / weekly[i].close));
  const mean = changes.reduce((sum, value) => sum + value, 0) / changes.length;
  const variance =
    changes.reduce((sum, value) => sum + (value - mean) ** 2, 0) / Math.max(1, changes.length - 1);
  let peak = history[0].close,
    drawdown = 0;
  for (const point of history) {
    peak = Math.max(peak, point.close);
    drawdown = Math.min(drawdown, (point.close / peak - 1) * 100);
  }
  const values = history.map((point) => point.close),
    high = Math.max(...values),
    low = Math.min(...values);
  return {
    volatility: round(Math.sqrt(variance * 52) * 100),
    drawdown: round(drawdown),
    belowHigh: round((history.at(-1)!.close / high - 1) * 100),
    low,
    high
  };
}

export function historyReturn(history: readonly IndexObservation[], referenceDate: string) {
  const reference =
    history.find((point) => point.date === referenceDate) ??
    history.filter((point) => point.date <= referenceDate).at(-1);
  return reference ? round((history.at(-1)!.close / reference.close - 1) * 100) : 0;
}
