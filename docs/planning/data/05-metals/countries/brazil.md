# Brazil — metals data route

Reviewed **19 December 2026**. This page separates **local production/physical flows** from **exchange prices**. The selected USGS evidence covers gold, silver, copper, aluminium, zinc and iron ore only. A country absent from a USGS table is **not** assigned zero production.

## Observed USGS MCS 2026 production rows

| Metal and stage | Year | Value | Unit |
| --- | --- | ---: | --- |
| Aluminum — Smelter production | 2024 | 1,100 | thousand metric tons |
| Aluminum — Smelter production | 2025 | 1,200 | thousand metric tons |
| Gold — Mine production | 2024 | 82 | metric tons |
| Gold — Mine production | 2025 | 80 | metric tons |
| Iron Ore — Mine production: Iron content | 2024 | 268,000 | thousand metric tons |
| Iron Ore — Mine production: Iron content | 2025 | 260,000 | thousand metric tons |
| Iron Ore — Mine production: Usable ore | 2024 | 428,000 | thousand metric tons |
| Iron Ore — Mine production: Usable ore | 2025 | 420,000 | thousand metric tons |

The [raw selected rows](../evidence/usgs-mcs2026-selected-production.csv) retain USGS notes and rounding. Mine production, refinery output, smelter output, usable iron ore and iron content are different measures. The values above are **annual 2024–2025**, not current daily output.

## National and market data routes

| Source | What to collect | Grain, freshness and limitation |
| --- | --- | --- |
| [ANM mining economy and open data](https://www.gov.br/anm/pt-br/assuntos/economia-mineral/plataformas-interativas/ptbr), [open files](https://dadosabertos.anm.gov.br/) | Brazilian mine output/value by mineral and state, including iron ore | Check gross ore versus iron content, provisional revisions and jurisdiction. Not a daily metal quote. |
| [B3 gold futures specification](https://www.b3.com.br/pt_br/produtos-e-servicos/negociacao/commodities/ficha-do-produto-8AA8D0CC982C97FE01982D320A3A5A93.htm) | BRL gold future GLD product route | Cash settled future; inspect contract size, expiry and actual history/market-data rights. |
| [Comex Stat](https://comexstat.mdic.gov.br/en/home) / [UN Comtrade](https://uncomtrade.org/docs/subscriptions/) | Iron ore, bullion and base-metal export/import quantity/value | Exports depend on product/grade, port and freight; unit values are not Platts IODEX. |
| [USGS MCS](https://www.usgs.gov/data/mineral-commodity-summaries-2026-data-release) | Annual gold, aluminium and iron-ore selected country rows | The extract has no individually listed Brazilian copper/silver/zinc row; that is a coverage limit, not zero. |

## How to join these data

Brazilian iron ore is a core physical flow; distinguish ANM mine production, FOB Brazilian export value and a CFR-China assessment. Freight and Fe grade explain part of the spread. B3 gold futures are a separate market instrument.

Use the [World Bank monthly reference prices](../evidence/world-bank-pink-sheet-metal-coverage.csv) for a common global long history. For trading or product display, specify venue, exact contract or physical assessment, unit, currency, time, and licence. The [price ladder](../price-ladder.md) gives published charges and the unresolved commercial rights.

[Metals overview](../README.md) · [Country index](README.md) · [Economic profile](../../01-real-economy-and-demographics/brazil.md) · [Fiscal profile](../../02-monetary-fiscal-and-sovereign/brazil.md).
