# India — consumption data route

**Research snapshot: 19 December 2026.** These are selected latest nonblank records from downloaded sources, not a claim of current 2026 consumption. WDI is annual household **plus NPISH** final consumption; food balances are estimates of available food; survey intake, COICOP spending shares and a retail index have separate populations and units.

## Observed annual consumption

| WDI measure | Latest year | Value | Unit | Nonblank years |
| --- | ---: | ---: | --- | ---: |
| Current-dollar level (`NE.CON.PRVT.CD`) | 2025 | 2,220.41 bn | USD | 66 |
| Real level (`NE.CON.PRVT.KD`) | 2025 | 2,215.25 bn | constant 2015 USD | 66 |
| Real per person (`NE.CON.PRVT.PC.KD`) | 2025 | 1,513.28 | constant 2015 USD | 66 |
| Share of GDP (`NE.CON.PRVT.ZS`) | 2025 | 56.80% | percent | 66 |
| Real growth (`NE.CON.PRVT.KD.ZG`) | 2025 | 7.21% | percent | 65 |
| Current PPP level (`NE.CON.PRVT.PP.CD`) | 2025 | 9,888.63 bn | international $ | 36 |

[WDI measured extract](../evidence/wdi-household-consumption-latest.csv). The source combines households and nonprofit institutions serving households. Current USD, real USD and PPP amounts answer different questions; an absent indicator is a gap.

## Observed food availability

| FAOSTAT Food Balances item | Latest year | Value | Unit | Flag |
| --- | ---: | ---: | --- | --- |
| Total food energy | 2024 | 2,716.8 | kcal/cap/d | E |
| Cereals - Excluding Beer | 2024 | 189.0 | kg/cap | E |
| Starchy Roots | 2024 | 32.6 | kg/cap | E |
| Sugar & Sweeteners | 2024 | 26.8 | kg/cap | E |
| Pulses | 2024 | 16.3 | kg/cap | E |
| Vegetable Oils | 2024 | 10.1 | kg/cap | E |
| Vegetables | 2024 | 93.8 | kg/cap | E |
| Fruits - Excluding Wine | 2024 | 64.4 | kg/cap | E |
| Meat | 2024 | 8.0 | kg/cap | E |
| Milk - Excluding Butter | 2024 | 99.2 | kg/cap | E |

[FAOSTAT balance extract](../evidence/faostat-food-supply-selected-latest.csv). The selected source flag `E` denotes an **estimate**. Food available for human use is not the amount bought or eaten; a missing row is not zero.

## Survey-based food patterns

| Source | Latest mapped survey | National total food energy | Coverage |
| --- | --- | ---: | --- |
| [Household apparent intake](../evidence/faostat-household-food-apparent-intake-latest.csv) | India - 2012 | 2,112.0 kcal/cap/d | 13 selected food-group rows, flag E |
| Individual dietary intake | — | — | No matched selected national row |

Household **apparent** intake is inferred from household acquisition/expenditure; individual intake comes from dietary surveys. Survey dates can be far older than 2026. Food balances above are a third, separate method.

| Food group | Household apparent kcal/person/day | Individual intake kcal/person/day |
| --- | ---: | ---: |
| Cereals and their products | 1,227.0 | — |
| Roots, tubers, plantains and their products | 38.0 | — |
| Pulses, seeds and nuts and their products | 133.0 | — |
| Milk and milk products | 91.0 | — |
| Eggs and their products | 7.0 | — |
| Fish, shellfish and their products | 6.0 | — |
| Meat and meat products | 13.0 | — |
| Vegetables and their products | 54.0 | — |
| Fruits and their products | 28.0 | — |
| Fats and oils | 225.0 | — |
| Sweets and sugars | 106.0 | — |
| Beverages | 14.0 | — |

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
| [MoSPI HCES 2023–24](https://esankhyiki.mospi.gov.in/catalogue-main/catalogue?product=HCES) | State/UT, rural/urban, item and MPCE fractile tables | This is newer than FAOSTAT Food and Diet's selected India 2012 survey. Keep imputed and non-imputed views separate. |
| [MoSPI NADA](https://microdata.gov.in/NADA/index.php/home) | HCES unit data and metadata | Use survey weights and disclosure rules; no general live household panel. |
| [MoSPI national accounts](https://www.mospi.gov.in/) | Quarterly/annual private final consumption expenditure | PFCE is a macro level, not survey per-person expenditure. |
| [NPCI UPI](https://www.npci.org.in/product/upi/product-statistics?financialYear=2026-27) | Monthly transaction value/count | Includes transfers; not a national consumption total. |

## Interpretation warning

Use HCES for category and distribution structure, PFCE for macro growth, and UPI only as a digital-activity proxy.

[Consumption overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
