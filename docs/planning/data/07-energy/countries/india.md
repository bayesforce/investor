# India — energy data route

**Research snapshot: 19 December 2026.** The measurements below are the latest nonblank values in selected downloaded sources. Annual OWID oil/gas production uses energy-equivalent TWh; JODI oil uses thousand barrels per day; JODI gas uses million cubic metres; Ember uses TWh per month. These are different units and boundaries.

## Observed annual energy

| Metric | Latest year | Value | Nonblank span |
| --- | ---: | ---: | --- |
| Oil production | 2025 | 370.668 TWh | 1900–2025, 126 nonblank years |
| Gas production | 2025 | 311.653 TWh | 1900–2025, 126 nonblank years |
| Electricity generation | 2025 | 2081.600 TWh | 1985–2025, 41 nonblank years |
| Electricity demand | 2025 | 2082.820 TWh | 2000–2025, 26 nonblank years |
| Coal generation | 2025 | 1474.150 TWh | 1985–2025, 41 nonblank years |
| Gas generation | 2025 | 48.540 TWh | 1985–2025, 41 nonblank years |
| Solar generation | 2025 | 195.990 TWh | 1971–2025, 55 nonblank years |
| Wind generation | 2025 | 103.980 TWh | 1965–2025, 61 nonblank years |

[OWID annual extract](../evidence/owid-energy-selected-latest.csv). A source-reported zero is shown as zero; a missing row is shown as a gap. A nonblank span may include source-filled zero years, so its first year is not necessarily the first observed production. OWID republishes third-party data, so check source-level rights.

## Observed monthly electricity

| Series | Latest month | Value (TWh) |
| --- | --- | ---: |
| Total generation | 2026-09 | 177.142 |
| Demand | 2026-09 | 177.71 |
| Coal | 2026-09 | 114.025 |
| Gas | 2026-09 | 3.937 |
| Solar | 2026-09 | 23.123 |
| Wind | 2026-09 | 9.922 |
| Hydro | 2026-09 | 19.921 |
| Nuclear | 2026-09 | 5.521 |
| Net imports | 2026-09 | 0.568 |

[Ember monthly extract](../evidence/ember-monthly-electricity-selected-latest.csv). “Demand” and “Net imports” are source rows stored in the CSV’s `Generation (TWh)` field; preserve their row labels. These monthly observations are not power-market prices.

## Observed monthly oil and refinery

| JODI flow | Latest month | Value (thousand bbl/day) | Assessment code |
| --- | --- | ---: | ---: |
| Crude oil production | 2026-03 | 556.080 | 3 |
| Total primary oil production | 2026-03 | 0.000 | 3 |
| Total primary refinery intake | 2026-03 | 0.000 | 3 |
| Total refined-product output | 2026-03 | 6374.000 | 3 |
| Gasoline refinery output | 2026-03 | 1165.031 | 3 |
| Gas/diesel refinery output | 2026-03 | 2605.729 | 3 |
| Jet/kerosene refinery output | 2026-03 | 317.394 | 3 |

[JODI Oil 2026 extract](../evidence/jodi-oil-2026-selected-latest.csv). Refinery **intake** is input; refined-product **output** is a different flow and can differ because of volume gain, blending and accounting. Assessment code 3 means not assessed, rather than verified.

## Observed monthly gas

| JODI flow | Latest month | Value (million m³) | Assessment code |
| --- | --- | ---: | ---: |
| Natural gas production | 2026-03 | 2893.190 | 1 |
| Natural gas imports | 2026-03 | 2888.260 | 1 |
| LNG imports | 2026-03 | 2888.260 | 1 |
| Natural gas exports | 2026-03 | 0.000 | 1 |
| LNG exports | 2026-03 | 0.000 | 1 |
| Observed gross inland deliveries | 2026-03 | 4810.100 | 1 |
| Closing gas stocks | 2024-09 | 278.540 | 1 |

[JODI Gas extract](../evidence/jodi-gas-selected-latest.csv). Million cubic metres and energy units require a calorific-value conversion; LNG imports are part of total imports, so do not sum them.

## National and market routes

| Source | What it adds | Frequency, access and caution |
| --- | --- | --- |
| [PPAC crude processing](https://ppac.gov.in/production/crude-processing) and [petroleum products](https://ppac.gov.in/production/petroleum-products) | Monthly refinery-by-refinery intake and product output; fiscal-year presentation | Free reports and downloads; provisional figures and no authenticated bulk API verified. |
| [PPAC indigenous crude](https://ppac.gov.in/production/indigenous-crude-oil) | Domestic crude/condensate output | Monthly, national release; separate from JODI's stale India submission. |
| [CEA/National Power Portal](https://www.cea.nic.in/divisionPage/530?lang=en) | Plant-level daily and monthly electricity generation | CEA says daily report at NPP, monthly tentative/actual report; coverage threshold matters. |
| [IEX day-ahead market](https://www.iexindia.com/market-data/day-ahead-market/market-snapshot?dp=YESTERDAY&fromDate=1&interval=ONE_FOURTH_HOUR&showGraph=true&toDate=1) | Indian wholesale MCP and volume | Public **15-minute blocks since 1 Apr 2022** on page; machine interface and reuse rights to verify. |

## Interpretation warning

India’s JODI March 2026 file reports **zero** total primary oil production and refinery intake while reporting positive crude production and refined output; those totals have assessment code 3 (not assessed). Treat them as inconsistent raw submissions. Use current PPAC reports for operations until reconciled.

[Energy overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
