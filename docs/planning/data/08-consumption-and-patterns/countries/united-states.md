# United States — consumption data route

**Research snapshot: 19 December 2026.** These are selected latest nonblank records from downloaded sources, not a claim of current 2026 consumption. WDI is annual household **plus NPISH** final consumption; food balances are estimates of available food; survey intake, COICOP spending shares and a retail index have separate populations and units.

## Observed annual consumption

| WDI measure | Latest year | Value | Unit | Nonblank years |
| --- | ---: | ---: | --- | ---: |
| Current-dollar level (`NE.CON.PRVT.CD`) | 2024 | 19,896.01 bn | USD | 55 |
| Real level (`NE.CON.PRVT.KD`) | 2024 | 15,653.98 bn | constant 2015 USD | 55 |
| Real per person (`NE.CON.PRVT.PC.KD`) | 2024 | 46,040.60 | constant 2015 USD | 55 |
| Share of GDP (`NE.CON.PRVT.ZS`) | 2024 | 67.91% | percent | 55 |
| Real growth (`NE.CON.PRVT.KD.ZG`) | 2024 | 2.95% | percent | 54 |
| Current PPP level (`NE.CON.PRVT.PP.CD`) | 2024 | 19,896.01 bn | international $ | 35 |

[WDI measured extract](../evidence/wdi-household-consumption-latest.csv). The source combines households and nonprofit institutions serving households. Current USD, real USD and PPP amounts answer different questions; an absent indicator is a gap.

## Observed food availability

| FAOSTAT Food Balances item | Latest year | Value | Unit | Flag |
| --- | ---: | ---: | --- | --- |
| Total food energy | 2024 | 3,949.7 | kcal/cap/d | E |
| Cereals - Excluding Beer | 2024 | 129.8 | kg/cap | E |
| Starchy Roots | 2024 | 53.7 | kg/cap | E |
| Sugar & Sweeteners | 2024 | 64.4 | kg/cap | E |
| Pulses | 2024 | 4.1 | kg/cap | E |
| Vegetable Oils | 2024 | 21.1 | kg/cap | E |
| Vegetables | 2024 | 119.4 | kg/cap | E |
| Fruits - Excluding Wine | 2024 | 167.5 | kg/cap | E |
| Meat | 2024 | 124.4 | kg/cap | E |
| Milk - Excluding Butter | 2024 | 225.0 | kg/cap | E |

[FAOSTAT balance extract](../evidence/faostat-food-supply-selected-latest.csv). The selected source flag `E` denotes an **estimate**. Food available for human use is not the amount bought or eaten; a missing row is not zero.

## Survey-based food patterns

| Source | Latest mapped survey | National total food energy | Coverage |
| --- | --- | ---: | --- |
| Household apparent intake | — | — | No matched selected national row |
| Individual dietary intake | — | — | No matched selected national row |

Household **apparent** intake is inferred from household acquisition/expenditure; individual intake comes from dietary surveys. Survey dates can be far older than 2026. Food balances above are a third, separate method.

## Household spending by purpose

| COICOP purpose | Latest year | Share of total household consumption | Status |
| --- | ---: | ---: | --- |
| No matched selected Eurostat COICOP row | — | — | — |

Eurostat does not cover every roster economy. Check national household budget surveys, [ICP 2021](https://www.worldbank.org/en/programs/icp/data) and [OECD](https://data-explorer.oecd.org/) before treating this as a category-data gap.

## Monthly retail proxy

The downloaded [World Bank GEM retail index](../evidence/world-bank-gem-retail-latest.csv) has a latest **2026M08** seasonally adjusted volume-index value of **137.7308** (357 nonblank months from 1996M11). The index level has a publisher base and is not currency spending or all services.

## National and market routes

| Source | What it adds | Frequency, access and caution |
| --- | --- | --- |
| [BEA PCE](https://www.bea.gov/data/consumer-spending/main) | Monthly goods/services and product-type spending; annual state PCE | Free API with 100 requests/minute and 100 MB/minute; retain seasonally adjusted annual-rate convention. |
| [BLS Consumer Expenditure](https://www.bls.gov/cex/pumd.htm) | Annual household survey tables and public-use unit data | Interview/diary modules, weights, standard errors and consumer-unit denominator. |
| [Census Retail Sales](https://www.census.gov/retail/sales.html) | Monthly seller-category retail and food-service sales | Advance nominal estimate revises; excludes much service consumption. |
| [Census e-commerce](https://www.census.gov/retail/index.html) | Online retail channel | Denominator is retail goods, not all PCE. |

## Interpretation warning

BEA PCE can be newer than the selected WDI US row; use BEA for current macro monitoring and BLS CE for distribution.

[Consumption overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
