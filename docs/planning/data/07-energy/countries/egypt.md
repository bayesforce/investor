# Egypt — energy data route

**Research snapshot: 19 December 2026.** The measurements below are the latest nonblank values in selected downloaded sources. Annual OWID oil/gas production uses energy-equivalent TWh; JODI oil uses thousand barrels per day; JODI gas uses million cubic metres; Ember uses TWh per month. These are different units and boundaries.

## Observed annual energy

| Metric | Latest year | Value | Nonblank span |
| --- | ---: | ---: | --- |
| Oil production | 2025 | 307.901 TWh | 1900–2025, 126 nonblank years |
| Gas production | 2025 | 407.574 TWh | 1900–2025, 126 nonblank years |
| Electricity generation | 2025 | 245.710 TWh | 1985–2025, 41 nonblank years |
| Electricity demand | 2025 | 244.310 TWh | 2000–2025, 26 nonblank years |
| Coal generation | 2025 | 0.000 TWh | 1985–2025, 41 nonblank years |
| Gas generation | 2025 | 195.650 TWh | 1985–2025, 41 nonblank years |
| Solar generation | 2025 | 7.610 TWh | 1990–2025, 36 nonblank years |
| Wind generation | 2025 | 9.300 TWh | 1985–2025, 41 nonblank years |

[OWID annual extract](../evidence/owid-energy-selected-latest.csv). A source-reported zero is shown as zero; a missing row is shown as a gap. A nonblank span may include source-filled zero years, so its first year is not necessarily the first observed production. OWID republishes third-party data, so check source-level rights.

## Observed monthly electricity

| Series | Latest month | Value (TWh) |
| --- | --- | ---: |
| Total generation | 2026-06 | 23.113 |
| Demand | 2026-06 | 23.113 |
| Gas | 2026-06 | 17.288 |
| Solar | 2026-06 | 1.016 |
| Wind | 2026-06 | 1.057 |
| Hydro | 2026-06 | 1.512 |

[Ember monthly extract](../evidence/ember-monthly-electricity-selected-latest.csv). “Demand” and “Net imports” are source rows stored in the CSV’s `Generation (TWh)` field; preserve their row labels. These monthly observations are not power-market prices.

## Observed monthly oil and refinery

| JODI flow | Latest month | Value (thousand bbl/day) | Assessment code |
| --- | --- | ---: | ---: |
| No selected nonblank JODI Oil 2026 row | — | — | — |

[JODI Oil 2026 extract](../evidence/jodi-oil-2026-selected-latest.csv). Refinery **intake** is input; refined-product **output** is a different flow and can differ because of volume gain, blending and accounting. Assessment code 3 means not assessed, rather than verified.

## Observed monthly gas

| JODI flow | Latest month | Value (million m³) | Assessment code |
| --- | --- | ---: | ---: |
| Natural gas production | 2026-09 | 3085.200 | 1 |
| Natural gas imports | 2026-09 | 2756.000 | 1 |
| LNG imports | 2026-09 | 1673.000 | 1 |
| Natural gas exports | 2026-09 | 29.700 | 1 |
| LNG exports | 2026-09 | 0.000 | 1 |
| Observed gross inland deliveries | 2026-09 | 5797.750 | 1 |

[JODI Gas extract](../evidence/jodi-gas-selected-latest.csv). Million cubic metres and energy units require a calorific-value conversion; LNG imports are part of total imports, so do not sum them.

## Next national source checks

1. Identify the national energy/statistics ministry’s oil and gas production, refinery and electricity releases; record actual file/API access and release lag.
2. For electricity prices, locate the relevant ISO/TSO or power exchange and its bidding zone. A national average generation value is not a wholesale market price.
3. Compare JODI coverage with the country’s own reported refinery and gas flows before using gaps or zeros in analysis.

[Energy overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
