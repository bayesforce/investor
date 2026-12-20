# Micronesia — sectoral decomposition data route

**Research snapshot: 19 December 2026.** Country/economy key: **FSM**. Latest nonblank observations from the [measured WDI extract](../evidence/wdi-sector-baseline-latest.csv) are shown below. Years can differ by metric; a dash means no nonblank sampled WDI value in 2000–2026, not zero activity. These broad rows do not yet split all sectors or identify their firms.

## Measured broad-industry baseline

| Measure | Year | Value | Unit | Nonblank years in 2000–2026 |
| --- | ---: | ---: | --- | ---: |
| GDP at market prices (`NY.GDP.MKTP.CD`) | 2025 | 0.51 | USD bn | 26 |
| Agriculture, forestry and fishing GVA (`NV.AGR.TOTL.CD`) | 2025 | 0.15 | USD bn | 26 |
| Agriculture, forestry and fishing / GDP (`NV.AGR.TOTL.ZS`) | 2025 | 29.02 | % | 26 |
| Industry including construction GVA (`NV.IND.TOTL.CD`) | 2025 | 0.03 | USD bn | 26 |
| Industry including construction / GDP (`NV.IND.TOTL.ZS`) | 2025 | 5.82 | % | 26 |
| Manufacturing GVA (within industry) (`NV.IND.MANF.CD`) | 2025 | 0.0023 | USD bn | 26 |
| Manufacturing / GDP (within industry) (`NV.IND.MANF.ZS`) | 2025 | 0.45 | % | 26 |
| Services GVA (`NV.SRV.TOTL.CD`) | 2025 | 0.30 | USD bn | 26 |
| Services / GDP (`NV.SRV.TOTL.ZS`) | 2025 | 59.12 | % | 26 |
| Agriculture employment share (modelled) (`SL.AGR.EMPL.ZS`) | — | — | % | — |
| Industry employment share (modelled) (`SL.IND.EMPL.ZS`) | — | — | % | — |
| Services employment share (modelled) (`SL.SRV.EMPL.ZS`) | — | — | % | — |

WDI shares above use **GDP** as denominator. Agriculture + industry + services need not equal 100% because GDP also includes net product taxes and possible accounting adjustments. Manufacturing sits **inside industry**. Employment shares are ILO-modelled. Latest values from different years must not be added or used as a same-year reconciliation. The WDI dataset update timestamp was **16 December 2026**; it is distinct from each observation year.

## Deeper free acquisition routes

| Need | Route | What to validate |
| --- | --- | --- |
| Additive annual activity GVA | [UNSD national accounts](https://unstats.un.org/unsd/Snaama/) and country accounts | Find current-price A–U or national-classification children for the same release/year; distinguish official and estimated cells. |
| Industry establishments, output and jobs | [UNIDO INDSTAT](https://stat.unido.org/data/download), [ILOSTAT bulk](https://ilostat.ilo.org/data/bulk/) and national economic/industrial censuses | Verify actual country-code coverage, activity codes, business population and latest published year. |
| Sector-specific operating signals | [Primary](../sectors/primary.md), [secondary](../sectors/secondary.md), [tertiary](../sectors/tertiary.md), [quaternary](../sectors/quaternary.md) guides | Select activity-specific sources; physical output, transactions, accounts and patents are not GVA. |
| National statistics office | [Office of Statistics, Budget and Economic Management, Overseas Development Assistance, and Compact Management (SBOC)](http://www.sboc.fm/index.php) | prior direct request unresolved; verify browser/data route; [prior source register](../../evidence/national-source-register.csv). |

## Country-to-company research steps

1. Download a **same-year, same-release** national industry GVA table and reconcile children to the published country total. Record local classification, current/real valuation and taxes less subsidies on products.
2. For each material industry, add jobs/establishments, physical output or service-use measures, and monthly/quarterly signals with their own coverage and unit. Compare domestic demand with production, imports and exports separately.
3. Map the activity to firms using national registers, regulators, annual filings and verified segment/geographic revenue. A public-company list alone misses private and informal participants. Label any estimate and show a range.

[Folder overview](../README.md) · [Sector map](../sector-map.md) · [Fast signals](../fast-sector-signals.md) · [Company discovery](../company-discovery.md) · [Sizing method](../sizing-and-triangulation.md) · [Coverage notes](../coverage-and-method.md) · [Country index](README.md).
