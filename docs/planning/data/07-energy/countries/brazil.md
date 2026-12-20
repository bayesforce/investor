# Brazil — energy data route

**Research snapshot: 19 December 2026.** The measurements below are the latest nonblank values in selected downloaded sources. Annual OWID oil/gas production uses energy-equivalent TWh; JODI oil uses thousand barrels per day; JODI gas uses million cubic metres; Ember uses TWh per month. These are different units and boundaries.

## Observed annual energy

| Metric | Latest year | Value | Nonblank span |
| --- | ---: | ---: | --- |
| Oil production | 2025 | 2367.314 TWh | 1900–2025, 126 nonblank years |
| Gas production | 2025 | 265.682 TWh | 1900–2025, 126 nonblank years |
| Electricity generation | 2025 | 750.530 TWh | 1985–2025, 41 nonblank years |
| Electricity demand | 2025 | 762.120 TWh | 2000–2025, 26 nonblank years |
| Coal generation | 2025 | 17.190 TWh | 1985–2025, 41 nonblank years |
| Gas generation | 2025 | 54.850 TWh | 1985–2025, 41 nonblank years |
| Solar generation | 2025 | 88.640 TWh | 1990–2025, 36 nonblank years |
| Wind generation | 2025 | 117.580 TWh | 1985–2025, 41 nonblank years |

[OWID annual extract](../evidence/owid-energy-selected-latest.csv). A source-reported zero is shown as zero; a missing row is shown as a gap. A nonblank span may include source-filled zero years, so its first year is not necessarily the first observed production. OWID republishes third-party data, so check source-level rights.

## Observed monthly electricity

| Series | Latest month | Value (TWh) |
| --- | --- | ---: |
| Total generation | 2026-10 | 67.811 |
| Demand | 2026-10 | 67.811 |
| Coal | 2026-10 | 0.669 |
| Gas | 2026-10 | 5.436 |
| Solar | 2026-10 | 11.02 |
| Wind | 2026-10 | 10.028 |
| Hydro | 2026-10 | 34.021 |
| Nuclear | 2026-10 | 1.009 |

[Ember monthly extract](../evidence/ember-monthly-electricity-selected-latest.csv). “Demand” and “Net imports” are source rows stored in the CSV’s `Generation (TWh)` field; preserve their row labels. These monthly observations are not power-market prices.

## Observed monthly oil and refinery

| JODI flow | Latest month | Value (thousand bbl/day) | Assessment code |
| --- | --- | ---: | ---: |
| Crude oil production | 2026-07 | 4498.419 | 2 |

[JODI Oil 2026 extract](../evidence/jodi-oil-2026-selected-latest.csv). Refinery **intake** is input; refined-product **output** is a different flow and can differ because of volume gain, blending and accounting. Assessment code 3 means not assessed, rather than verified.

## Observed monthly gas

| JODI flow | Latest month | Value (million m³) | Assessment code |
| --- | --- | ---: | ---: |
| Natural gas production | 2026-07 | 6663.999 | 2 |
| Natural gas imports | 2026-07 | 583.071 | 1 |
| LNG imports | 2011-03 | 0.000 | 1 |
| Observed gross inland deliveries | 2015-12 | 2171.000 | 1 |

[JODI Gas extract](../evidence/jodi-gas-selected-latest.csv). Million cubic metres and energy units require a calorific-value conversion; LNG imports are part of total imports, so do not sum them.

## National and market routes

| Source | What it adds | Frequency, access and caution |
| --- | --- | --- |
| [ANP refinery open data](https://www.gov.br/anp/pt-br/centrais-de-conteudo/dados-abertos/processamento-de-petroleo-e-producao-de-derivados) | Monthly **refinery-level crude processing and product output**, CSV history from 1990 in current page | Free; updated by end of following month. Useful when JODI Brazil refinery rows are absent. |
| [ANP production data](https://www.gov.br/anp/pt-br/assuntos/exploracao-e-producao-de-oleo-e-gas/dados-de-e-p) | Field/area oil and gas production | Monthly official route; distinguish operated versus national totals. |
| [ONS open data](https://www.ons.org.br/Paginas/topo/arquitetura-aberta.aspx) | Brazilian electricity system operation, generation, load and reservoirs | Open data/API route; series specific. |
| [CCEE hourly PLD](https://dadosabertos.ccee.org.br/dataset/pld_horario) | Submarket hourly settlement price; daily/weekly/monthly averages | Public CC BY 4.0 files/API; 2021+ hourly, earlier history uses another granularity. |

## Interpretation warning

The selected 2026 JODI file has a Brazil crude-production observation but no nonblank selected refinery-output or intake row. ANP is the stronger refinery route; absence in this extract is not zero output.

[Energy overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
