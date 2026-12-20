# Brazil — consumption data route

**Research snapshot: 19 December 2026.** These are selected latest nonblank records from downloaded sources, not a claim of current 2026 consumption. WDI is annual household **plus NPISH** final consumption; food balances are estimates of available food; survey intake, COICOP spending shares and a retail index have separate populations and units.

## Observed annual consumption

| WDI measure | Latest year | Value | Unit | Nonblank years |
| --- | ---: | ---: | --- | ---: |
| Current-dollar level (`NE.CON.PRVT.CD`) | 2025 | 1,446.38 bn | USD | 66 |
| Real level (`NE.CON.PRVT.KD`) | 2025 | 1,335.59 bn | constant 2015 USD | 66 |
| Real per person (`NE.CON.PRVT.PC.KD`) | 2025 | 6,275.90 | constant 2015 USD | 66 |
| Share of GDP (`NE.CON.PRVT.ZS`) | 2025 | 63.44% | percent | 66 |
| Real growth (`NE.CON.PRVT.KD.ZG`) | 2025 | 1.31% | percent | 65 |
| Current PPP level (`NE.CON.PRVT.PP.CD`) | 2025 | 3,130.49 bn | international $ | 32 |

[WDI measured extract](../evidence/wdi-household-consumption-latest.csv). The source combines households and nonprofit institutions serving households. Current USD, real USD and PPP amounts answer different questions; an absent indicator is a gap.

## Observed food availability

| FAOSTAT Food Balances item | Latest year | Value | Unit | Flag |
| --- | ---: | ---: | --- | --- |
| Total food energy | 2024 | 3,395.8 | kcal/cap/d | E |
| Cereals - Excluding Beer | 2024 | 130.6 | kg/cap | E |
| Starchy Roots | 2024 | 55.4 | kg/cap | E |
| Sugar & Sweeteners | 2024 | 38.6 | kg/cap | E |
| Pulses | 2024 | 12.3 | kg/cap | E |
| Vegetable Oils | 2024 | 25.4 | kg/cap | E |
| Vegetables | 2024 | 54.6 | kg/cap | E |
| Fruits - Excluding Wine | 2024 | 112.4 | kg/cap | E |
| Meat | 2024 | 89.8 | kg/cap | E |
| Milk - Excluding Butter | 2024 | 161.6 | kg/cap | E |

[FAOSTAT balance extract](../evidence/faostat-food-supply-selected-latest.csv). The selected source flag `E` denotes an **estimate**. Food available for human use is not the amount bought or eaten; a missing row is not zero.

## Survey-based food patterns

| Source | Latest mapped survey | National total food energy | Coverage |
| --- | --- | ---: | --- |
| Household apparent intake | — | — | No matched selected national row |
| [Individual dietary intake](../evidence/faostat-individual-food-intake-latest.csv) | Brazil - 2017-2018 | 1,731.0 kcal/cap/d | 13 selected food-group rows, flag E |

Household **apparent** intake is inferred from household acquisition/expenditure; individual intake comes from dietary surveys. Survey dates can be far older than 2026. Food balances above are a third, separate method.

| Food group | Household apparent kcal/person/day | Individual intake kcal/person/day |
| --- | ---: | ---: |
| Cereals and their products | — | 427.0 |
| Roots, tubers, plantains and their products | — | 71.0 |
| Pulses, seeds and nuts and their products | — | 118.0 |
| Milk and milk products | — | 50.0 |
| Eggs and their products | — | 21.0 |
| Fish, shellfish and their products | — | 24.0 |
| Meat and meat products | — | 294.0 |
| Vegetables and their products | — | 18.0 |
| Fruits and their products | — | 47.0 |
| Fats and oils | — | 69.0 |
| Sweets and sugars | — | 198.0 |
| Beverages | — | 139.0 |

## Household spending by purpose

| COICOP purpose | Latest year | Share of total household consumption | Status |
| --- | ---: | ---: | --- |
| No matched selected Eurostat COICOP row | — | — | — |

Eurostat does not cover every roster economy. Check national household budget surveys, [ICP 2021](https://www.worldbank.org/en/programs/icp/data) and [OECD](https://data-explorer.oecd.org/) before treating this as a category-data gap.

## Monthly retail proxy

The downloaded [World Bank GEM retail index](../evidence/world-bank-gem-retail-latest.csv) has a latest **2026M07** seasonally adjusted volume-index value of **109.5978** (319 nonblank months from 2000M01). The index level has a publisher base and is not currency spending or all services.

## National and market routes

| Source | What it adds | Frequency, access and caution |
| --- | --- | --- |
| [IBGE POF 2024–25](https://www.ibge.gov.br/estatisticas/sociais/populacao/48756-pof-pesquisa-de-orcamentos-familiares-2024-2025.html) | Newly released first household-budget results | Check actual table and microdata availability; the 2017–18 microdata are separately available. |
| [IBGE POF 2017–18](https://www.ibge.gov.br/estatisticas/sociais/saude/24786-pesquisa-de-orcamentos-familia) | Historical household expenditure microdata | Survey year is old; do not treat it as a current spending mix. |
| [IBGE PMC](https://www.ibge.gov.br/en/statistics/economic/trade/18159-monthly-survey-of-trade.html) | Monthly nominal retail revenue and sales volume | Basic/expanded retail and state coverage differ. |
| [BCB Pix open data](https://dadosabertos.bcb.gov.br/dataset/pix) | Instant-payment count/value | Includes transfers and substitution from other payment rails. |

## Interpretation warning

The newer POF 2024–25 began publication in November 2026. The selected FAOSTAT individual-intake wave remains 2017–18.

[Consumption overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
