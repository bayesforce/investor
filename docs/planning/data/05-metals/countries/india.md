# India — metals data route

Reviewed **19 December 2026**. This page separates **local production/physical flows** from **exchange prices**. The selected USGS evidence covers gold, silver, copper, aluminium, zinc and iron ore only. A country absent from a USGS table is **not** assigned zero production.

## Observed USGS MCS 2026 production rows

| Metal and stage | Year | Value | Unit |
| --- | --- | ---: | --- |
| Aluminum — Smelter production | 2024 | 4,200 | thousand metric tons |
| Aluminum — Smelter production | 2025 | 4,200 | thousand metric tons |
| Copper — Mine production | 2024 | 27 | thousand metric tons |
| Copper — Mine production | 2025 | 23 | thousand metric tons |
| Copper — Refinery production | 2024 | 545 | thousand metric tons |
| Copper — Refinery production | 2025 | 620 | thousand metric tons |
| Iron Ore — Mine production: Iron content | 2024 | 175,000 | thousand metric tons |
| Iron Ore — Mine production: Iron content | 2025 | 190,000 | thousand metric tons |
| Iron Ore — Mine production: Usable ore | 2024 | 282,000 | thousand metric tons |
| Iron Ore — Mine production: Usable ore | 2025 | 310,000 | thousand metric tons |
| Silver — Mine production | 2024 | 700 | metric tons |
| Silver — Mine production | 2025 | 800 | metric tons |
| Zinc — Mine production | 2024 | 866 | thousand metric tons |
| Zinc — Mine production | 2025 | 870 | thousand metric tons |

The [raw selected rows](../evidence/usgs-mcs2026-selected-production.csv) retain USGS notes and rounding. Mine production, refinery output, smelter output, usable iron ore and iron content are different measures. The values above are **annual 2024–2025**, not current daily output.

## National and market data routes

| Source | What to collect | Grain, freshness and limitation |
| --- | --- | --- |
| [Indian Bureau of Mines monthly statistics](https://ibm.gov.in/IBMPortal/pages/monthly-statistics-of-mineral-production---2026) | Free monthly production, value, grade/state tables and benchmark context in published files | Month and state, not a national live metal quote; revisions occur. Check whether ore, concentrate and metal content are being reported. |
| [MCX bhavcopy](https://classic.mcxindia.com/market-data/bhavcopy) | Free-to-view contract-level EOD gold, silver, copper, aluminium and zinc futures | Date, expiry, contract unit and settlement versus OHLC. Web download is not a licensed bulk/live feed. |
| [MCX market-data feed](https://www.mcxindia.com/technology/datafeed) | Licensed real-time and 1/2/5/10/15-minute delayed futures feeds | Data licence and transport both charged; ₹100,000/year internet or ₹150,000/year leased-line transport plus tax and tariff. |
| [RBI reserves](https://www.rbi.org.in/) and [UN Comtrade](https://uncomtrade.org/docs/subscriptions/) | Central-bank gold holdings and bilateral ore/refined-metal trade | Reserves are stocks, trade is a physical flow; neither is domestic exchange OHLCV. |

## How to join these data

Use IBM production for mining context; attach MCX contract EOD separately. Gold jewellery and retail bullion premiums need a separately specified domestic source and rights. INR conversion of a London/COMEX quote is a derived series, not an Indian physical quote.

Use the [World Bank monthly reference prices](../evidence/world-bank-pink-sheet-metal-coverage.csv) for a common global long history. For trading or product display, specify venue, exact contract or physical assessment, unit, currency, time, and licence. The [price ladder](../price-ladder.md) gives published charges and the unresolved commercial rights.

[Metals overview](../README.md) · [Country index](README.md) · [Economic profile](../../01-real-economy-and-demographics/india.md) · [Fiscal profile](../../02-monetary-fiscal-and-sovereign/india.md).
