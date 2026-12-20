# United States — energy data route

**Research snapshot: 19 December 2026.** The measurements below are the latest nonblank values in selected downloaded sources. Annual OWID oil/gas production uses energy-equivalent TWh; JODI oil uses thousand barrels per day; JODI gas uses million cubic metres; Ember uses TWh per month. These are different units and boundaries.

## Observed annual energy

| Metric | Latest year | Value | Nonblank span |
| --- | ---: | ---: | --- |
| Oil production | 2025 | 10349.585 TWh | 1900–2025, 126 nonblank years |
| Gas production | 2025 | 10737.427 TWh | 1900–2025, 126 nonblank years |
| Electricity generation | 2025 | 4519.790 TWh | 1985–2025, 41 nonblank years |
| Electricity demand | 2025 | 4535.810 TWh | 2000–2025, 26 nonblank years |
| Coal generation | 2025 | 737.150 TWh | 1985–2025, 41 nonblank years |
| Gas generation | 2025 | 1807.340 TWh | 1985–2025, 41 nonblank years |
| Solar generation | 2025 | 388.820 TWh | 1983–2025, 43 nonblank years |
| Wind generation | 2025 | 464.390 TWh | 1983–2025, 43 nonblank years |

[OWID annual extract](../evidence/owid-energy-selected-latest.csv). A source-reported zero is shown as zero; a missing row is shown as a gap. A nonblank span may include source-filled zero years, so its first year is not necessarily the first observed production. OWID republishes third-party data, so check source-level rights.

## Observed monthly electricity

| Series | Latest month | Value (TWh) |
| --- | --- | ---: |
| Total generation | 2026-10 | 354.358 |
| Demand | 2026-10 | 355.175 |
| Coal | 2026-10 | 51.251 |
| Gas | 2026-10 | 148.781 |
| Solar | 2026-10 | 36.285 |
| Wind | 2026-10 | 36.825 |
| Hydro | 2026-10 | 14.293 |
| Nuclear | 2026-10 | 60.04 |
| Net imports | 2026-10 | 0.817 |

[Ember monthly extract](../evidence/ember-monthly-electricity-selected-latest.csv). “Demand” and “Net imports” are source rows stored in the CSV’s `Generation (TWh)` field; preserve their row labels. These monthly observations are not power-market prices.

## Observed monthly oil and refinery

| JODI flow | Latest month | Value (thousand bbl/day) | Assessment code |
| --- | --- | ---: | ---: |
| Crude oil production | 2026-09 | 13952.700 | 1 |
| Total primary oil production | 2026-09 | 23361.067 | 2 |
| Total primary refinery intake | 2026-09 | 18253.733 | 1 |
| Total refined-product output | 2026-09 | 24341.200 | 2 |
| Gasoline refinery output | 2026-09 | 9428.933 | 2 |
| Gas/diesel refinery output | 2026-09 | 5183.733 | 1 |
| Jet/kerosene refinery output | 2026-09 | 1880.567 | 1 |

[JODI Oil 2026 extract](../evidence/jodi-oil-2026-selected-latest.csv). Refinery **intake** is input; refined-product **output** is a different flow and can differ because of volume gain, blending and accounting. Assessment code 3 means not assessed, rather than verified.

## Observed monthly gas

| JODI flow | Latest month | Value (million m³) | Assessment code |
| --- | --- | ---: | ---: |
| Natural gas production | 2026-09 | 101561.000 | 1 |
| Natural gas imports | 2026-09 | 6441.000 | 2 |
| LNG imports | 2026-09 | 0.000 | 2 |
| Natural gas exports | 2026-09 | 24785.000 | 1 |
| LNG exports | 2026-09 | 15538.000 | 1 |
| Observed gross inland deliveries | 2026-09 | 74930.000 | 1 |
| Closing gas stocks | 2026-09 | 99558.000 | 1 |

[JODI Gas extract](../evidence/jodi-gas-selected-latest.csv). Million cubic metres and energy units require a calorific-value conversion; LNG imports are part of total imports, so do not sum them.

## National and market routes

| Source | What it adds | Frequency, access and caution |
| --- | --- | --- |
| [EIA Open Data](https://www.eia.gov/opendata/) | Oil/gas production, weekly refinery inputs and utilization, product output, retail prices, grid generation/load | Free key; JSON max 5,000 rows/request. Frequency is series-specific. |
| [EIA Weekly Petroleum Status Report](https://www.eia.gov/petroleum/supply/weekly/) | Crude/product stocks, refinery crude input, utilization, gasoline/distillate/jet output | Weekly national/PADD estimates; monthly data supersede or revise some estimates. |
| [EIA electricity RTO data](https://www.eia.gov/opendata/documentation.php) | Balancing-authority load, generation, interchange and price where published | Hourly route, plus monthly retail and plant data; select exact API facets. |
| [ISO/RTO market portals](https://www.ferc.gov/industries-data/electric/power-sales-and-markets/rtos-and-isos) | Nodal/zone day-ahead and real-time electricity prices | Markets and licences differ; no single US national power spot price. |

[Energy overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
