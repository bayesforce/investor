# China — trade and external-flow data route

**Research snapshot: 19 December 2026.** This page shows the latest *nonblank* annual rows in the downloaded WDI extract. Years differ by series; they are not all 2026 observations. A dash means no matching sampled row, not zero activity.

## Observed international baseline

| Measure | Latest year | Value | Unit | Nonblank years |
| --- | ---: | ---: | --- | ---: |
| Merchandise exports (`TX.VAL.MRCH.CD.WT`) | 2025 | 3,770.54 | USD bn | 66 |
| Merchandise imports (`TM.VAL.MRCH.CD.WT`) | 2025 | 2,587.78 | USD bn | 66 |
| National-accounts goods/services exports (`NE.EXP.GNFS.CD`) | 2025 | 4,108.47 | USD bn | 66 |
| National-accounts goods/services imports (`NE.IMP.GNFS.CD`) | 2025 | 3,292.28 | USD bn | 66 |
| Current-account balance (BoP) (`BN.CAB.XOKA.CD`) | 2025 | 735.02 | USD bn | 44 |
| FDI net inflows (BoP) (`BX.KLT.DINV.CD.WD`) | 2025 | 79.98 | USD bn | 47 |
| Personal remittances received (`BX.TRF.PWKR.CD.DT`) | 2025 | 30.00 | USD bn | 44 |
| Applied tariff, trade-weighted mean (`TM.TAX.MRCH.WM.AR.ZS`) | 2022 | 2.18 | % | 28 |
| Applied tariff, simple mean (`TM.TAX.MRCH.SM.AR.ZS`) | 2022 | 5.36 | % | 28 |

[Measured WDI extract](../evidence/wdi-trade-external-tariffs-latest.csv). Merchandise trade, national-accounts goods/services and BoP current account have different definitions. FDI and remittances are flows; a tariff mean is not a line-level duty. The WDI source update timestamp is **2026-12-16**, but the latest observation year is shown in the table.

## Observed 2024 merchandise product sample

The free UN Comtrade **keyless preview** returned annual HS2 values against the **world aggregate**. These rows show product mix, not bilateral counterparties or current-month trade. Reporter code: `156`.

| Flow | HS2 rows returned | Largest selected chapters by 2024 value |
| --- | ---: | --- |
| Exports | 97 | 85 Electrical machinery and electronics ($927.1bn); 84 Machinery and mechanical appliances ($568.1bn); 87 Vehicles and parts ($216.0bn); 39 Plastics ($141.2bn); 94 Furniture and lighting ($126.3bn) |
| Imports | 97 | 85 Electrical machinery and electronics ($583.9bn); 27 Mineral fuels and petroleum ($504.0bn); 26 Ores ($251.1bn); 84 Machinery and mechanical appliances ($229.1bn); 71 Gems, precious metals and jewellery ($118.9bn) |

[Full six-market HS2 sample](../evidence/comtrade-six-market-hs2-2024.csv). The preview cap is 500 rows per query; use the registered API or national bulk route for a complete HS6 × partner matrix. An absent HS2 row is not proof of zero trade.

## National official routes

| Subject | Source | Resolution and caution |
| --- | --- | --- |
| Goods | [GACC public statistics query](https://online.customs.gov.cn/static/pages/mySearch.html) | National customs data; bulk automation quota and English fields not verified. |
| External accounts | [SAFE BoP time series](https://www.safe.gov.cn/en/BalanceofPayments/index.html) | Quarterly full BoP; monthly selected goods/services series. |
| Tariff | [GACC tariff inquiry](https://online.customs.gov.cn/static/pages/mySearch.html) and [MOF dated measures](https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251229_3980625.htm) | Check current national line, provisional/preferential/additional duties and effective dates. |

## Interpretation

For country/commodity exposure, obtain a **reporter–partner–HS6** matrix, then match the *importing* market’s dated tariff schedule. For external financing, keep BoP transactions, bilateral investment positions and maritime proxies in separate series. Verify commercial display rights before serving records in Investor.

[Overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
