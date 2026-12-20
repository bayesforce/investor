# South Korea — energy data route

**Research snapshot: 19 December 2026.** The measurements below are the latest nonblank values in selected downloaded sources. Annual OWID oil/gas production uses energy-equivalent TWh; JODI oil uses thousand barrels per day; JODI gas uses million cubic metres; Ember uses TWh per month. These are different units and boundaries.

## Observed annual energy

| Metric | Latest year | Value | Nonblank span |
| --- | ---: | ---: | --- |
| Oil production | 2024 | 0.000 TWh | 1980–2024, 45 nonblank years |
| Gas production | 2024 | 0.000 TWh | 1900–2024, 125 nonblank years |
| Electricity generation | 2025 | 624.660 TWh | 1985–2025, 41 nonblank years |
| Electricity demand | 2025 | 624.660 TWh | 2000–2025, 26 nonblank years |
| Coal generation | 2025 | 194.530 TWh | 1985–2025, 41 nonblank years |
| Gas generation | 2025 | 174.580 TWh | 1985–2025, 41 nonblank years |
| Solar generation | 2025 | 37.800 TWh | 1971–2025, 55 nonblank years |
| Wind generation | 2025 | 3.640 TWh | 1971–2025, 55 nonblank years |

[OWID annual extract](../evidence/owid-energy-selected-latest.csv). A source-reported zero is shown as zero; a missing row is shown as a gap. A nonblank span may include source-filled zero years, so its first year is not necessarily the first observed production. OWID republishes third-party data, so check source-level rights.

## Observed monthly electricity

| Series | Latest month | Value (TWh) |
| --- | --- | ---: |
| Total generation | 2026-09 | 47.529 |
| Demand | 2026-09 | 47.529 |
| Coal | 2026-09 | 16.334 |
| Gas | 2026-09 | 10.034 |
| Solar | 2026-09 | 4.072 |
| Wind | 2026-09 | 0.214 |
| Hydro | 2026-09 | 0.211 |
| Nuclear | 2026-09 | 15.086 |

[Ember monthly extract](../evidence/ember-monthly-electricity-selected-latest.csv). “Demand” and “Net imports” are source rows stored in the CSV’s `Generation (TWh)` field; preserve their row labels. These monthly observations are not power-market prices.

## Observed monthly oil and refinery

| JODI flow | Latest month | Value (thousand bbl/day) | Assessment code |
| --- | --- | ---: | ---: |
| Crude oil production | 2026-09 | 0.000 | 1 |
| Total primary oil production | 2026-09 | 24.420 | 3 |
| Total primary refinery intake | 2026-09 | 3376.811 | 3 |
| Total refined-product output | 2026-09 | 3424.000 | 1 |
| Gasoline refinery output | 2026-09 | 526.585 | 1 |
| Gas/diesel refinery output | 2026-09 | 966.319 | 1 |
| Jet/kerosene refinery output | 2026-09 | 462.319 | 1 |

[JODI Oil 2026 extract](../evidence/jodi-oil-2026-selected-latest.csv). Refinery **intake** is input; refined-product **output** is a different flow and can differ because of volume gain, blending and accounting. Assessment code 3 means not assessed, rather than verified.

## Observed monthly gas

| JODI flow | Latest month | Value (million m³) | Assessment code |
| --- | --- | ---: | ---: |
| Natural gas production | 2026-08 | 0.000 | 1 |
| Natural gas imports | 2026-08 | 4969.000 | 1 |
| LNG imports | 2026-08 | 4969.000 | 1 |
| Natural gas exports | 2026-08 | 0.000 | 1 |
| LNG exports | 2026-08 | 0.000 | 1 |
| Observed gross inland deliveries | 2026-08 | 4281.000 | 1 |
| Closing gas stocks | 2026-08 | 4111.000 | 1 |

[JODI Gas extract](../evidence/jodi-gas-selected-latest.csv). Million cubic metres and energy units require a calorific-value conversion; LNG imports are part of total imports, so do not sum them.

## Next national source checks

1. Identify the national energy/statistics ministry’s oil and gas production, refinery and electricity releases; record actual file/API access and release lag.
2. For electricity prices, locate the relevant ISO/TSO or power exchange and its bidding zone. A national average generation value is not a wholesale market price.
3. Compare JODI coverage with the country’s own reported refinery and gas flows before using gaps or zeros in analysis.

[Energy overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
