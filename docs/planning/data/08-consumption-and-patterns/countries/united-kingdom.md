# United Kingdom — consumption data route

**Research snapshot: 19 December 2026.** These are selected latest nonblank records from downloaded sources, not a claim of current 2026 consumption. WDI is annual household **plus NPISH** final consumption; food balances are estimates of available food; survey intake, COICOP spending shares and a retail index have separate populations and units.

## Observed annual consumption

| WDI measure | Latest year | Value | Unit | Nonblank years |
| --- | ---: | ---: | --- | ---: |
| Current-dollar level (`NE.CON.PRVT.CD`) | 2025 | 2,425.35 bn | USD | 66 |
| Real level (`NE.CON.PRVT.KD`) | 2025 | 2,054.94 bn | constant 2015 USD | 56 |
| Real per person (`NE.CON.PRVT.PC.KD`) | 2025 | 29,566.60 | constant 2015 USD | 56 |
| Share of GDP (`NE.CON.PRVT.ZS`) | 2025 | 60.50% | percent | 66 |
| Real growth (`NE.CON.PRVT.KD.ZG`) | 2025 | 1.11% | percent | 55 |
| Current PPP level (`NE.CON.PRVT.PP.CD`) | 2025 | 2,625.68 bn | international $ | 36 |

[WDI measured extract](../evidence/wdi-household-consumption-latest.csv). The source combines households and nonprofit institutions serving households. Current USD, real USD and PPP amounts answer different questions; an absent indicator is a gap.

## Observed food availability

| FAOSTAT Food Balances item | Latest year | Value | Unit | Flag |
| --- | ---: | ---: | --- | --- |
| Total food energy | 2024 | 3,466.4 | kcal/cap/d | E |
| Cereals - Excluding Beer | 2024 | 152.9 | kg/cap | E |
| Starchy Roots | 2024 | 86.6 | kg/cap | E |
| Sugar & Sweeteners | 2024 | 44.6 | kg/cap | E |
| Pulses | 2024 | 3.0 | kg/cap | E |
| Vegetable Oils | 2024 | 17.6 | kg/cap | E |
| Vegetables | 2024 | 173.4 | kg/cap | E |
| Fruits - Excluding Wine | 2024 | 98.1 | kg/cap | E |
| Meat | 2024 | 85.3 | kg/cap | E |
| Milk - Excluding Butter | 2024 | 225.8 | kg/cap | E |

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

The downloaded [World Bank GEM retail index](../evidence/world-bank-gem-retail-latest.csv) has a latest **2026M08** seasonally adjusted volume-index value of **105.5882** (358 nonblank months from 1996M11). The index level has a publisher base and is not currency spending or all services.

## National and market routes

| Source | What it adds | Frequency, access and caution |
| --- | --- | --- |
| [ONS Family Spending](https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/expenditure/datasets/familyspendingworkbook1detailedexpenditureandtrends) | COICOP weekly household spending by income decile, age and place | UK survey, annual financial-year waves; June 2026 standard-error correction to older files. |
| [ONS Retail Sales Index](https://www.ons.gov.uk/businessindustryandtrade/retailindustry/datasets/retailsales/current) | Monthly value/volume and internet share | Great Britain seller population, not all UK household consumption. |
| [ONS national accounts](https://www.ons.gov.uk/economy/nationalaccounts/uksectoraccounts) | Quarterly household final consumption | Keep household versus NPISH and revision vintage. |

## Interpretation warning

ONS Family Spending is UK household survey data; the retail index is a Great Britain seller series. Keep those geographies distinct.

[Consumption overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
