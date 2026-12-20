# United Kingdom — trade and external-flow data route

**Research snapshot: 19 December 2026.** This page shows the latest *nonblank* annual rows in the downloaded WDI extract. Years differ by series; they are not all 2026 observations. A dash means no matching sampled row, not zero activity.

## Observed international baseline

| Measure | Latest year | Value | Unit | Nonblank years |
| --- | ---: | ---: | --- | ---: |
| Merchandise exports (`TX.VAL.MRCH.CD.WT`) | 2025 | 554.98 | USD bn | 66 |
| Merchandise imports (`TM.VAL.MRCH.CD.WT`) | 2025 | 948.98 | USD bn | 66 |
| National-accounts goods/services exports (`NE.EXP.GNFS.CD`) | 2025 | 1,202.42 | USD bn | 56 |
| National-accounts goods/services imports (`NE.IMP.GNFS.CD`) | 2025 | 1,254.36 | USD bn | 56 |
| Current-account balance (BoP) (`BN.CAB.XOKA.CD`) | 2025 | -121.14 | USD bn | 56 |
| FDI net inflows (BoP) (`BX.KLT.DINV.CD.WD`) | 2025 | 37.59 | USD bn | 56 |
| Personal remittances received (`BX.TRF.PWKR.CD.DT`) | 2025 | 5.36 | USD bn | 39 |
| Applied tariff, trade-weighted mean (`TM.TAX.MRCH.WM.AR.ZS`) | 2022 | 1.00 | % | 23 |
| Applied tariff, simple mean (`TM.TAX.MRCH.SM.AR.ZS`) | 2022 | 1.13 | % | 23 |

[Measured WDI extract](../evidence/wdi-trade-external-tariffs-latest.csv). Merchandise trade, national-accounts goods/services and BoP current account have different definitions. FDI and remittances are flows; a tariff mean is not a line-level duty. The WDI source update timestamp is **2026-12-16**, but the latest observation year is shown in the table.

## Observed 2024 merchandise product sample

The free UN Comtrade **keyless preview** returned annual HS2 values against the **world aggregate**. These rows show product mix, not bilateral counterparties or current-month trade. Reporter code: `826`.

| Flow | HS2 rows returned | Largest selected chapters by 2024 value |
| --- | ---: | --- |
| Exports | 97 | 84 Machinery and mechanical appliances ($89.9bn); 71 Gems, precious metals and jewellery ($81.5bn); 87 Vehicles and parts ($48.2bn); 27 Mineral fuels and petroleum ($41.2bn); 85 Electrical machinery and electronics ($30.0bn) |
| Imports | 97 | 84 Machinery and mechanical appliances ($98.6bn); 71 Gems, precious metals and jewellery ($92.0bn); 87 Vehicles and parts ($88.4bn); 27 Mineral fuels and petroleum ($81.1bn); 85 Electrical machinery and electronics ($71.6bn) |

[Full six-market HS2 sample](../evidence/comtrade-six-market-hs2-2024.csv). The preview cap is 500 rows per query; use the registered API or national bulk route for a complete HS6 × partner matrix. An absent HS2 row is not proof of zero trade.

## National official routes

| Subject | Source | Resolution and caution |
| --- | --- | --- |
| Goods | [HMRC UK Trade Info API](https://www.uktradeinfo.com/api-documentation/) | Monthly CN8; open API, 40,000 items/page and 60 calls/minute. |
| External accounts | [ONS BoP time series](https://www.ons.gov.uk/economy/nationalaccounts/balanceofpayments/timeseries/hbop) | Quarterly and annual, downloadable with revisions. |
| Tariff | [HMRC Trade Tariff API](https://hub.trade-tariff.service.gov.uk/) | Commodity, origin, duty, quotas and measures by effective date. |

## Interpretation

For country/commodity exposure, obtain a **reporter–partner–HS6** matrix, then match the *importing* market’s dated tariff schedule. For external financing, keep BoP transactions, bilateral investment positions and maritime proxies in separate series. Verify commercial display rights before serving records in Investor.

[Overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
