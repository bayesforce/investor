# Japan — trade and external-flow data route

**Research snapshot: 19 December 2026.** This page shows the latest *nonblank* annual rows in the downloaded WDI extract. Years differ by series; they are not all 2026 observations. A dash means no matching sampled row, not zero activity.

## Observed international baseline

| Measure | Latest year | Value | Unit | Nonblank years |
| --- | ---: | ---: | --- | ---: |
| Merchandise exports (`TX.VAL.MRCH.CD.WT`) | 2025 | 738.04 | USD bn | 66 |
| Merchandise imports (`TM.VAL.MRCH.CD.WT`) | 2025 | 757.14 | USD bn | 66 |
| National-accounts goods/services exports (`NE.EXP.GNFS.CD`) | 2024 | 920.96 | USD bn | 55 |
| National-accounts goods/services imports (`NE.IMP.GNFS.CD`) | 2024 | 958.38 | USD bn | 55 |
| Current-account balance (BoP) (`BN.CAB.XOKA.CD`) | 2025 | 215.77 | USD bn | 30 |
| FDI net inflows (BoP) (`BX.KLT.DINV.CD.WD`) | 2025 | 45.81 | USD bn | 56 |
| Personal remittances received (`BX.TRF.PWKR.CD.DT`) | 2025 | 4.73 | USD bn | 43 |
| Applied tariff, trade-weighted mean (`TM.TAX.MRCH.WM.AR.ZS`) | 2022 | 1.64 | % | 35 |
| Applied tariff, simple mean (`TM.TAX.MRCH.SM.AR.ZS`) | 2022 | 1.99 | % | 35 |

[Measured WDI extract](../evidence/wdi-trade-external-tariffs-latest.csv). Merchandise trade, national-accounts goods/services and BoP current account have different definitions. FDI and remittances are flows; a tariff mean is not a line-level duty. The WDI source update timestamp is **2026-12-16**, but the latest observation year is shown in the table.

## Observed 2024 merchandise product sample

The free UN Comtrade **keyless preview** returned annual HS2 values against the **world aggregate**. These rows show product mix, not bilateral counterparties or current-month trade. Reporter code: `392`.

| Flow | HS2 rows returned | Largest selected chapters by 2024 value |
| --- | ---: | --- |
| Exports | 97 | 87 Vehicles and parts ($150.9bn); 84 Machinery and mechanical appliances ($125.7bn); 85 Electrical machinery and electronics ($101.1bn); 99 Special/unspecified goods ($58.9bn); 90 Precision and medical instruments ($36.2bn) |
| Imports | 97 | 27 Mineral fuels and petroleum ($168.7bn); 85 Electrical machinery and electronics ($106.1bn); 84 Machinery and mechanical appliances ($72.8bn); 30 Pharmaceuticals ($30.2bn); 26 Ores ($27.8bn) |

[Full six-market HS2 sample](../evidence/comtrade-six-market-hs2-2024.csv). The preview cap is 500 rows per query; use the registered API or national bulk route for a complete HS6 × partner matrix. An absent HS2 row is not proof of zero trade.

## National official routes

| Subject | Source | Resolution and caution |
| --- | --- | --- |
| Goods | [MOF/Japan Customs downloads](https://www.customs.go.jp/toukei/info/tsdl_e.htm) | Commodity × country, monthly/annual; use national statistical-code version. |
| External accounts | [BoJ BoP time series](https://www.stat-search.boj.or.jp/ssi/mtshtml/bp01_m_1_en.html) | Monthly current/financial account series in yen. |
| Tariff | [Japan Customs tariff schedule](https://www.customs.go.jp/english/tariff/index.htm) | Dated schedule, preferences and statistical subdivisions. |

## Interpretation

For country/commodity exposure, obtain a **reporter–partner–HS6** matrix, then match the *importing* market’s dated tariff schedule. For external financing, keep BoP transactions, bilateral investment positions and maritime proxies in separate series. Verify commercial display rights before serving records in Investor.

[Overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
