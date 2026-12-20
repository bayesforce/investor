# North Macedonia — consumption data route

**Research snapshot: 19 December 2026.** These are selected latest nonblank records from downloaded sources, not a claim of current 2026 consumption. WDI is annual household **plus NPISH** final consumption; food balances are estimates of available food; survey intake, COICOP spending shares and a retail index have separate populations and units.

## Observed annual consumption

| WDI measure | Latest year | Value | Unit | Nonblank years |
| --- | ---: | ---: | --- | ---: |
| Current-dollar level (`NE.CON.PRVT.CD`) | 2025 | 13.37 bn | USD | 36 |
| Real level (`NE.CON.PRVT.KD`) | 2025 | 9.38 bn | constant 2015 USD | 36 |
| Real per person (`NE.CON.PRVT.PC.KD`) | 2025 | 5,149.77 | constant 2015 USD | 36 |
| Share of GDP (`NE.CON.PRVT.ZS`) | 2025 | 66.10% | percent | 36 |
| Real growth (`NE.CON.PRVT.KD.ZG`) | 2025 | 2.54% | percent | 35 |
| Current PPP level (`NE.CON.PRVT.PP.CD`) | 2025 | 32.63 bn | international $ | 33 |

[WDI measured extract](../evidence/wdi-household-consumption-latest.csv). The source combines households and nonprofit institutions serving households. Current USD, real USD and PPP amounts answer different questions; an absent indicator is a gap.

## Observed food availability

| FAOSTAT Food Balances item | Latest year | Value | Unit | Flag |
| --- | ---: | ---: | --- | --- |
| Total food energy | 2024 | 3,579.5 | kcal/cap/d | E |
| Cereals - Excluding Beer | 2024 | 160.9 | kg/cap | E |
| Starchy Roots | 2024 | 79.2 | kg/cap | E |
| Sugar & Sweeteners | 2024 | 61.1 | kg/cap | E |
| Pulses | 2024 | 5.6 | kg/cap | E |
| Vegetable Oils | 2024 | 18.5 | kg/cap | E |
| Vegetables | 2024 | 320.1 | kg/cap | E |
| Fruits - Excluding Wine | 2024 | 127.6 | kg/cap | E |
| Meat | 2024 | 53.6 | kg/cap | E |
| Milk - Excluding Butter | 2024 | 177.1 | kg/cap | E |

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
| Food and non-alcoholic beverages | 2023 | 31.0% | p |
| Alcoholic beverages, tobacco and narcotics | 2023 | 4.9% | p |
| Clothing and footwear | 2023 | 3.7% | p |
| Housing, water, electricity, gas and other fuels | 2023 | 22.9% | p |
| Furnishings, household equipment and routine household maintenance | 2023 | 2.6% | p |
| Health | 2023 | 2.1% | p |
| Transport | 2023 | 8.6% | p |
| Communications | 2023 | 2.4% | p |
| Recreation and culture | 2023 | 4.9% | p |
| Education | 2023 | 1.0% | p |
| Restaurants and hotels | 2023 | 8.1% | p |
| Miscellaneous goods and services | 2023 | 7.8% | p |

Eurostat [COICOP 1999 selected extract](../evidence/eurostat-consumption-shares-coicop1999-latest.csv). Category shares use that classification and the source year. Do not splice 1999 and 2018 codes without a break/concordance. A `p` status means provisional; `e` means estimated.

## Monthly retail proxy

No matched monthly GEM retail-volume-index row in this selected downloaded workbook. Check the national statistics office for a retail release; absence here does not imply no retail activity.

## Next source checks

1. Locate the national statistics office’s household budget survey and national-accounts household consumption series; record population, fieldwork year, currency and release date.
2. Locate monthly retail/food-service data if published. Determine value versus volume, sector coverage, adjustment and index base.
3. Use [ICP 2021](https://www.worldbank.org/en/programs/icp/data), [OECD](https://data-explorer.oecd.org/) or [World Bank PIP](https://pip.worldbank.org/use-pip) only for the particular category, PPP or distribution question they answer.

[Consumption overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
