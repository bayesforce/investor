# Japan — metals data route

Reviewed **19 December 2026**. This page separates **local production/physical flows** from **exchange prices**. The selected USGS evidence covers gold, silver, copper, aluminium, zinc and iron ore only. A country absent from a USGS table is **not** assigned zero production.

## Observed USGS MCS 2026 production rows

| Metal and stage | Year | Value | Unit |
| --- | --- | ---: | --- |
| Copper — Mine production | 2024 | — (source dash) | thousand metric tons |
| Copper — Mine production | 2025 | — (source dash) | thousand metric tons |
| Copper — Refinery production | 2024 | 1,570 | thousand metric tons |
| Copper — Refinery production | 2025 | 1,400 | thousand metric tons |

The source uses a dash for Japan copper mine production in 2024 and 2025. It does **not** establish zero output.

The [raw selected rows](../evidence/usgs-mcs2026-selected-production.csv) retain USGS notes and rounding. Mine production, refinery output, smelter output, usable iron ore and iron content are different measures. The values above are **annual 2024–2025**, not current daily output.

## National and market data routes

| Source | What to collect | Grain, freshness and limitation |
| --- | --- | --- |
| [JPX/OSE derivatives references](https://www.jpx.co.jp/english/markets/derivatives/reference/) | Recent gold and silver futures and other exchange reference files | Public historic display is short (recent four business days); licensed corporate delivery via [J-Quants Pro](https://www.jpx.co.jp/english/corporate/news/news-releases/6020/20260928-01.html). |
| [METI industrial production statistics](https://www.meti.go.jp/statistics/tyo/seidou/) | Japanese output of selected manufactured products and materials | Identify specific metal product/units; not a mine-production series or futures price. |
| [Japan customs trade statistics](https://www.customs.go.jp/toukei/info/index_e.htm) / [UN Comtrade](https://uncomtrade.org/docs/subscriptions/) | Iron ore, concentrates, refined metals and bullion imports/exports | Important for a large metal-processing economy; values and volumes must be kept separate. |
| [USGS MCS](https://www.usgs.gov/data/mineral-commodity-summaries-2026-data-release) | Annual copper-refinery production in the sampled extract | A dash in mine-production rows is missing/not separately estimated, not numeric zero. |

## How to join these data

Japan's significant refined copper activity can coexist with no separately reported mine-production value in the selected USGS rows. Treat processing, domestic production, imported inputs and OSE futures as distinct datasets. JPY price conversion of an overseas benchmark is a derived series.

Use the [World Bank monthly reference prices](../evidence/world-bank-pink-sheet-metal-coverage.csv) for a common global long history. For trading or product display, specify venue, exact contract or physical assessment, unit, currency, time, and licence. The [price ladder](../price-ladder.md) gives published charges and the unresolved commercial rights.

[Metals overview](../README.md) · [Country index](README.md) · [Economic profile](../../01-real-economy-and-demographics/japan.md) · [Fiscal profile](../../02-monetary-fiscal-and-sovereign/japan.md).
