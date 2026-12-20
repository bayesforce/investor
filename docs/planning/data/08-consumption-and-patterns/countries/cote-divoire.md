# Côte d’Ivoire — consumption data route

**Research snapshot: 19 December 2026.** These are selected latest nonblank records from downloaded sources, not a claim of current 2026 consumption. WDI is annual household **plus NPISH** final consumption; food balances are estimates of available food; survey intake, COICOP spending shares and a retail index have separate populations and units.

## Observed annual consumption

| WDI measure | Latest year | Value | Unit | Nonblank years |
| --- | ---: | ---: | --- | ---: |
| Current-dollar level (`NE.CON.PRVT.CD`) | 2025 | 66.82 bn | USD | 47 |
| Real level (`NE.CON.PRVT.KD`) | 2025 | 50.10 bn | constant 2015 USD | 18 |
| Real per person (`NE.CON.PRVT.PC.KD`) | 2025 | 1,531.61 | constant 2015 USD | 18 |
| Share of GDP (`NE.CON.PRVT.ZS`) | 2025 | 66.98% | percent | 47 |
| Real growth (`NE.CON.PRVT.KD.ZG`) | 2025 | 6.34% | percent | 17 |
| Current PPP level (`NE.CON.PRVT.PP.CD`) | 2025 | 170.37 bn | international $ | 17 |

[WDI measured extract](../evidence/wdi-household-consumption-latest.csv). The source combines households and nonprofit institutions serving households. Current USD, real USD and PPP amounts answer different questions; an absent indicator is a gap.

## Observed food availability

| FAOSTAT Food Balances item | Latest year | Value | Unit | Flag |
| --- | ---: | ---: | --- | --- |
| Total food energy | 2024 | 2,930.7 | kcal/cap/d | E |
| Cereals - Excluding Beer | 2024 | 166.0 | kg/cap | E |
| Starchy Roots | 2024 | 347.6 | kg/cap | E |
| Sugar & Sweeteners | 2024 | 13.2 | kg/cap | E |
| Pulses | 2024 | 1.3 | kg/cap | E |
| Vegetable Oils | 2024 | 7.7 | kg/cap | E |
| Vegetables | 2024 | 36.0 | kg/cap | E |
| Fruits - Excluding Wine | 2024 | 70.9 | kg/cap | E |
| Meat | 2024 | 14.0 | kg/cap | E |
| Milk - Excluding Butter | 2024 | 7.9 | kg/cap | E |

[FAOSTAT balance extract](../evidence/faostat-food-supply-selected-latest.csv). The selected source flag `E` denotes an **estimate**. Food available for human use is not the amount bought or eaten; a missing row is not zero.

## Survey-based food patterns

| Source | Latest mapped survey | National total food energy | Coverage |
| --- | --- | ---: | --- |
| [Household apparent intake](../evidence/faostat-household-food-apparent-intake-latest.csv) | Côte d'Ivoire - 2022 | 2,010.0 kcal/cap/d | 13 selected food-group rows, flag E |
| Individual dietary intake | — | — | No matched selected national row |

Household **apparent** intake is inferred from household acquisition/expenditure; individual intake comes from dietary surveys. Survey dates can be far older than 2026. Food balances above are a third, separate method.

| Food group | Household apparent kcal/person/day | Individual intake kcal/person/day |
| --- | ---: | ---: |
| Cereals and their products | 703.0 | — |
| Roots, tubers, plantains and their products | 227.0 | — |
| Pulses, seeds and nuts and their products | 67.0 | — |
| Milk and milk products | 21.0 | — |
| Eggs and their products | 6.0 | — |
| Fish, shellfish and their products | 33.0 | — |
| Meat and meat products | 64.0 | — |
| Vegetables and their products | 30.0 | — |
| Fruits and their products | 107.0 | — |
| Fats and oils | 107.0 | — |
| Sweets and sugars | 49.0 | — |
| Beverages | 36.0 | — |

## Household spending by purpose

| COICOP purpose | Latest year | Share of total household consumption | Status |
| --- | ---: | ---: | --- |
| No matched selected Eurostat COICOP row | — | — | — |

Eurostat does not cover every roster economy. Check national household budget surveys, [ICP 2021](https://www.worldbank.org/en/programs/icp/data) and [OECD](https://data-explorer.oecd.org/) before treating this as a category-data gap.

## Monthly retail proxy

No matched monthly GEM retail-volume-index row in this selected downloaded workbook. Check the national statistics office for a retail release; absence here does not imply no retail activity.

## Next source checks

1. Locate the national statistics office’s household budget survey and national-accounts household consumption series; record population, fieldwork year, currency and release date.
2. Locate monthly retail/food-service data if published. Determine value versus volume, sector coverage, adjustment and index base.
3. Use [ICP 2021](https://www.worldbank.org/en/programs/icp/data), [OECD](https://data-explorer.oecd.org/) or [World Bank PIP](https://pip.worldbank.org/use-pip) only for the particular category, PPP or distribution question they answer.

[Consumption overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
