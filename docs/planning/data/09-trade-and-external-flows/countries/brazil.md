# Brazil — trade and external-flow data route

**Research snapshot: 19 December 2026.** This page shows the latest *nonblank* annual rows in the downloaded WDI extract. Years differ by series; they are not all 2026 observations. A dash means no matching sampled row, not zero activity.

## Observed international baseline

| Measure | Latest year | Value | Unit | Nonblank years |
| --- | ---: | ---: | --- | ---: |
| Merchandise exports (`TX.VAL.MRCH.CD.WT`) | 2025 | 348.28 | USD bn | 66 |
| Merchandise imports (`TM.VAL.MRCH.CD.WT`) | 2025 | 293.70 | USD bn | 66 |
| National-accounts goods/services exports (`NE.EXP.GNFS.CD`) | 2025 | 406.30 | USD bn | 66 |
| National-accounts goods/services imports (`NE.IMP.GNFS.CD`) | 2025 | 398.32 | USD bn | 66 |
| Current-account balance (BoP) (`BN.CAB.XOKA.CD`) | 2025 | -67.40 | USD bn | 51 |
| FDI net inflows (BoP) (`BX.KLT.DINV.CD.WD`) | 2025 | 85.04 | USD bn | 56 |
| Personal remittances received (`BX.TRF.PWKR.CD.DT`) | 2025 | 4.76 | USD bn | 51 |
| Applied tariff, trade-weighted mean (`TM.TAX.MRCH.WM.AR.ZS`) | 2022 | 7.26 | % | 34 |
| Applied tariff, simple mean (`TM.TAX.MRCH.SM.AR.ZS`) | 2022 | 13.29 | % | 34 |

[Measured WDI extract](../evidence/wdi-trade-external-tariffs-latest.csv). Merchandise trade, national-accounts goods/services and BoP current account have different definitions. FDI and remittances are flows; a tariff mean is not a line-level duty. The WDI source update timestamp is **2026-12-16**, but the latest observation year is shown in the table.

## Observed 2024 merchandise product sample

The free UN Comtrade **keyless preview** returned annual HS2 values against the **world aggregate**. These rows show product mix, not bilateral counterparties or current-month trade. Reporter code: `76`.

| Flow | HS2 rows returned | Largest selected chapters by 2024 value |
| --- | ---: | --- |
| Exports | 96 | 27 Mineral fuels and petroleum ($57.2bn); 12 Oilseeds ($43.8bn); 26 Ores ($35.0bn); 02 Meat ($24.5bn); 17 Sugar ($18.8bn) |
| Imports | 96 | 84 Machinery and mechanical appliances ($42.8bn); 27 Mineral fuels and petroleum ($36.6bn); 85 Electrical machinery and electronics ($32.5bn); 87 Vehicles and parts ($24.1bn); 31 Fertilizers ($15.0bn) |

[Full six-market HS2 sample](../evidence/comtrade-six-market-hs2-2024.csv). The preview cap is 500 rows per query; use the registered API or national bulk route for a complete HS6 × partner matrix. An absent HS2 row is not proof of zero trade.

## National official routes

| Subject | Source | Resolution and caution |
| --- | --- | --- |
| Goods | [MDIC Comex Stat](https://comexstat.mdic.gov.br/) and [open CSV](https://www.gov.br/mdic/pt-br/assuntos/comercio-exterior/estatisticas/base-de-dados-bruta) | Monthly NCM/partner/state/mode since 1997; open files preferred for large extracts. |
| External accounts | [BCB SGS external accounts](https://opendata.bcb.gov.br/en/dataset/22707-balance-on-goods---balance-of-payments---monthly---net) | Monthly BoP series; distinguish MDIC customs base from BCB-adjusted goods. |
| Tariff | [Receita NCM/TEC](https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/classificacao-fiscal-de-mercadorias/ncm) | Mercosur common tariff, national exceptions, origin and dated changes. |

## Interpretation

For country/commodity exposure, obtain a **reporter–partner–HS6** matrix, then match the *importing* market’s dated tariff schedule. For external financing, keep BoP transactions, bilateral investment positions and maritime proxies in separate series. Verify commercial display rights before serving records in Investor.

[Overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
