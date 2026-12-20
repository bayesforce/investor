# Indonesia — energy data route

**Research snapshot: 19 December 2026.** The measurements below are the latest nonblank values in selected downloaded sources. Annual OWID oil/gas production uses energy-equivalent TWh; JODI oil uses thousand barrels per day; JODI gas uses million cubic metres; Ember uses TWh per month. These are different units and boundaries.

## Observed annual energy

| Metric | Latest year | Value | Nonblank span |
| --- | ---: | ---: | --- |
| Oil production | 2025 | 348.199 TWh | 1900–2025, 126 nonblank years |
| Gas production | 2025 | 718.172 TWh | 1900–2025, 126 nonblank years |
| Electricity generation | 2024 | 371.540 TWh | 1985–2024, 40 nonblank years |
| Electricity demand | 2024 | 372.500 TWh | 2000–2024, 25 nonblank years |
| Coal generation | 2024 | 228.430 TWh | 1985–2024, 40 nonblank years |
| Gas generation | 2024 | 68.780 TWh | 1985–2024, 40 nonblank years |
| Solar generation | 2024 | 1.350 TWh | 1971–2024, 54 nonblank years |
| Wind generation | 2024 | 0.470 TWh | 1965–2024, 60 nonblank years |

[OWID annual extract](../evidence/owid-energy-selected-latest.csv). A source-reported zero is shown as zero; a missing row is shown as a gap. A nonblank span may include source-filled zero years, so its first year is not necessarily the first observed production. OWID republishes third-party data, so check source-level rights.

## Observed monthly electricity

| Series | Latest month | Value (TWh) |
| --- | --- | ---: |
| No selected Ember monthly row | — | — |

[Ember monthly extract](../evidence/ember-monthly-electricity-selected-latest.csv). “Demand” and “Net imports” are source rows stored in the CSV’s `Generation (TWh)` field; preserve their row labels. These monthly observations are not power-market prices.

## Observed monthly oil and refinery

| JODI flow | Latest month | Value (thousand bbl/day) | Assessment code |
| --- | --- | ---: | ---: |
| Crude oil production | 2026-09 | 544.133 | 3 |
| Total primary oil production | 2026-09 | 572.333 | 3 |
| Total primary refinery intake | 2026-09 | 1032.033 | 3 |
| Total refined-product output | 2026-09 | 1032.033 | 3 |
| Gasoline refinery output | 2026-09 | 236.167 | 3 |
| Gas/diesel refinery output | 2026-09 | 413.067 | 3 |
| Jet/kerosene refinery output | 2026-09 | 50.567 | 3 |

[JODI Oil 2026 extract](../evidence/jodi-oil-2026-selected-latest.csv). Refinery **intake** is input; refined-product **output** is a different flow and can differ because of volume gain, blending and accounting. Assessment code 3 means not assessed, rather than verified.

## Observed monthly gas

| JODI flow | Latest month | Value (million m³) | Assessment code |
| --- | --- | ---: | ---: |
| Natural gas production | 2026-09 | 4905.000 | 3 |
| Natural gas imports | 2026-09 | 0.000 | 3 |
| LNG imports | 2023-05 | 0.000 | 3 |
| Natural gas exports | 2026-09 | 1259.000 | 3 |
| LNG exports | 2026-08 | 2.000 | 3 |
| Observed gross inland deliveries | 2026-09 | 3645.000 | 3 |
| Closing gas stocks | 2026-09 | 0.000 | 3 |

[JODI Gas extract](../evidence/jodi-gas-selected-latest.csv). Million cubic metres and energy units require a calorific-value conversion; LNG imports are part of total imports, so do not sum them.

## Next national source checks

1. Identify the national energy/statistics ministry’s oil and gas production, refinery and electricity releases; record actual file/API access and release lag.
2. For electricity prices, locate the relevant ISO/TSO or power exchange and its bidding zone. A national average generation value is not a wholesale market price.
3. Compare JODI coverage with the country’s own reported refinery and gas flows before using gaps or zeros in analysis.

[Energy overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
