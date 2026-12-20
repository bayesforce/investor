# Japan — consumption data route

**Research snapshot: 19 December 2026.** These are selected latest nonblank records from downloaded sources, not a claim of current 2026 consumption. WDI is annual household **plus NPISH** final consumption; food balances are estimates of available food; survey intake, COICOP spending shares and a retail index have separate populations and units.

## Observed annual consumption

| WDI measure | Latest year | Value | Unit | Nonblank years |
| --- | ---: | ---: | --- | ---: |
| Current-dollar level (`NE.CON.PRVT.CD`) | 2024 | 2,223.62 bn | USD | 55 |
| Real level (`NE.CON.PRVT.KD`) | 2024 | 2,448.62 bn | constant 2015 USD | 55 |
| Real per person (`NE.CON.PRVT.PC.KD`) | 2024 | 19,750.84 | constant 2015 USD | 55 |
| Share of GDP (`NE.CON.PRVT.ZS`) | 2024 | 53.07% | percent | 55 |
| Real growth (`NE.CON.PRVT.KD.ZG`) | 2024 | -0.60% | percent | 54 |
| Current PPP level (`NE.CON.PRVT.PP.CD`) | 2024 | 3,386.64 bn | international $ | 35 |

[WDI measured extract](../evidence/wdi-household-consumption-latest.csv). The source combines households and nonprofit institutions serving households. Current USD, real USD and PPP amounts answer different questions; an absent indicator is a gap.

## Observed food availability

| FAOSTAT Food Balances item | Latest year | Value | Unit | Flag |
| --- | ---: | ---: | --- | --- |
| Total food energy | 2024 | 2,932.7 | kcal/cap/d | E |
| Cereals - Excluding Beer | 2024 | 167.7 | kg/cap | E |
| Starchy Roots | 2024 | 29.6 | kg/cap | E |
| Sugar & Sweeteners | 2024 | 36.6 | kg/cap | E |
| Pulses | 2024 | 1.2 | kg/cap | E |
| Vegetable Oils | 2024 | 14.2 | kg/cap | E |
| Vegetables | 2024 | 115.5 | kg/cap | E |
| Fruits - Excluding Wine | 2024 | 39.7 | kg/cap | E |
| Meat | 2024 | 60.8 | kg/cap | E |
| Milk - Excluding Butter | 2024 | 58.4 | kg/cap | E |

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

The downloaded [World Bank GEM retail index](../evidence/world-bank-gem-retail-latest.csv) has a latest **2026M08** seasonally adjusted volume-index value of **65.9082** (358 nonblank months from 1996M11). The index level has a publisher base and is not currency spending or all services.

## National and market routes

| Source | What it adds | Frequency, access and caution |
| --- | --- | --- |
| [Statistics Bureau FIES](https://www.stat.go.jp/english/data/kakei/) | Monthly family expenditure by item and household type | A sample survey; all-household and two-or-more-person releases differ. |
| [National Survey of Family Income, Consumption and Wealth](https://www.stat.go.jp/english/data/zenkokukakei/index.html) | Deeper household distribution and wealth | Periodic wave, not a monthly series. |
| [METI commerce statistics](https://www.meti.go.jp/english/statistics/) | Monthly retail activity | Seller industry series; check table code, base and Japanese source metadata. |

## Interpretation warning

FIES is the faster household-pattern route. Do not interpret its yen-per-household average as national PFCE without population and coverage adjustment.

[Consumption overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
