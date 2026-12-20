# India — sectoral decomposition data route

**Research snapshot: 19 December 2026.** Country/economy key: **IND**. Latest nonblank observations from the [measured WDI extract](../evidence/wdi-sector-baseline-latest.csv) are shown below. Years can differ by metric; a dash means no nonblank sampled WDI value in 2000–2026, not zero activity. These broad rows do not yet split all sectors or identify their firms.

## Measured broad-industry baseline

| Measure | Year | Value | Unit | Nonblank years in 2000–2026 |
| --- | ---: | ---: | --- | ---: |
| GDP at market prices (`NY.GDP.MKTP.CD`) | 2025 | 3,908.96 | USD bn | 26 |
| Agriculture, forestry and fishing GVA (`NV.AGR.TOTL.CD`) | 2025 | 646.68 | USD bn | 26 |
| Agriculture, forestry and fishing / GDP (`NV.AGR.TOTL.ZS`) | 2025 | 16.54 | % | 26 |
| Industry including construction GVA (`NV.IND.TOTL.CD`) | 2025 | 986.62 | USD bn | 26 |
| Industry including construction / GDP (`NV.IND.TOTL.ZS`) | 2025 | 25.24 | % | 26 |
| Manufacturing GVA (within industry) (`NV.IND.MANF.CD`) | 2025 | 528.63 | USD bn | 26 |
| Manufacturing / GDP (within industry) (`NV.IND.MANF.ZS`) | 2025 | 13.52 | % | 26 |
| Services GVA (`NV.SRV.TOTL.CD`) | 2025 | 1,920.03 | USD bn | 26 |
| Services / GDP (`NV.SRV.TOTL.ZS`) | 2025 | 49.12 | % | 26 |
| Agriculture employment share (modelled) (`SL.AGR.EMPL.ZS`) | 2025 | 41.63 | % | 26 |
| Industry employment share (modelled) (`SL.IND.EMPL.ZS`) | 2025 | 25.82 | % | 26 |
| Services employment share (modelled) (`SL.SRV.EMPL.ZS`) | 2025 | 32.56 | % | 26 |

WDI shares above use **GDP** as denominator. Agriculture + industry + services need not equal 100% because GDP also includes net product taxes and possible accounting adjustments. Manufacturing sits **inside industry**. Employment shares are ILO-modelled. Latest values from different years must not be added or used as a same-year reconciliation. The WDI dataset update timestamp was **16 December 2026**; it is distinct from each observation year.

## Deeper free acquisition routes

| Need | Route | What to validate |
| --- | --- | --- |
| Official industry GVA | MoSPI [national accounts/eSankhyiki](https://esankhyiki.mospi.gov.in/macroindicators?product=nas&tab=chart) | Reconcile the latest current-price industry children to published parent and GDP. |
| Registered manufacturing | [ASI 2023–24 publication](https://www.mospi.gov.in/sites/default/files/press_release/PressNote_ASI_2023-24_publication_English-F.pdf) | NIC 2/3/4-digit value added, output and jobs; registered factories only. |
| Monthly consumer proxy | [NPCI UPI ecosystem statistics](https://www.npci.org.in/what-we-do/upi/upi-ecosystem-statistics) | Ranked merchant-category value/volume; incomplete category universe, changing ranks and channel share. |
| Listed-company disclosures | [SEBI filing links to NSE/BSE](https://www.sebi.gov.in/curation/corporate_filings.html) | Listed segments do not cover all private, informal or imported supply. |

## Country-to-company research steps

1. Download a **same-year, same-release** national industry GVA table and reconcile children to the published country total. Record local classification, current/real valuation and taxes less subsidies on products.
2. For each material industry, add jobs/establishments, physical output or service-use measures, and monthly/quarterly signals with their own coverage and unit. Compare domestic demand with production, imports and exports separately.
3. Map the activity to firms using national registers, regulators, annual filings and verified segment/geographic revenue. A public-company list alone misses private and informal participants. Label any estimate and show a range.

[Folder overview](../README.md) · [Sector map](../sector-map.md) · [Fast signals](../fast-sector-signals.md) · [Company discovery](../company-discovery.md) · [Sizing method](../sizing-and-triangulation.md) · [Coverage notes](../coverage-and-method.md) · [Country index](README.md).
