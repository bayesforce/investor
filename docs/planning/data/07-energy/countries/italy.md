# Italy — energy data route

**Research snapshot: 19 December 2026.** The measurements below are the latest nonblank values in selected downloaded sources. Annual OWID oil/gas production uses energy-equivalent TWh; JODI oil uses thousand barrels per day; JODI gas uses million cubic metres; Ember uses TWh per month. These are different units and boundaries.

## Observed annual energy

| Metric | Latest year | Value | Nonblank span |
| --- | ---: | ---: | --- |
| Oil production | 2025 | 45.062 TWh | 1900–2025, 126 nonblank years |
| Gas production | 2025 | 32.644 TWh | 1900–2025, 126 nonblank years |
| Electricity generation | 2025 | 264.700 TWh | 1985–2025, 41 nonblank years |
| Electricity demand | 2025 | 311.600 TWh | 1990–2025, 36 nonblank years |
| Coal generation | 2025 | 3.730 TWh | 1985–2025, 41 nonblank years |
| Gas generation | 2025 | 125.050 TWh | 1985–2025, 41 nonblank years |
| Solar generation | 2025 | 44.630 TWh | 1965–2025, 61 nonblank years |
| Wind generation | 2025 | 21.480 TWh | 1965–2025, 61 nonblank years |

[OWID annual extract](../evidence/owid-energy-selected-latest.csv). A source-reported zero is shown as zero; a missing row is shown as a gap. A nonblank span may include source-filled zero years, so its first year is not necessarily the first observed production. OWID republishes third-party data, so check source-level rights.

## Observed monthly electricity

| Series | Latest month | Value (TWh) |
| --- | --- | ---: |
| Total generation | 2026-11 | 22.154 |
| Demand | 2026-11 | 24.456 |
| Coal | 2026-11 | 0.207 |
| Gas | 2026-11 | 13.494 |
| Solar | 2026-11 | 1.898 |
| Wind | 2026-11 | 2.981 |
| Hydro | 2026-11 | 1.744 |
| Net imports | 2026-11 | 2.302 |

[Ember monthly extract](../evidence/ember-monthly-electricity-selected-latest.csv). “Demand” and “Net imports” are source rows stored in the CSV’s `Generation (TWh)` field; preserve their row labels. These monthly observations are not power-market prices.

## Observed monthly oil and refinery

| JODI flow | Latest month | Value (thousand bbl/day) | Assessment code |
| --- | --- | ---: | ---: |
| Crude oil production | 2026-09 | 66.023 | 1 |
| Total primary oil production | 2026-09 | 70.270 | 3 |
| Total primary refinery intake | 2026-09 | 1414.384 | 3 |
| Total refined-product output | 2026-09 | 1472.000 | 1 |
| Gasoline refinery output | 2026-09 | 361.378 | 1 |
| Gas/diesel refinery output | 2026-09 | 609.482 | 2 |
| Jet/kerosene refinery output | 2026-09 | 109.795 | 1 |

[JODI Oil 2026 extract](../evidence/jodi-oil-2026-selected-latest.csv). Refinery **intake** is input; refined-product **output** is a different flow and can differ because of volume gain, blending and accounting. Assessment code 3 means not assessed, rather than verified.

## Observed monthly gas

| JODI flow | Latest month | Value (million m³) | Assessment code |
| --- | --- | ---: | ---: |
| Natural gas production | 2026-09 | 268.000 | 1 |
| Natural gas imports | 2026-09 | 4720.000 | 1 |
| LNG imports | 2026-09 | 1714.000 | 1 |
| Natural gas exports | 2026-09 | 21.000 | 1 |
| LNG exports | 2026-09 | 0.000 | 1 |
| Observed gross inland deliveries | 2026-09 | 4167.000 | 1 |
| Closing gas stocks | 2026-09 | 16905.000 | 1 |

[JODI Gas extract](../evidence/jodi-gas-selected-latest.csv). Million cubic metres and energy units require a calorific-value conversion; LNG imports are part of total imports, so do not sum them.

## Next national source checks

1. Identify the national energy/statistics ministry’s oil and gas production, refinery and electricity releases; record actual file/API access and release lag.
2. For electricity prices, locate the relevant ISO/TSO or power exchange and its bidding zone. A national average generation value is not a wholesale market price.
3. Compare JODI coverage with the country’s own reported refinery and gas flows before using gaps or zeros in analysis.

[Energy overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
