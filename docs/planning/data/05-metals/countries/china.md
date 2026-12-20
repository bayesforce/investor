# China — metals data route

Reviewed **19 December 2026**. This page separates **local production/physical flows** from **exchange prices**. The selected USGS evidence covers gold, silver, copper, aluminium, zinc and iron ore only. A country absent from a USGS table is **not** assigned zero production.

## Observed USGS MCS 2026 production rows

| Metal and stage | Year | Value | Unit |
| --- | --- | ---: | --- |
| Aluminum — Smelter production | 2024 | 44,000 | thousand metric tons |
| Aluminum — Smelter production | 2025 | 45,000 | thousand metric tons |
| Copper — Mine production | 2024 | 1,840 | thousand metric tons |
| Copper — Mine production | 2025 | 1,800 | thousand metric tons |
| Copper — Refinery production | 2024 | 12,400 | thousand metric tons |
| Copper — Refinery production | 2025 | 14,000 | thousand metric tons |
| Gold — Mine production | 2024 | 377 | metric tons |
| Gold — Mine production | 2025 | 380 | metric tons |
| Iron Ore — Mine production: Iron content | 2024 | 183,000 | thousand metric tons |
| Iron Ore — Mine production: Iron content | 2025 | 180,000 | thousand metric tons |
| Iron Ore — Mine production: Usable ore | 2024 | 293,000 | thousand metric tons |
| Iron Ore — Mine production: Usable ore | 2025 | 290,000 | thousand metric tons |
| Silver — Mine production | 2024 | 3,430 | metric tons |
| Silver — Mine production | 2025 | 3,400 | metric tons |
| Zinc — Mine production | 2024 | 4,000 | thousand metric tons |
| Zinc — Mine production | 2025 | 4,100 | thousand metric tons |

The [raw selected rows](../evidence/usgs-mcs2026-selected-production.csv) retain USGS notes and rounding. Mine production, refinery output, smelter output, usable iron ore and iron content are different measures. The values above are **annual 2024–2025**, not current daily output.

## National and market data routes

| Source | What to collect | Grain, freshness and limitation |
| --- | --- | --- |
| [SHFE reports](https://www.shfe.cn/eng/reports/index.html) | Public daily gold, silver, copper, aluminium and zinc futures/warehouse reports | Contract and date-level; delayed charts are at least 30 minutes behind. Commercial feed needs venue permission. |
| [Shanghai Gold Exchange reports](https://en.sge.com.cn/h5_data_DailyReport) | Free-to-view daily Chinese bullion trading and benchmark data | Physical bullion specifications and CNY units differ from SHFE futures or LBMA. |
| [National Bureau of Statistics](https://www.stats.gov.cn/english/) | Official industrial output and other production/economic indicators | Check commodity definition, province, reference month and revisions; not exchange prices. |
| [UN Comtrade](https://uncomtrade.org/docs/subscriptions/) | Official-reported Chinese ore, concentrate, refined-metal and scrap flows | Import dependency is not inferred from one exchange settlement. |

## How to join these data

Distinguish SHFE futures, SGE bullion and imported physical metal. Iron ore often references imported seaborne grade and CFR China; record Fe grade and delivery port. Chinese customs and industrial output help explain demand and supply, not a named spot assessment.

Use the [World Bank monthly reference prices](../evidence/world-bank-pink-sheet-metal-coverage.csv) for a common global long history. For trading or product display, specify venue, exact contract or physical assessment, unit, currency, time, and licence. The [price ladder](../price-ladder.md) gives published charges and the unresolved commercial rights.

[Metals overview](../README.md) · [Country index](README.md) · [Economic profile](../../01-real-economy-and-demographics/china.md) · [Fiscal profile](../../02-monetary-fiscal-and-sovereign/china.md).
