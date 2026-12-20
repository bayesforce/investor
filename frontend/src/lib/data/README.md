# Frontend design data

This directory holds temporary design datasets and explicitly sourced public reference data. The market design datasets are authored fixtures, not current market observations. Keep their origin explicit in code and documentation without adding mock-data badges or banners to the interface.

## Organization

| Folder | Data |
| --- | --- |
| `markets/` | Quotes, instruments, companies, fundamentals, and market views |
| `economic-atlas/` | Countries, regions, geography, population, industries, and economic series |
| `portfolios/` | Accounts, holdings, baskets, models, cash, trades, and portfolio analytics |
| `quant-studio/` | Projects, datasets, models, strategies, experiments, and execution results |

Add each screen's datasets as that screen is developed. Do not populate unfinished routes with arbitrary example content. The first dataset is `markets/tickerQuotes.ts`.

`markets/indices/` supplies the equity indices browser and initial detail workspaces. Its 41 definitions cover global and regional benchmarks, national indices, size segments, sectors, and weighting strategies. There are 26 curated key indices. Authored closing paths anchor daily, monthly, calendar-year, and annual returns to the same observations used by charts. Breadth and concentration are authored snapshot fields; volatility and observed-close drawdown are derived from those histories. Price and valuation dates are separate. Include null breadth and valuation coverage, zero and negative movements, and an older available close when reviewing the interface. `indexQuoteFixtures.ts` adds clearly authored daily OHLC and technical indicator values for the Quotes design. These are not calculated from sparse weekly history. Technical ratings are derived from explicit rules; long-horizon returns and Alfred output remain unavailable. Provider resource links describe index identities and do not attribute authored values to providers.

The exception is [`economic-atlas/geography/`](economic-atlas/geography/README.md): its world place catalogue and manifest describe tiled Natural Earth geography and the geoBoundaries India district pilot, with locally served archives, lazy country catalogues and explicit release, licence and coverage information. It is real generalized geographic reference data, not a design fixture.

## Dataset conventions

- Use typed TypeScript modules. Keep source-independent record types separate from authored fixture values. Import individual datasets, not a root barrel that pulls every screen's data into the application.
- Use stable, explicit entity IDs. A company and its securities are different records. Reuse IDs and records across datasets instead of duplicating slightly different versions of the same entity. Custom ticker selections, for example, reference the same instrument records as their market categories.
- Store numeric values as numbers with explicit units, currency codes, and precision conventions. Format currency symbols, separators, percentages, and unit labels in the presenting capability. Keep `0` distinct from missing data; use `null` plus an explanation when a value is unavailable.
- Give datasets a fixed ISO 8601 as-of timestamp and explicit fixture provenance. Never label authored figures as a real provider's reported data. Specify reporting periods, publication times, and `reported`, `derived`, `estimated`, or `scenario` classification where the screen needs them; scenario inputs must remain separate from observations.
- Make values internally coherent. Holdings, cash, allocations, returns, and aggregates should reconcile. Forecasts and experiments should retain their assumptions. Time series should use ordered dates, consistent frequencies, and reproducible values rather than changing on each render.
- Include enough variation for realistic tables and charts: different countries, sectors, exchanges, currencies, sizes, positive/negative/zero movements, and long names. Add missing, stale, empty, and other relevant cases alongside a screen when those states are being designed.
- Treat imported datasets as read-only. Keep edits in workspace state so changing one tab cannot mutate the shared fixture seen by another tab.
- Navigation labels, icons, control options, and user-entered session state belong with their capabilities, not in this dataset directory.

## Data handoff

Compose fixtures at the route/layout or feature container and pass typed records into presentation components. The ticker demonstrates this: the workspace layout supplies `tickerQuoteSnapshot.quotes` to `TickerTape`, which owns display formatting and interaction.

When data services are available, replace that composition input with a loader or service adapter supplying the same screen contract. Backend services will access the data lake and enforce identity, permissions, and licensing; browser components must not hold lake credentials or connect to storage directly. Keep the real service's sources, timestamps, coverage, and failure states intact. Do not silently fall back to fixtures after an API failure.
