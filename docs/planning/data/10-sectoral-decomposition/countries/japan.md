# Japan — sectoral decomposition data route

**Research snapshot: 19 December 2026.** Country/economy key: **JPN**. Latest nonblank observations from the [measured WDI extract](../evidence/wdi-sector-baseline-latest.csv) are shown below. Years can differ by metric; a dash means no nonblank sampled WDI value in 2000–2026, not zero activity. These broad rows do not yet split all sectors or identify their firms.

## Measured broad-industry baseline

| Measure | Year | Value | Unit | Nonblank years in 2000–2026 |
| --- | ---: | ---: | --- | ---: |
| GDP at market prices (`NY.GDP.MKTP.CD`) | 2025 | 4,435.16 | USD bn | 26 |
| Agriculture, forestry and fishing GVA (`NV.AGR.TOTL.CD`) | 2024 | 40.15 | USD bn | 25 |
| Agriculture, forestry and fishing / GDP (`NV.AGR.TOTL.ZS`) | 2024 | 0.96 | % | 25 |
| Industry including construction GVA (`NV.IND.TOTL.CD`) | 2024 | 1,122.00 | USD bn | 25 |
| Industry including construction / GDP (`NV.IND.TOTL.ZS`) | 2024 | 26.78 | % | 25 |
| Manufacturing GVA (within industry) (`NV.IND.MANF.CD`) | 2024 | 788.45 | USD bn | 25 |
| Manufacturing / GDP (within industry) (`NV.IND.MANF.ZS`) | 2024 | 18.82 | % | 25 |
| Services GVA (`NV.SRV.TOTL.CD`) | 2024 | 2,992.90 | USD bn | 25 |
| Services / GDP (`NV.SRV.TOTL.ZS`) | 2024 | 71.43 | % | 25 |
| Agriculture employment share (modelled) (`SL.AGR.EMPL.ZS`) | 2025 | 2.81 | % | 26 |
| Industry employment share (modelled) (`SL.IND.EMPL.ZS`) | 2025 | 23.23 | % | 26 |
| Services employment share (modelled) (`SL.SRV.EMPL.ZS`) | 2025 | 73.96 | % | 26 |

WDI shares above use **GDP** as denominator. Agriculture + industry + services need not equal 100% because GDP also includes net product taxes and possible accounting adjustments. Manufacturing sits **inside industry**. Employment shares are ILO-modelled. Latest values from different years must not be added or used as a same-year reconciliation. The WDI dataset update timestamp was **16 December 2026**; it is distinct from each observation year.

## Deeper free acquisition routes

| Need | Route | What to validate |
| --- | --- | --- |
| Official industry GVA | [Cabinet Office SNA](https://www.esri.cao.go.jp/en/sna/menu.html) | Use current-price industry breakdown and published revisions. |
| Businesses and workers | [Economic Census](https://www.stat.go.jp/english/data/e-census.html) and [Annual Business Survey](https://www.stat.go.jp/english/data/kkj/index.html) | JSIC by industry, establishment and enterprise; compare survey population. |
| Current trends | METI production and sector releases | Separate industrial production volumes from value added. |
| Monthly retail | [METI Commercial Sales Statistics](https://www.meti.go.jp/statistics/tyo/syoudou/result-2/) | Retail/wholesale seller sales are not industry GVA. |
| Listed-company filings | [FSA EDINET API v2](https://disclosure2dl.edinet-fsa.go.jp/guide/static/disclosure/WEEK0060.html) | Japanese issuer filings and census establishments have different scope. |

## Country-to-company research steps

1. Download a **same-year, same-release** national industry GVA table and reconcile children to the published country total. Record local classification, current/real valuation and taxes less subsidies on products.
2. For each material industry, add jobs/establishments, physical output or service-use measures, and monthly/quarterly signals with their own coverage and unit. Compare domestic demand with production, imports and exports separately.
3. Map the activity to firms using national registers, regulators, annual filings and verified segment/geographic revenue. A public-company list alone misses private and informal participants. Label any estimate and show a range.

[Folder overview](../README.md) · [Sector map](../sector-map.md) · [Fast signals](../fast-sector-signals.md) · [Company discovery](../company-discovery.md) · [Sizing method](../sizing-and-triangulation.md) · [Coverage notes](../coverage-and-method.md) · [Country index](README.md).
