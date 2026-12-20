# China — consumption data route

**Research snapshot: 19 December 2026.** These are selected latest nonblank records from downloaded sources, not a claim of current 2026 consumption. WDI is annual household **plus NPISH** final consumption; food balances are estimates of available food; survey intake, COICOP spending shares and a retail index have separate populations and units.

## Observed annual consumption

| WDI measure | Latest year | Value | Unit | Nonblank years |
| --- | ---: | ---: | --- | ---: |
| Current-dollar level (`NE.CON.PRVT.CD`) | 2025 | 7,805.93 bn | USD | 66 |
| Real level (`NE.CON.PRVT.KD`) | 2025 | 7,872.69 bn | constant 2015 USD | 31 |
| Real per person (`NE.CON.PRVT.PC.KD`) | 2025 | 5,597.03 | constant 2015 USD | 31 |
| Share of GDP (`NE.CON.PRVT.ZS`) | 2025 | 40.03% | percent | 66 |
| Real growth (`NE.CON.PRVT.KD.ZG`) | 2025 | 4.16% | percent | 30 |
| Current PPP level (`NE.CON.PRVT.PP.CD`) | 2025 | 16,222.73 bn | international $ | 36 |

[WDI measured extract](../evidence/wdi-household-consumption-latest.csv). The source combines households and nonprofit institutions serving households. Current USD, real USD and PPP amounts answer different questions; an absent indicator is a gap.

## Observed food availability

| FAOSTAT Food Balances item | Latest year | Value | Unit | Flag |
| --- | ---: | ---: | --- | --- |
| Total food energy | 2024 | 3,484.1 | kcal/cap/d | E |
| Cereals - Excluding Beer | 2024 | 215.9 | kg/cap | E |
| Starchy Roots | 2024 | 68.9 | kg/cap | E |
| Sugar & Sweeteners | 2024 | 10.5 | kg/cap | E |
| Pulses | 2024 | 1.8 | kg/cap | E |
| Vegetable Oils | 2024 | 8.7 | kg/cap | E |
| Vegetables | 2024 | 392.1 | kg/cap | E |
| Fruits - Excluding Wine | 2024 | 114.7 | kg/cap | E |
| Meat | 2024 | 71.2 | kg/cap | E |
| Milk - Excluding Butter | 2024 | 33.6 | kg/cap | E |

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

## National and market routes

| Source | What it adds | Frequency, access and caution |
| --- | --- | --- |
| [NBS household statistics](https://www.stats.gov.cn/english/) | Urban/rural per-capita income and consumption expenditure by purpose | Official annual/quarterly tables; preserve definitions and translations. |
| [NBS monthly retail](https://www.stats.gov.cn/sj/zxfbhjd/202612/t20261215_1966080.html) | Goods, catering, online goods/services and urban/rural sales | Online and above-designated-size lines overlap national totals; seller data is not household survey spend. |

## Interpretation warning

China retail sales include purchases by social groups and catering. Do not add the online subtotal to the all-retail total.

[Consumption overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
