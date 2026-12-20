# India — trade and external-flow data route

**Research snapshot: 19 December 2026.** This page shows the latest *nonblank* annual rows in the downloaded WDI extract. Years differ by series; they are not all 2026 observations. A dash means no matching sampled row, not zero activity.

## Observed international baseline

| Measure | Latest year | Value | Unit | Nonblank years |
| --- | ---: | ---: | --- | ---: |
| Merchandise exports (`TX.VAL.MRCH.CD.WT`) | 2025 | 445.04 | USD bn | 66 |
| Merchandise imports (`TM.VAL.MRCH.CD.WT`) | 2025 | 755.33 | USD bn | 66 |
| National-accounts goods/services exports (`NE.EXP.GNFS.CD`) | 2025 | 868.03 | USD bn | 66 |
| National-accounts goods/services imports (`NE.IMP.GNFS.CD`) | 2025 | 956.17 | USD bn | 66 |
| Current-account balance (BoP) (`BN.CAB.XOKA.CD`) | 2025 | -20.23 | USD bn | 51 |
| FDI net inflows (BoP) (`BX.KLT.DINV.CD.WD`) | 2025 | 40.79 | USD bn | 56 |
| Personal remittances received (`BX.TRF.PWKR.CD.DT`) | 2025 | 150.71 | USD bn | 51 |
| Applied tariff, trade-weighted mean (`TM.TAX.MRCH.WM.AR.ZS`) | 2022 | 4.59 | % | 27 |
| Applied tariff, simple mean (`TM.TAX.MRCH.SM.AR.ZS`) | 2022 | 10.06 | % | 27 |

[Measured WDI extract](../evidence/wdi-trade-external-tariffs-latest.csv). Merchandise trade, national-accounts goods/services and BoP current account have different definitions. FDI and remittances are flows; a tariff mean is not a line-level duty. The WDI source update timestamp is **2026-12-16**, but the latest observation year is shown in the table.

## Observed 2024 merchandise product sample

The free UN Comtrade **keyless preview** returned annual HS2 values against the **world aggregate**. These rows show product mix, not bilateral counterparties or current-month trade. Reporter code: `699`.

| Flow | HS2 rows returned | Largest selected chapters by 2024 value |
| --- | ---: | --- |
| Exports | 97 | 27 Mineral fuels and petroleum ($74.3bn); 85 Electrical machinery and electronics ($39.4bn); 84 Machinery and mechanical appliances ($32.0bn); 71 Gems, precious metals and jewellery ($29.2bn); 30 Pharmaceuticals ($23.0bn) |
| Imports | 97 | 27 Mineral fuels and petroleum ($217.9bn); 71 Gems, precious metals and jewellery ($89.4bn); 85 Electrical machinery and electronics ($83.5bn); 84 Machinery and mechanical appliances ($60.8bn); 29 Organic chemicals ($25.7bn) |

[Full six-market HS2 sample](../evidence/comtrade-six-market-hs2-2024.csv). The preview cap is 500 rows per query; use the registered API or national bulk route for a complete HS6 × partner matrix. An absent HS2 row is not proof of zero trade.

## National official routes

| Subject | Source | Resolution and caution |
| --- | --- | --- |
| Goods | [DGCI&S Export Import Data Bank](https://www.commerce.gov.in/ministryofcommerce/node/893) | Monthly from Jan 2007; HS8, partner, currency and quantity. Download/API quota not verified. |
| External accounts | [RBI BoP and DBIE](https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=62890) | Quarterly; reconcile customs and banking/BoP goods. |
| Tariff | [CBIC customs tariff schedules](https://www.cbic.gov.in/entities/cbic-content-mst/MTEyMDY%3D) | Use line-level legal rate and dated notifications, including applicable surcharges/preference. |

## Interpretation

For country/commodity exposure, obtain a **reporter–partner–HS6** matrix, then match the *importing* market’s dated tariff schedule. For external financing, keep BoP transactions, bilateral investment positions and maritime proxies in separate series. Verify commercial display rights before serving records in Investor.

[Overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
