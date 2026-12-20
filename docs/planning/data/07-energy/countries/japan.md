# Japan — energy data route

**Research snapshot: 19 December 2026.** The measurements below are the latest nonblank values in selected downloaded sources. Annual OWID oil/gas production uses energy-equivalent TWh; JODI oil uses thousand barrels per day; JODI gas uses million cubic metres; Ember uses TWh per month. These are different units and boundaries.

## Observed annual energy

| Metric | Latest year | Value | Nonblank span |
| --- | ---: | ---: | --- |
| Oil production | 2024 | 4.123 TWh | 1900–2024, 125 nonblank years |
| Gas production | 2024 | 22.045 TWh | 1900–2024, 125 nonblank years |
| Electricity generation | 2025 | 1029.860 TWh | 1985–2025, 41 nonblank years |
| Electricity demand | 2025 | 1029.860 TWh | 2000–2025, 26 nonblank years |
| Coal generation | 2025 | 330.080 TWh | 1985–2025, 41 nonblank years |
| Gas generation | 2025 | 337.570 TWh | 1985–2025, 41 nonblank years |
| Solar generation | 2025 | 101.060 TWh | 1965–2025, 61 nonblank years |
| Wind generation | 2025 | 12.850 TWh | 1965–2025, 61 nonblank years |

[OWID annual extract](../evidence/owid-energy-selected-latest.csv). A source-reported zero is shown as zero; a missing row is shown as a gap. A nonblank span may include source-filled zero years, so its first year is not necessarily the first observed production. OWID republishes third-party data, so check source-level rights.

## Observed monthly electricity

| Series | Latest month | Value (TWh) |
| --- | --- | ---: |
| Total generation | 2026-10 | 70.13 |
| Demand | 2026-10 | 70.13 |
| Coal | 2026-10 | 20.138 |
| Gas | 2026-10 | 19.506 |
| Solar | 2026-10 | 7.765 |
| Wind | 2026-10 | 1.22 |
| Hydro | 2026-10 | 4.826 |
| Nuclear | 2026-10 | 7.86 |

[Ember monthly extract](../evidence/ember-monthly-electricity-selected-latest.csv). “Demand” and “Net imports” are source rows stored in the CSV’s `Generation (TWh)` field; preserve their row labels. These monthly observations are not power-market prices.

## Observed monthly oil and refinery

| JODI flow | Latest month | Value (thousand bbl/day) | Assessment code |
| --- | --- | ---: | ---: |
| Crude oil production | 2026-09 | 2.211 | 2 |
| Total primary oil production | 2026-09 | 4.918 | 3 |
| Total primary refinery intake | 2026-09 | 2594.152 | 3 |
| Total refined-product output | 2026-09 | 2481.000 | 1 |
| Gasoline refinery output | 2026-09 | 713.677 | 1 |
| Gas/diesel refinery output | 2026-09 | 718.398 | 1 |
| Jet/kerosene refinery output | 2026-09 | 220.983 | 1 |

[JODI Oil 2026 extract](../evidence/jodi-oil-2026-selected-latest.csv). Refinery **intake** is input; refined-product **output** is a different flow and can differ because of volume gain, blending and accounting. Assessment code 3 means not assessed, rather than verified.

## Observed monthly gas

| JODI flow | Latest month | Value (million m³) | Assessment code |
| --- | --- | ---: | ---: |
| Natural gas production | 2026-09 | 125.000 | 2 |
| Natural gas imports | 2026-09 | 6411.000 | 1 |
| LNG imports | 2026-09 | 6411.000 | 1 |
| Natural gas exports | 2026-09 | 0.000 | 1 |
| LNG exports | 2026-09 | 0.000 | 1 |
| Observed gross inland deliveries | 2026-09 | 6129.000 | 1 |
| Closing gas stocks | 2026-09 | 7092.000 | 1 |

[JODI Gas extract](../evidence/jodi-gas-selected-latest.csv). Million cubic metres and energy units require a calorific-value conversion; LNG imports are part of total imports, so do not sum them.

## National and market routes

| Source | What it adds | Frequency, access and caution |
| --- | --- | --- |
| [METI petroleum statistics](https://www.meti.go.jp/statistics/tyo/sekiyuka/) | Monthly crude supply, refinery throughput and petroleum products | Official Japanese tables; confirm preliminary/final releases and exact download. |
| [Petroleum Association of Japan](https://www.paj.gr.jp/english/statis) | METI-linked preliminary monthly petroleum summaries | Free reports; publication source is METI. |
| [JEPX official spot market](https://www.jepx.jp/electricpower/market-data/spot/) | Day-ahead market price and area price | Public CSV/page route; distinguish national system price from area/settlement block. |
| [OCCTO](https://www.occto.or.jp/en/) | Grid supply-demand, interconnection and adequacy | Public reports; programmatic detail to verify. |

[Energy overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
