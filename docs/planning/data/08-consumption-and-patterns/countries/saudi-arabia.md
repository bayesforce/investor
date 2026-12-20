# Saudi Arabia — consumption data route

**Research snapshot: 19 December 2026.** These are selected latest nonblank records from downloaded sources, not a claim of current 2026 consumption. WDI is annual household **plus NPISH** final consumption; food balances are estimates of available food; survey intake, COICOP spending shares and a retail index have separate populations and units.

## Observed annual consumption

| WDI measure | Latest year | Value | Unit | Nonblank years |
| --- | ---: | ---: | --- | ---: |
| Current-dollar level (`NE.CON.PRVT.CD`) | 2025 | 589.23 bn | USD | 58 |
| Real level (`NE.CON.PRVT.KD`) | 2025 | 438.22 bn | constant 2015 USD | 26 |
| Real per person (`NE.CON.PRVT.PC.KD`) | 2025 | 11,852.23 | constant 2015 USD | 26 |
| Share of GDP (`NE.CON.PRVT.ZS`) | 2025 | 46.27% | percent | 58 |
| Real growth (`NE.CON.PRVT.KD.ZG`) | 2025 | 3.42% | percent | 25 |
| Current PPP level (`NE.CON.PRVT.PP.CD`) | 2025 | 1,181.15 bn | international $ | 36 |

[WDI measured extract](../evidence/wdi-household-consumption-latest.csv). The source combines households and nonprofit institutions serving households. Current USD, real USD and PPP amounts answer different questions; an absent indicator is a gap.

## Observed food availability

| FAOSTAT Food Balances item | Latest year | Value | Unit | Flag |
| --- | ---: | ---: | --- | --- |
| Total food energy | 2024 | 3,618.6 | kcal/cap/d | E |
| Cereals - Excluding Beer | 2024 | 187.8 | kg/cap | E |
| Starchy Roots | 2024 | 34.8 | kg/cap | E |
| Sugar & Sweeteners | 2024 | 35.5 | kg/cap | E |
| Pulses | 2024 | 6.5 | kg/cap | E |
| Vegetable Oils | 2024 | 20.7 | kg/cap | E |
| Vegetables | 2024 | 134.4 | kg/cap | E |
| Fruits - Excluding Wine | 2024 | 101.7 | kg/cap | E |
| Meat | 2024 | 69.7 | kg/cap | E |
| Milk - Excluding Butter | 2024 | 92.7 | kg/cap | E |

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

No matched monthly GEM retail-volume-index row in this selected downloaded workbook. Check the national statistics office for a retail release; absence here does not imply no retail activity.

## Next source checks

1. Locate the national statistics office’s household budget survey and national-accounts household consumption series; record population, fieldwork year, currency and release date.
2. Locate monthly retail/food-service data if published. Determine value versus volume, sector coverage, adjustment and index base.
3. Use [ICP 2021](https://www.worldbank.org/en/programs/icp/data), [OECD](https://data-explorer.oecd.org/) or [World Bank PIP](https://pip.worldbank.org/use-pip) only for the particular category, PPP or distribution question they answer.

[Consumption overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
