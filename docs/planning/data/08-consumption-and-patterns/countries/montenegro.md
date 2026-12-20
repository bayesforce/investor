# Montenegro — consumption data route

**Research snapshot: 19 December 2026.** These are selected latest nonblank records from downloaded sources, not a claim of current 2026 consumption. WDI is annual household **plus NPISH** final consumption; food balances are estimates of available food; survey intake, COICOP spending shares and a retail index have separate populations and units.

## Observed annual consumption

| WDI measure | Latest year | Value | Unit | Nonblank years |
| --- | ---: | ---: | --- | ---: |
| Current-dollar level (`NE.CON.PRVT.CD`) | 2025 | 7.69 bn | USD | 26 |
| Real level (`NE.CON.PRVT.KD`) | 2025 | 5.53 bn | constant 2015 USD | 20 |
| Real per person (`NE.CON.PRVT.PC.KD`) | 2025 | 8,877.43 | constant 2015 USD | 20 |
| Share of GDP (`NE.CON.PRVT.ZS`) | 2025 | 82.28% | percent | 26 |
| Real growth (`NE.CON.PRVT.KD.ZG`) | 2025 | 8.80% | percent | 19 |
| Current PPP level (`NE.CON.PRVT.PP.CD`) | 2025 | 15.50 bn | international $ | 26 |

[WDI measured extract](../evidence/wdi-household-consumption-latest.csv). The source combines households and nonprofit institutions serving households. Current USD, real USD and PPP amounts answer different questions; an absent indicator is a gap.

## Observed food availability

| FAOSTAT Food Balances item | Latest year | Value | Unit | Flag |
| --- | ---: | ---: | --- | --- |
| Total food energy | 2024 | 3,637.3 | kcal/cap/d | E |
| Cereals - Excluding Beer | 2024 | 204.9 | kg/cap | E |
| Starchy Roots | 2024 | 39.5 | kg/cap | E |
| Sugar & Sweeteners | 2024 | 132.2 | kg/cap | E |
| Pulses | 2024 | 3.9 | kg/cap | E |
| Vegetable Oils | 2024 | 8.1 | kg/cap | E |
| Vegetables | 2024 | 187.6 | kg/cap | E |
| Fruits - Excluding Wine | 2024 | 155.0 | kg/cap | E |
| Meat | 2024 | 99.4 | kg/cap | E |
| Milk - Excluding Butter | 2024 | 410.2 | kg/cap | E |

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
| Food and non-alcoholic beverages | 2025 | 22.5% | — |
| Alcoholic beverages, tobacco and narcotics | 2025 | 6.5% | — |
| Clothing and footwear | 2025 | 4.9% | — |
| Housing, water, electricity, gas and other fuels | 2025 | 11.0% | — |
| Furnishings, household equipment and routine household maintenance | 2025 | 8.9% | — |
| Health | 2025 | 2.6% | — |
| Transport | 2025 | 13.5% | — |
| Information and communication | 2025 | 4.2% | — |
| Recreation, sport and culture | 2025 | 4.2% | — |
| Education services | 2025 | 1.2% | — |
| Restaurants and accommodation services | 2025 | 14.7% | — |
| Insurance and financial services | 2025 | 1.7% | — |
| Personal care, social protection and miscellaneous goods and services | 2025 | 4.0% | — |

Eurostat [COICOP 2018 selected extract](../evidence/eurostat-consumption-shares-coicop2018-latest.csv). Category shares use that classification and the source year. Do not splice 1999 and 2018 codes without a break/concordance. A `p` status means provisional; `e` means estimated.
The [COICOP 1999 extract](../evidence/eurostat-consumption-shares-coicop1999-latest.csv) also has 12 selected older-version divisions for this geography.

## Monthly retail proxy

No matched monthly GEM retail-volume-index row in this selected downloaded workbook. Check the national statistics office for a retail release; absence here does not imply no retail activity.

## Next source checks

1. Locate the national statistics office’s household budget survey and national-accounts household consumption series; record population, fieldwork year, currency and release date.
2. Locate monthly retail/food-service data if published. Determine value versus volume, sector coverage, adjustment and index base.
3. Use [ICP 2021](https://www.worldbank.org/en/programs/icp/data), [OECD](https://data-explorer.oecd.org/) or [World Bank PIP](https://pip.worldbank.org/use-pip) only for the particular category, PPP or distribution question they answer.

[Consumption overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
