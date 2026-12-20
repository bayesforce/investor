# China — sectoral decomposition data route

**Research snapshot: 19 December 2026.** Country/economy key: **CHN**. Latest nonblank observations from the [measured WDI extract](../evidence/wdi-sector-baseline-latest.csv) are shown below. Years can differ by metric; a dash means no nonblank sampled WDI value in 2000–2026, not zero activity. These broad rows do not yet split all sectors or identify their firms.

## Measured broad-industry baseline

| Measure | Year | Value | Unit | Nonblank years in 2000–2026 |
| --- | ---: | ---: | --- | ---: |
| GDP at market prices (`NY.GDP.MKTP.CD`) | 2025 | 19,498.04 | USD bn | 26 |
| Agriculture, forestry and fishing GVA (`NV.AGR.TOTL.CD`) | 2025 | 1,298.31 | USD bn | 26 |
| Agriculture, forestry and fishing / GDP (`NV.AGR.TOTL.ZS`) | 2025 | 6.66 | % | 26 |
| Industry including construction GVA (`NV.IND.TOTL.CD`) | 2025 | 6,949.42 | USD bn | 26 |
| Industry including construction / GDP (`NV.IND.TOTL.ZS`) | 2025 | 35.64 | % | 26 |
| Manufacturing GVA (within industry) (`NV.IND.MANF.CD`) | 2025 | 4,822.73 | USD bn | 22 |
| Manufacturing / GDP (within industry) (`NV.IND.MANF.ZS`) | 2025 | 24.73 | % | 22 |
| Services GVA (`NV.SRV.TOTL.CD`) | 2025 | 11,250.30 | USD bn | 26 |
| Services / GDP (`NV.SRV.TOTL.ZS`) | 2025 | 57.70 | % | 26 |
| Agriculture employment share (modelled) (`SL.AGR.EMPL.ZS`) | 2025 | 21.68 | % | 26 |
| Industry employment share (modelled) (`SL.IND.EMPL.ZS`) | 2025 | 31.79 | % | 26 |
| Services employment share (modelled) (`SL.SRV.EMPL.ZS`) | 2025 | 46.53 | % | 26 |

WDI shares above use **GDP** as denominator. Agriculture + industry + services need not equal 100% because GDP also includes net product taxes and possible accounting adjustments. Manufacturing sits **inside industry**. Employment shares are ILO-modelled. Latest values from different years must not be added or used as a same-year reconciliation. The WDI dataset update timestamp was **16 December 2026**; it is distinct from each observation year.

## Deeper free acquisition routes

| Need | Route | What to validate |
| --- | --- | --- |
| Official industry GVA | [NBS statistical database](https://data.stats.gov.cn/) and [final GDP release](https://www.stats.gov.cn/english/PressRelease/202512/t20251230_1962210.html) | Use NBS revisions and Chinese industry-classification version. |
| Structural and monthly detail | NBS economic census, industrial and services releases | Separate above-designated-size businesses from all-industry national accounts. |
| Digital overlay | [NBS digital-core satellite GVA](https://www.stats.gov.cn/xxgk/sjfb/zxfb2020/202512/t20251230_1962177.html) | Scope-specific overlay; already counted in official industries. |
| Monthly retail and product demand | [NBS monthly retail release](https://www.stats.gov.cn/sj/zxfbhjd/202612/t20261215_1966080.html) | Product categories for above-designated-size firms have narrower coverage. |
| Listed-company disclosures | [SSE XBRL reports](https://english.sse.com.cn/markets/dataservice/xbrl/) and [CNINFO](https://www.cninfo.com.cn/new/commonUrl?url=disclosure%2Flist%2Fnotice) | Match consolidated segments to domestic production. |

## Country-to-company research steps

1. Download a **same-year, same-release** national industry GVA table and reconcile children to the published country total. Record local classification, current/real valuation and taxes less subsidies on products.
2. For each material industry, add jobs/establishments, physical output or service-use measures, and monthly/quarterly signals with their own coverage and unit. Compare domestic demand with production, imports and exports separately.
3. Map the activity to firms using national registers, regulators, annual filings and verified segment/geographic revenue. A public-company list alone misses private and informal participants. Label any estimate and show a range.

[Folder overview](../README.md) · [Sector map](../sector-map.md) · [Fast signals](../fast-sector-signals.md) · [Company discovery](../company-discovery.md) · [Sizing method](../sizing-and-triangulation.md) · [Coverage notes](../coverage-and-method.md) · [Country index](README.md).
