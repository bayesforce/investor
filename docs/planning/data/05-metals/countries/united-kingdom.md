# United Kingdom — metals data route

Reviewed **19 December 2026**. This page separates **local production/physical flows** from **exchange prices**. The selected USGS evidence covers gold, silver, copper, aluminium, zinc and iron ore only. A country absent from a USGS table is **not** assigned zero production.

## Observed USGS MCS 2026 production rows

| Metal and stage | Year | Value | Unit |
| --- | --- | ---: | --- |
| No separately named row in the selected extract | — | — | — |

The [raw selected rows](../evidence/usgs-mcs2026-selected-production.csv) retain USGS notes and rounding. Mine production, refinery output, smelter output, usable iron ore and iron content are different measures. The values above are **annual 2024–2025**, not current daily output.

## National and market data routes

| Source | What to collect | Grain, freshness and limitation |
| --- | --- | --- |
| [London Metal Exchange reports](https://www.lme.com/en/market-data/accessing-market-data/historical-data) | Copper, aluminium, zinc and other base-metal official/closing prices, futures and warehouse data | Current-year next-day reports are public as of this review; historical contract/year/report files start at $85. Official-price access changes are scheduled for July 2027. |
| [LBMA benchmark pages](https://www.lbma.org.uk/articles/lbma-benchmark-prices-data-tables-are-moving) | Gold and silver London benchmark prices | Daily display; historical portal access and commercial benchmark redistribution require separate terms. |
| [BGS UK minerals statistics](https://www.bgs.ac.uk/mineralsuk/statistics/uk/) | National production and trade statistics | UK market benchmarks do not imply UK mine output. |
| [HMRC UK Trade Info](https://www.uktradeinfo.com/) / [UN Comtrade](https://uncomtrade.org/docs/subscriptions/) | UK imports/exports of ore, bullion, refined metals and scrap | Preserve HS code and gross/net mass definitions. |

## How to join these data

London is a benchmark and warehouse centre. It would be misleading to treat a London cash price as UK mine production or a UK retail price. GBP conversion, VAT, fabrication charges and location premiums require their own records.

Use the [World Bank monthly reference prices](../evidence/world-bank-pink-sheet-metal-coverage.csv) for a common global long history. For trading or product display, specify venue, exact contract or physical assessment, unit, currency, time, and licence. The [price ladder](../price-ladder.md) gives published charges and the unresolved commercial rights.

[Metals overview](../README.md) · [Country index](README.md) · [Economic profile](../../01-real-economy-and-demographics/united-kingdom.md) · [Fiscal profile](../../02-monetary-fiscal-and-sovereign/united-kingdom.md).
