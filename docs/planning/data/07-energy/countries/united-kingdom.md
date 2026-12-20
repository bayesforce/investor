# United Kingdom — energy data route

**Research snapshot: 19 December 2026.** The measurements below are the latest nonblank values in selected downloaded sources. Annual OWID oil/gas production uses energy-equivalent TWh; JODI oil uses thousand barrels per day; JODI gas uses million cubic metres; Ember uses TWh per month. These are different units and boundaries.

## Observed annual energy

| Metric | Latest year | Value | Nonblank span |
| --- | ---: | ---: | --- |
| Oil production | 2025 | 362.622 TWh | 1900–2025, 126 nonblank years |
| Gas production | 2025 | 299.322 TWh | 1900–2025, 126 nonblank years |
| Electricity generation | 2025 | 292.310 TWh | 1920–2025, 106 nonblank years |
| Electricity demand | 2025 | 321.380 TWh | 1990–2025, 36 nonblank years |
| Coal generation | 2025 | 0.330 TWh | 1920–2025, 106 nonblank years |
| Gas generation | 2025 | 90.910 TWh | 1920–2025, 106 nonblank years |
| Solar generation | 2025 | 19.320 TWh | 1920–2025, 106 nonblank years |
| Wind generation | 2025 | 85.840 TWh | 1920–2025, 106 nonblank years |

[OWID annual extract](../evidence/owid-energy-selected-latest.csv). A source-reported zero is shown as zero; a missing row is shown as a gap. A nonblank span may include source-filled zero years, so its first year is not necessarily the first observed production. OWID republishes third-party data, so check source-level rights.

## Observed monthly electricity

| Series | Latest month | Value (TWh) |
| --- | --- | ---: |
| Total generation | 2026-10 | 24.641 |
| Demand | 2026-10 | 25.896 |
| Coal | 2026-10 | 0.0 |
| Gas | 2026-10 | 6.363 |
| Solar | 2026-10 | 1.326 |
| Wind | 2026-10 | 8.603 |
| Hydro | 2026-10 | 0.647 |
| Nuclear | 2026-10 | 3.38 |
| Net imports | 2026-10 | 1.255 |

[Ember monthly extract](../evidence/ember-monthly-electricity-selected-latest.csv). “Demand” and “Net imports” are source rows stored in the CSV’s `Generation (TWh)` field; preserve their row labels. These monthly observations are not power-market prices.

## Observed monthly oil and refinery

| JODI flow | Latest month | Value (thousand bbl/day) | Assessment code |
| --- | --- | ---: | ---: |
| Crude oil production | 2026-09 | 491.148 | 1 |
| Total primary oil production | 2026-09 | 550.308 | 3 |
| Total primary refinery intake | 2026-09 | 989.197 | 3 |
| Total refined-product output | 2026-09 | 1044.000 | 1 |
| Gasoline refinery output | 2026-09 | 354.900 | 1 |
| Gas/diesel refinery output | 2026-09 | 349.128 | 1 |
| Jet/kerosene refinery output | 2026-09 | 69.869 | 2 |

[JODI Oil 2026 extract](../evidence/jodi-oil-2026-selected-latest.csv). Refinery **intake** is input; refined-product **output** is a different flow and can differ because of volume gain, blending and accounting. Assessment code 3 means not assessed, rather than verified.

## Observed monthly gas

| JODI flow | Latest month | Value (million m³) | Assessment code |
| --- | --- | ---: | ---: |
| Natural gas production | 2026-09 | 1995.000 | 1 |
| Natural gas imports | 2026-09 | 1555.000 | 1 |
| LNG imports | 2026-09 | 387.000 | 1 |
| Natural gas exports | 2026-09 | 852.000 | 1 |
| LNG exports | 2026-09 | 0.000 | 1 |
| Observed gross inland deliveries | 2026-09 | 2772.000 | 1 |
| Closing gas stocks | 2026-09 | 1535.000 | 1 |

[JODI Gas extract](../evidence/jodi-gas-selected-latest.csv). Million cubic metres and energy units require a calorific-value conversion; LNG imports are part of total imports, so do not sum them.

## National and market routes

| Source | What it adds | Frequency, access and caution |
| --- | --- | --- |
| [DESNZ Energy Trends oil tables](https://www.gov.uk/government/statistics/oil-and-oil-products-section-3-energy-trends) | **ET 3.12 monthly** refinery throughput and petroleum-product output; oil trade/stocks | Excel downloads; monthly data roughly two months in arrears. |
| [DESNZ Energy Trends](https://www.gov.uk/government/collections/energy-trends) | Monthly gas and electricity supply, fuel generation and use | National official statistics; series revisions must be retained. |
| [Elexon Insights API](https://developer.data.elexon.co.uk/) | Great Britain balancing, demand, generation, system prices and historical publications | Public keyless API; IRIS push stream requires account; BMRS data/API terms govern reuse. |
| [National Gas data](https://www.nationalgas.com/data-and-operations) | Gas transmission and demand/flow information | Dataset-specific access; gas hub prices are a different market product. |

[Energy overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
