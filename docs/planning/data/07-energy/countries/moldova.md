# Moldova — energy data route

**Research snapshot: 19 December 2026.** The measurements below are the latest nonblank values in selected downloaded sources. Annual OWID oil/gas production uses energy-equivalent TWh; JODI oil uses thousand barrels per day; JODI gas uses million cubic metres; Ember uses TWh per month. These are different units and boundaries.

## Observed annual energy

| Metric | Latest year | Value | Nonblank span |
| --- | ---: | ---: | --- |
| Oil production | 2024 | 0.000 TWh | 1992–2024, 33 nonblank years |
| Gas production | 2024 | 0.000 TWh | 1992–2024, 33 nonblank years |
| Electricity generation | 2025 | 6.160 TWh | 2000–2025, 26 nonblank years |
| Electricity demand | 2025 | 6.170 TWh | 2000–2025, 26 nonblank years |
| Coal generation | 2025 | 0.000 TWh | 2000–2025, 26 nonblank years |
| Gas generation | 2025 | 5.250 TWh | 2000–2025, 26 nonblank years |
| Solar generation | 2025 | 0.160 TWh | 2000–2025, 26 nonblank years |
| Wind generation | 2025 | 0.160 TWh | 2000–2025, 26 nonblank years |

[OWID annual extract](../evidence/owid-energy-selected-latest.csv). A source-reported zero is shown as zero; a missing row is shown as a gap. A nonblank span may include source-filled zero years, so its first year is not necessarily the first observed production. OWID republishes third-party data, so check source-level rights.

## Observed monthly electricity

| Series | Latest month | Value (TWh) |
| --- | --- | ---: |
| Total generation | 2026-11 | 0.223 |
| Demand | 2026-11 | 0.511 |
| Coal | 2026-11 | 0.0 |
| Gas | 2026-11 | 0.162 |
| Solar | 2026-11 | 0.037 |
| Wind | 2026-11 | 0.016 |
| Hydro | 2026-11 | 0.008 |
| Net imports | 2026-11 | 0.287 |

[Ember monthly extract](../evidence/ember-monthly-electricity-selected-latest.csv). “Demand” and “Net imports” are source rows stored in the CSV’s `Generation (TWh)` field; preserve their row labels. These monthly observations are not power-market prices.

## Observed monthly oil and refinery

| JODI flow | Latest month | Value (thousand bbl/day) | Assessment code |
| --- | --- | ---: | ---: |
| Total refined-product output | 2026-08 | 0.000 | 3 |

[JODI Oil 2026 extract](../evidence/jodi-oil-2026-selected-latest.csv). Refinery **intake** is input; refined-product **output** is a different flow and can differ because of volume gain, blending and accounting. Assessment code 3 means not assessed, rather than verified.

## Observed monthly gas

| JODI flow | Latest month | Value (million m³) | Assessment code |
| --- | --- | ---: | ---: |
| Natural gas production | 2026-03 | 0.000 | 1 |
| Natural gas imports | 2026-08 | 22.182 | 1 |
| LNG imports | 2026-03 | 0.000 | 1 |
| Natural gas exports | 2026-03 | 0.000 | 1 |
| LNG exports | 2026-03 | 0.000 | 1 |
| Observed gross inland deliveries | 2026-08 | 21.963 | 1 |
| Closing gas stocks | 2026-08 | 23.250 | 1 |

[JODI Gas extract](../evidence/jodi-gas-selected-latest.csv). Million cubic metres and energy units require a calorific-value conversion; LNG imports are part of total imports, so do not sum them.

## Next national source checks

1. Identify the national energy/statistics ministry’s oil and gas production, refinery and electricity releases; record actual file/API access and release lag.
2. For electricity prices, locate the relevant ISO/TSO or power exchange and its bidding zone. A national average generation value is not a wholesale market price.
3. Compare JODI coverage with the country’s own reported refinery and gas flows before using gaps or zeros in analysis.

[Energy overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
