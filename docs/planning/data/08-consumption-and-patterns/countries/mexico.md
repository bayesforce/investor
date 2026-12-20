# Mexico — consumption data route

**Research snapshot: 19 December 2026.** These are selected latest nonblank records from downloaded sources, not a claim of current 2026 consumption. WDI is annual household **plus NPISH** final consumption; food balances are estimates of available food; survey intake, COICOP spending shares and a retail index have separate populations and units.

## Observed annual consumption

| WDI measure | Latest year | Value | Unit | Nonblank years |
| --- | ---: | ---: | --- | ---: |
| Current-dollar level (`NE.CON.PRVT.CD`) | 2025 | 1,291.23 bn | USD | 66 |
| Real level (`NE.CON.PRVT.KD`) | 2025 | 988.06 bn | constant 2015 USD | 66 |
| Real per person (`NE.CON.PRVT.PC.KD`) | 2025 | 7,488.34 | constant 2015 USD | 66 |
| Share of GDP (`NE.CON.PRVT.ZS`) | 2025 | 70.37% | percent | 66 |
| Real growth (`NE.CON.PRVT.KD.ZG`) | 2025 | 1.04% | percent | 65 |
| Current PPP level (`NE.CON.PRVT.PP.CD`) | 2025 | 2,196.52 bn | international $ | 36 |

[WDI measured extract](../evidence/wdi-household-consumption-latest.csv). The source combines households and nonprofit institutions serving households. Current USD, real USD and PPP amounts answer different questions; an absent indicator is a gap.

## Observed food availability

| FAOSTAT Food Balances item | Latest year | Value | Unit | Flag |
| --- | ---: | ---: | --- | --- |
| Total food energy | 2024 | 3,308.6 | kcal/cap/d | E |
| Cereals - Excluding Beer | 2024 | 160.1 | kg/cap | E |
| Starchy Roots | 2024 | 20.4 | kg/cap | E |
| Sugar & Sweeteners | 2024 | 45.3 | kg/cap | E |
| Pulses | 2024 | 10.2 | kg/cap | E |
| Vegetable Oils | 2024 | 10.4 | kg/cap | E |
| Vegetables | 2024 | 61.0 | kg/cap | E |
| Fruits - Excluding Wine | 2024 | 138.1 | kg/cap | E |
| Meat | 2024 | 82.7 | kg/cap | E |
| Milk - Excluding Butter | 2024 | 129.1 | kg/cap | E |

[FAOSTAT balance extract](../evidence/faostat-food-supply-selected-latest.csv). The selected source flag `E` denotes an **estimate**. Food available for human use is not the amount bought or eaten; a missing row is not zero.

## Survey-based food patterns

| Source | Latest mapped survey | National total food energy | Coverage |
| --- | --- | ---: | --- |
| [Household apparent intake](../evidence/faostat-household-food-apparent-intake-latest.csv) | Mexico - 2024 | 2,282.0 kcal/cap/d | 13 selected food-group rows, flag E |
| [Individual dietary intake](../evidence/faostat-individual-food-intake-latest.csv) | Mexico - 2016 | 1,793.0 kcal/cap/d | 13 selected food-group rows, flag E |

Household **apparent** intake is inferred from household acquisition/expenditure; individual intake comes from dietary surveys. Survey dates can be far older than 2026. Food balances above are a third, separate method.

| Food group | Household apparent kcal/person/day | Individual intake kcal/person/day |
| --- | ---: | ---: |
| Cereals and their products | 585.0 | 526.0 |
| Roots, tubers, plantains and their products | 14.0 | 21.0 |
| Pulses, seeds and nuts and their products | 71.0 | 72.0 |
| Milk and milk products | 105.0 | 164.0 |
| Eggs and their products | 52.0 | 47.0 |
| Fish, shellfish and their products | 8.0 | 11.0 |
| Meat and meat products | 178.0 | 222.0 |
| Vegetables and their products | 32.0 | 39.0 |
| Fruits and their products | 38.0 | 89.0 |
| Fats and oils | 116.0 | 115.0 |
| Sweets and sugars | 157.0 | 239.0 |
| Beverages | 79.0 | 150.0 |

## Household spending by purpose

| COICOP purpose | Latest year | Share of total household consumption | Status |
| --- | ---: | ---: | --- |
| No matched selected Eurostat COICOP row | — | — | — |

Eurostat does not cover every roster economy. Check national household budget surveys, [ICP 2021](https://www.worldbank.org/en/programs/icp/data) and [OECD](https://data-explorer.oecd.org/) before treating this as a category-data gap.

## Monthly retail proxy

The downloaded [World Bank GEM retail index](../evidence/world-bank-gem-retail-latest.csv) has a latest **2026M07** seasonally adjusted volume-index value of **103.1954** (357 nonblank months from 1996M11). The index level has a publisher base and is not currency spending or all services.

## Next source checks

1. Locate the national statistics office’s household budget survey and national-accounts household consumption series; record population, fieldwork year, currency and release date.
2. Locate monthly retail/food-service data if published. Determine value versus volume, sector coverage, adjustment and index base.
3. Use [ICP 2021](https://www.worldbank.org/en/programs/icp/data), [OECD](https://data-explorer.oecd.org/) or [World Bank PIP](https://pip.worldbank.org/use-pip) only for the particular category, PPP or distribution question they answer.

[Consumption overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
