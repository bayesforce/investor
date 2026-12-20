import type { IndexQuoteMetrics, IndexSnapshot } from './indexTypes.ts';

// Supplemental, authored design fixtures, NOT calculations from the sparse weekly chart.
// These illustrate daily OHLC and indicator states until a daily market-data adapter exists.
// Long-horizon returns and Alfred output remain unavailable rather than being simulated.
export function buildIndexQuoteFixtures(
  snapshots: readonly IndexSnapshot[]
): IndexQuoteMetrics[] {
  const round = (value: number) => Math.round(value * 100) / 100;
  return snapshots.map((point, rank) => {
    const phase = Math.sin(rank * 1.73 + 0.4);
    const open = round(point.previousClose * (1 + phase * 0.002));
    return {
      indexId: point.indexId,
      open,
      high: round(
        Math.max(open, point.level) * (1.002 + Math.abs(phase) * 0.004)
      ),
      low: round(
        Math.min(open, point.level) * (0.998 - Math.abs(phase) * 0.004)
      ),
      sma20: round(point.level / (1 + phase * 0.025)),
      sma50: round(point.level / (1 + phase * 0.06)),
      sma200: round(point.level / (1 + phase * 0.12)),
      rsi: round(50 + Math.sin(rank * 0.93 + 2.4) * 28),
      macd: round(point.level * phase * 0.003),
      macdSignal: round(point.level * phase * 0.002),
      stochastic: round(50 + Math.sin(rank * 1.41 + 0.8) * 40),
      cci: round(Math.sin(rank * 1.17 + 3.8) * 180),
      roc: round(phase * 6),
      atr: round(point.level * (0.008 + Math.abs(phase) * 0.008)),
      adx: round(15 + Math.abs(phase) * 30)
    };
  });
}
