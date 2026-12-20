# United States — metals data route

Reviewed **19 December 2026**. This page separates **local production/physical flows** from **exchange prices**. The selected USGS evidence covers gold, silver, copper, aluminium, zinc and iron ore only. A country absent from a USGS table is **not** assigned zero production.

## Observed USGS MCS 2026 production rows

| Metal and stage | Year | Value | Unit |
| --- | --- | ---: | --- |
| Aluminum — Smelter production | 2024 | 676 | thousand metric tons |
| Aluminum — Smelter production | 2025 | 660 | thousand metric tons |
| Copper — Mine production | 2024 | 1,050 | thousand metric tons |
| Copper — Mine production | 2025 | 1,000 | thousand metric tons |
| Copper — Refinery production | 2024 | 921 | thousand metric tons |
| Copper — Refinery production | 2025 | 850 | thousand metric tons |
| Gold — Mine production | 2024 | 163 | metric tons |
| Gold — Mine production | 2025 | 160 | metric tons |
| Iron Ore — Mine production: Iron content | 2024 | 28,600 | thousand metric tons |
| Iron Ore — Mine production: Iron content | 2025 | 24,000 | thousand metric tons |
| Iron Ore — Mine production: Usable ore | 2024 | 45,100 | thousand metric tons |
| Iron Ore — Mine production: Usable ore | 2025 | 38,000 | thousand metric tons |
| Silver — Mine production | 2024 | 1,050 | metric tons |
| Silver — Mine production | 2025 | 1,100 | metric tons |
| Zinc — Mine production | 2024 | 759 | thousand metric tons |
| Zinc — Mine production | 2025 | 670 | thousand metric tons |

The [raw selected rows](../evidence/usgs-mcs2026-selected-production.csv) retain USGS notes and rounding. Mine production, refinery output, smelter output, usable iron ore and iron content are different measures. The values above are **annual 2024–2025**, not current daily output.

## National and market data routes

| Source | What to collect | Grain, freshness and limitation |
| --- | --- | --- |
| [USGS MCS data release](https://www.usgs.gov/data/mineral-commodity-summaries-2026-data-release) | Free annual mine, refinery, smelter, reserves and selected U.S. statistics | The measured country rows below come from its CSV. For monthly U.S. supply/use, check USGS National Minerals Information Center series. |
| [CME/COMEX settlement](https://www.cmegroup.com/articles/faqs/access-to-cme-group-settlement-data-faq.html) | Free-to-view EOD gold, silver, copper, aluminium and zinc contract settlements | After midnight CT on website; [DataMine](https://www.cmegroup.com/market-data/datamine.html) and licensed feeds are paid. Contract month and roll rule required. |
| [CME depository reports](https://www.cmegroup.com/clearing/operations-and-deliveries/registrar-reports.html) | Gold/silver registered and eligible warehouse stocks and delivery reports | Warehouse stock is not U.S. production or free-float inventory. |
| [USITC DataWeb](https://dataweb.usitc.gov/) / [UN Comtrade](https://uncomtrade.org/docs/subscriptions/) | U.S. metal and ore trade by tariff/HS classification | Import value divided by mass is a unit value, not a comparable spot assessment. |

## How to join these data

COMEX futures are usually the most direct U.S. trading reference. A U.S. copper cathode, aluminium premium or steel input cost also depends on location and physical delivery terms. Keep price, basis/premium and FX as separate observations.

Use the [World Bank monthly reference prices](../evidence/world-bank-pink-sheet-metal-coverage.csv) for a common global long history. For trading or product display, specify venue, exact contract or physical assessment, unit, currency, time, and licence. The [price ladder](../price-ladder.md) gives published charges and the unresolved commercial rights.

[Metals overview](../README.md) · [Country index](README.md) · [Economic profile](../../01-real-economy-and-demographics/united-states.md) · [Fiscal profile](../../02-monetary-fiscal-and-sovereign/united-states.md).
