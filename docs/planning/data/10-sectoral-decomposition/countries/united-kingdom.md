# United Kingdom — sectoral decomposition data route

**Research snapshot: 19 December 2026.** Country/economy key: **GBR**. Latest nonblank observations from the [measured WDI extract](../evidence/wdi-sector-baseline-latest.csv) are shown below. Years can differ by metric; a dash means no nonblank sampled WDI value in 2000–2026, not zero activity. These broad rows do not yet split all sectors or identify their firms.

## Measured broad-industry baseline

| Measure | Year | Value | Unit | Nonblank years in 2000–2026 |
| --- | ---: | ---: | --- | ---: |
| GDP at market prices (`NY.GDP.MKTP.CD`) | 2025 | 4,008.82 | USD bn | 26 |
| Agriculture, forestry and fishing GVA (`NV.AGR.TOTL.CD`) | 2025 | 25.62 | USD bn | 26 |
| Agriculture, forestry and fishing / GDP (`NV.AGR.TOTL.ZS`) | 2025 | 0.64 | % | 26 |
| Industry including construction GVA (`NV.IND.TOTL.CD`) | 2025 | 659.99 | USD bn | 26 |
| Industry including construction / GDP (`NV.IND.TOTL.ZS`) | 2025 | 16.46 | % | 26 |
| Manufacturing GVA (within industry) (`NV.IND.MANF.CD`) | 2025 | 307.30 | USD bn | 26 |
| Manufacturing / GDP (within industry) (`NV.IND.MANF.ZS`) | 2025 | 7.67 | % | 26 |
| Services GVA (`NV.SRV.TOTL.CD`) | 2025 | 2,925.81 | USD bn | 26 |
| Services / GDP (`NV.SRV.TOTL.ZS`) | 2025 | 72.98 | % | 26 |
| Agriculture employment share (modelled) (`SL.AGR.EMPL.ZS`) | 2025 | 0.85 | % | 26 |
| Industry employment share (modelled) (`SL.IND.EMPL.ZS`) | 2025 | 15.91 | % | 26 |
| Services employment share (modelled) (`SL.SRV.EMPL.ZS`) | 2025 | 83.23 | % | 26 |

WDI shares above use **GDP** as denominator. Agriculture + industry + services need not equal 100% because GDP also includes net product taxes and possible accounting adjustments. Manufacturing sits **inside industry**. Employment shares are ILO-modelled. Latest values from different years must not be added or used as a same-year reconciliation. The WDI dataset update timestamp was **16 December 2026**; it is distinct from each observation year.

## Deeper free acquisition routes

| Need | Route | What to validate |
| --- | --- | --- |
| Official industry GVA | [ONS Blue Book industrial analysis](https://www.ons.gov.uk/economy/grossdomesticproductgdp/compendium/unitedkingdomnationalaccountsthebluebook/2026/theindustrialanalysis/pdf) | Use SIC 2007 and one release vintage. |
| Monthly detailed trend | [ONS low-level industry GVA](https://www.ons.gov.uk/economy/economicoutputandproductivity/output/datasets/monthlygdplowlevelindustrydata) | Monthly volume estimates; do not combine with annual nominal shares as if same metric. |
| Firms and labour | ONS business/Annual Business Survey and labour tables | Check business-economy coverage and employment concept. |
| Card and merchant signals | [ONS card spending](https://www.ons.gov.uk/economy/economicoutputandproductivity/output/datasets/ukspendingoncreditanddebitcards) and [Visa MCC study](https://www.ons.gov.uk/economy/nationalaccounts/balanceofpayments/articles/consumercardspendingecommerceanddigitaltradeinsightsintheuk/2019to2025) | Card schemes cover only part of spending and MCC does not map exactly to SIC. |
| Company records | [Companies House API](https://developer.company-information.service.gov.uk/get-started) | 600 requests per five minutes; legal entity records do not contain full segment sales. |

## Country-to-company research steps

1. Download a **same-year, same-release** national industry GVA table and reconcile children to the published country total. Record local classification, current/real valuation and taxes less subsidies on products.
2. For each material industry, add jobs/establishments, physical output or service-use measures, and monthly/quarterly signals with their own coverage and unit. Compare domestic demand with production, imports and exports separately.
3. Map the activity to firms using national registers, regulators, annual filings and verified segment/geographic revenue. A public-company list alone misses private and informal participants. Label any estimate and show a range.

[Folder overview](../README.md) · [Sector map](../sector-map.md) · [Fast signals](../fast-sector-signals.md) · [Company discovery](../company-discovery.md) · [Sizing method](../sizing-and-triangulation.md) · [Coverage notes](../coverage-and-method.md) · [Country index](README.md).
