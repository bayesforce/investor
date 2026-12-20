# United States — trade and external-flow data route

**Research snapshot: 19 December 2026.** This page shows the latest *nonblank* annual rows in the downloaded WDI extract. Years differ by series; they are not all 2026 observations. A dash means no matching sampled row, not zero activity.

## Observed international baseline

| Measure | Latest year | Value | Unit | Nonblank years |
| --- | ---: | ---: | --- | ---: |
| Merchandise exports (`TX.VAL.MRCH.CD.WT`) | 2025 | 2,179.89 | USD bn | 66 |
| Merchandise imports (`TM.VAL.MRCH.CD.WT`) | 2025 | 3,505.19 | USD bn | 66 |
| National-accounts goods/services exports (`NE.EXP.GNFS.CD`) | 2024 | 3,215.37 | USD bn | 55 |
| National-accounts goods/services imports (`NE.IMP.GNFS.CD`) | 2024 | 4,113.83 | USD bn | 55 |
| Current-account balance (BoP) (`BN.CAB.XOKA.CD`) | 2025 | -1,177.07 | USD bn | 56 |
| FDI net inflows (BoP) (`BX.KLT.DINV.CD.WD`) | 2025 | 307.02 | USD bn | 56 |
| Personal remittances received (`BX.TRF.PWKR.CD.DT`) | 2025 | 9.35 | USD bn | 49 |
| Applied tariff, trade-weighted mean (`TM.TAX.MRCH.WM.AR.ZS`) | 2022 | 1.49 | % | 33 |
| Applied tariff, simple mean (`TM.TAX.MRCH.SM.AR.ZS`) | 2022 | 2.72 | % | 33 |

[Measured WDI extract](../evidence/wdi-trade-external-tariffs-latest.csv). Merchandise trade, national-accounts goods/services and BoP current account have different definitions. FDI and remittances are flows; a tariff mean is not a line-level duty. The WDI source update timestamp is **2026-12-16**, but the latest observation year is shown in the table.

## Observed 2024 merchandise product sample

The free UN Comtrade **keyless preview** returned annual HS2 values against the **world aggregate**. These rows show product mix, not bilateral counterparties or current-month trade. Reporter code: `842`.

| Flow | HS2 rows returned | Largest selected chapters by 2024 value |
| --- | ---: | --- |
| Exports | 97 | 27 Mineral fuels and petroleum ($320.1bn); 84 Machinery and mechanical appliances ($252.4bn); 85 Electrical machinery and electronics ($213.9bn); 87 Vehicles and parts ($143.8bn); 88 Aircraft and spacecraft ($134.2bn) |
| Imports | 97 | 84 Machinery and mechanical appliances ($531.2bn); 85 Electrical machinery and electronics ($485.9bn); 87 Vehicles and parts ($391.5bn); 27 Mineral fuels and petroleum ($251.1bn); 30 Pharmaceuticals ($212.7bn) |

[Full six-market HS2 sample](../evidence/comtrade-six-market-hs2-2024.csv). The preview cap is 500 rows per query; use the registered API or national bulk route for a complete HS6 × partner matrix. An absent HS2 row is not proof of zero trade.

## National official routes

| Subject | Source | Resolution and caution |
| --- | --- | --- |
| Goods | [USITC DataWeb](https://www.usitc.gov/applications/dataweb/about) and [Census API](https://www.census.gov/foreign-trade/reference/guides/Guide_to_the_International_Trade_API_Query_Builder_Tool.pdf) | Monthly, partner and 10-digit tariff/statistical codes; DataWeb API needs a key. |
| External accounts | [BEA ITA/IIP API](https://apps.bea.gov/API/signup/) | Quarterly/annual transaction and position data; BoP-adjusted goods differ from Census. |
| Tariff | [USITC HTS and tariff data](https://dataweb.usitc.gov/) | Include dated measures, duty programs, origin and customs treatment. |

## Interpretation

For country/commodity exposure, obtain a **reporter–partner–HS6** matrix, then match the *importing* market’s dated tariff schedule. For external financing, keep BoP transactions, bilateral investment positions and maritime proxies in separate series. Verify commercial display rights before serving records in Investor.

[Overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
