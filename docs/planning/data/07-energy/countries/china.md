# China — energy data route

**Research snapshot: 19 December 2026.** The measurements below are the latest nonblank values in selected downloaded sources. Annual OWID oil/gas production uses energy-equivalent TWh; JODI oil uses thousand barrels per day; JODI gas uses million cubic metres; Ember uses TWh per month. These are different units and boundaries.

## Observed annual energy

| Metric | Latest year | Value | Nonblank span |
| --- | ---: | ---: | --- |
| Oil production | 2025 | 2513.092 TWh | 1900–2025, 126 nonblank years |
| Gas production | 2025 | 2641.234 TWh | 1900–2025, 126 nonblank years |
| Electricity generation | 2025 | 10583.360 TWh | 1985–2025, 41 nonblank years |
| Electricity demand | 2025 | 10563.900 TWh | 2000–2025, 26 nonblank years |
| Coal generation | 2025 | 5751.560 TWh | 1985–2025, 41 nonblank years |
| Gas generation | 2025 | 334.170 TWh | 1985–2025, 41 nonblank years |
| Solar generation | 2025 | 1174.960 TWh | 1971–2025, 55 nonblank years |
| Wind generation | 2025 | 1135.440 TWh | 1971–2025, 55 nonblank years |

[OWID annual extract](../evidence/owid-energy-selected-latest.csv). A source-reported zero is shown as zero; a missing row is shown as a gap. A nonblank span may include source-filled zero years, so its first year is not necessarily the first observed production. OWID republishes third-party data, so check source-level rights.

## Observed monthly electricity

| Series | Latest month | Value (TWh) |
| --- | --- | ---: |
| Total generation | 2026-10 | 860.346 |
| Demand | 2026-10 | 858.524 |
| Coal | 2026-10 | 433.652 |
| Gas | 2026-10 | 25.981 |
| Solar | 2026-10 | 112.077 |
| Wind | 2026-10 | 113.977 |
| Hydro | 2026-10 | 109.589 |
| Nuclear | 2026-10 | 45.396 |
| Net imports | 2026-10 | -1.822 |

[Ember monthly extract](../evidence/ember-monthly-electricity-selected-latest.csv). “Demand” and “Net imports” are source rows stored in the CSV’s `Generation (TWh)` field; preserve their row labels. These monthly observations are not power-market prices.

## Observed monthly oil and refinery

| JODI flow | Latest month | Value (thousand bbl/day) | Assessment code |
| --- | --- | ---: | ---: |
| Crude oil production | 2026-08 | 4352.566 | 3 |
| Total primary oil production | 2026-08 | 4352.566 | 3 |
| Total primary refinery intake | 2026-08 | 13247.075 | 3 |
| Total refined-product output | 2026-08 | 13256.331 | 3 |
| Gasoline refinery output | 2026-08 | 3231.371 | 3 |
| Gas/diesel refinery output | 2026-08 | 3626.195 | 3 |

[JODI Oil 2026 extract](../evidence/jodi-oil-2026-selected-latest.csv). Refinery **intake** is input; refined-product **output** is a different flow and can differ because of volume gain, blending and accounting. Assessment code 3 means not assessed, rather than verified.

## Observed monthly gas

| JODI flow | Latest month | Value (million m³) | Assessment code |
| --- | --- | ---: | ---: |
| Natural gas production | 2026-08 | 24120.000 | 3 |
| Natural gas imports | 2026-08 | 14458.000 | 3 |
| LNG imports | 2026-08 | 7224.000 | 3 |
| Natural gas exports | 2026-08 | 709.000 | 3 |
| LNG exports | 2026-08 | 267.000 | 3 |

[JODI Gas extract](../evidence/jodi-gas-selected-latest.csv). Million cubic metres and energy units require a calorific-value conversion; LNG imports are part of total imports, so do not sum them.

## National and market routes

| Source | What it adds | Frequency, access and caution |
| --- | --- | --- |
| [NBS energy production](https://www.stats.gov.cn/english/PressRelease/202609/t20260916_1965338.html) | Monthly crude, gas, electricity and crude processed by above-designated-size industry | Free release; industrial coverage is **not** all-economy output. |
| [NEA](https://english.www.gov.cn/state_council/2014/10/06/content_281474992893468.htm) / [NBS](https://www.stats.gov.cn/english/) | Generation capacity, fuel mix, consumption and policy releases | Official tables; exact machine access and translation need verification. |
| [JODI](https://www.jodidata.org/oil/database/data-downloads.aspx) | Monthly oil refinery intake/output and gas balances | Check latest month and assessment rather than assume M−1. |

## Interpretation warning

NBS monthly “industrial enterprises above designated size” is a reporting population, not a complete physical census. Avoid direct equality checks with JODI or OWID without boundary alignment.

[Energy overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
