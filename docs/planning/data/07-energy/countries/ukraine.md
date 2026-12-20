# Ukraine — energy data route

**Research snapshot: 19 December 2026.** The measurements below are the latest nonblank values in selected downloaded sources. Annual OWID oil/gas production uses energy-equivalent TWh; JODI oil uses thousand barrels per day; JODI gas uses million cubic metres; Ember uses TWh per month. These are different units and boundaries.

## Observed annual energy

| Metric | Latest year | Value | Nonblank span |
| --- | ---: | ---: | --- |
| Oil production | 2024 | 0.000 TWh | 1992–2024, 33 nonblank years |
| Gas production | 2025 | 160.606 TWh | 1900–2025, 121 nonblank years |
| Electricity generation | 2022 | 111.510 TWh | 1985–2022, 38 nonblank years |
| Electricity demand | 2022 | 111.610 TWh | 1990–2022, 33 nonblank years |
| Coal generation | 2022 | 23.320 TWh | 1985–2022, 38 nonblank years |
| Gas generation | 2022 | 7.180 TWh | 1985–2022, 38 nonblank years |
| Solar generation | 2022 | 5.080 TWh | 1990–2022, 33 nonblank years |
| Wind generation | 2022 | 1.420 TWh | 1990–2022, 33 nonblank years |

[OWID annual extract](../evidence/owid-energy-selected-latest.csv). A source-reported zero is shown as zero; a missing row is shown as a gap. A nonblank span may include source-filled zero years, so its first year is not necessarily the first observed production. OWID republishes third-party data, so check source-level rights.

## Observed monthly electricity

| Series | Latest month | Value (TWh) |
| --- | --- | ---: |
| Total generation | 2022-09 | 7.611 |
| Demand | 2022-09 | 7.354 |
| Coal | 2022-09 | 2.049 |
| Gas | 2022-09 | 0.259 |
| Wind | 2022-09 | 0.479 |
| Hydro | 2022-09 | 0.474 |
| Nuclear | 2022-09 | 4.349 |
| Net imports | 2022-09 | -0.257 |

[Ember monthly extract](../evidence/ember-monthly-electricity-selected-latest.csv). “Demand” and “Net imports” are source rows stored in the CSV’s `Generation (TWh)` field; preserve their row labels. These monthly observations are not power-market prices.

## Observed monthly oil and refinery

| JODI flow | Latest month | Value (thousand bbl/day) | Assessment code |
| --- | --- | ---: | ---: |
| No selected nonblank JODI Oil 2026 row | — | — | — |

[JODI Oil 2026 extract](../evidence/jodi-oil-2026-selected-latest.csv). Refinery **intake** is input; refined-product **output** is a different flow and can differ because of volume gain, blending and accounting. Assessment code 3 means not assessed, rather than verified.

## Observed monthly gas

| JODI flow | Latest month | Value (million m³) | Assessment code |
| --- | --- | ---: | ---: |
| Natural gas production | 2022-01 | 1634.000 | 1 |
| Natural gas imports | 2022-01 | 233.000 | 1 |
| LNG imports | 2022-01 | 0.000 | 1 |
| Natural gas exports | 2022-01 | 17.000 | 1 |
| LNG exports | 2022-01 | 0.000 | 1 |
| Observed gross inland deliveries | 2022-01 | 3574.000 | 1 |
| Closing gas stocks | 2022-01 | 10922.000 | 1 |

[JODI Gas extract](../evidence/jodi-gas-selected-latest.csv). Million cubic metres and energy units require a calorific-value conversion; LNG imports are part of total imports, so do not sum them.

## Next national source checks

1. Identify the national energy/statistics ministry’s oil and gas production, refinery and electricity releases; record actual file/API access and release lag.
2. For electricity prices, locate the relevant ISO/TSO or power exchange and its bidding zone. A national average generation value is not a wholesale market price.
3. Compare JODI coverage with the country’s own reported refinery and gas flows before using gaps or zeros in analysis.

[Energy overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
