# United States — sectoral decomposition data route

**Research snapshot: 19 December 2026.** Country/economy key: **USA**. Latest nonblank observations from the [measured WDI extract](../evidence/wdi-sector-baseline-latest.csv) are shown below. Years can differ by metric; a dash means no nonblank sampled WDI value in 2000–2026, not zero activity. These broad rows do not yet split all sectors or identify their firms.

## Measured broad-industry baseline

| Measure | Year | Value | Unit | Nonblank years in 2000–2026 |
| --- | ---: | ---: | --- | ---: |
| GDP at market prices (`NY.GDP.MKTP.CD`) | 2025 | 30,769.70 | USD bn | 26 |
| Agriculture, forestry and fishing GVA (`NV.AGR.TOTL.CD`) | 2024 | 275.79 | USD bn | 25 |
| Agriculture, forestry and fishing / GDP (`NV.AGR.TOTL.ZS`) | 2024 | 0.94 | % | 25 |
| Industry including construction GVA (`NV.IND.TOTL.CD`) | 2024 | 5,081.25 | USD bn | 25 |
| Industry including construction / GDP (`NV.IND.TOTL.ZS`) | 2024 | 17.34 | % | 25 |
| Manufacturing GVA (within industry) (`NV.IND.MANF.CD`) | 2024 | 2,895.56 | USD bn | 25 |
| Manufacturing / GDP (within industry) (`NV.IND.MANF.ZS`) | 2024 | 9.88 | % | 25 |
| Services GVA (`NV.SRV.TOTL.CD`) | 2024 | 22,930.65 | USD bn | 25 |
| Services / GDP (`NV.SRV.TOTL.ZS`) | 2024 | 78.27 | % | 25 |
| Agriculture employment share (modelled) (`SL.AGR.EMPL.ZS`) | 2025 | 1.52 | % | 26 |
| Industry employment share (modelled) (`SL.IND.EMPL.ZS`) | 2025 | 18.91 | % | 26 |
| Services employment share (modelled) (`SL.SRV.EMPL.ZS`) | 2025 | 79.56 | % | 26 |

WDI shares above use **GDP** as denominator. Agriculture + industry + services need not equal 100% because GDP also includes net product taxes and possible accounting adjustments. Manufacturing sits **inside industry**. Employment shares are ILO-modelled. Latest values from different years must not be added or used as a same-year reconciliation. The WDI dataset update timestamp was **16 December 2026**; it is distinct from each observation year.

## Deeper free acquisition routes

| Need | Route | What to validate |
| --- | --- | --- |
| Official industry GVA | [BEA industry accounts/API](https://apps.bea.gov/api/) | NAICS-linked current/real GVA and industry accounts. |
| Firms and factories | [Economic Census API](https://www.census.gov/data/developers/data-sets/economic-census.html) and [AIES](https://www.census.gov/data/developers/data-sets/aies.2024.html) | Five-year structural census and annual employer-business survey; Census API key required. |
| Compare players | SEC filings and sector regulators | Segment/geographic revenue and national business coverage need matching scope. |
| Monthly demand | [Census Monthly Retail Trade Survey](https://www.census.gov/retail/mrts_general_faqs.html) and [BEA PCE](https://www.bea.gov/data/consumer-spending/main) | Seller sales and household purchases differ; neither is GVA. |

## Country-to-company research steps

1. Download a **same-year, same-release** national industry GVA table and reconcile children to the published country total. Record local classification, current/real valuation and taxes less subsidies on products.
2. For each material industry, add jobs/establishments, physical output or service-use measures, and monthly/quarterly signals with their own coverage and unit. Compare domestic demand with production, imports and exports separately.
3. Map the activity to firms using national registers, regulators, annual filings and verified segment/geographic revenue. A public-company list alone misses private and informal participants. Label any estimate and show a range.

[Folder overview](../README.md) · [Sector map](../sector-map.md) · [Fast signals](../fast-sector-signals.md) · [Company discovery](../company-discovery.md) · [Sizing method](../sizing-and-triangulation.md) · [Coverage notes](../coverage-and-method.md) · [Country index](README.md).
