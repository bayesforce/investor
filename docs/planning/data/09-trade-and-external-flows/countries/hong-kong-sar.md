# Hong Kong SAR — trade and external-flow data route

**Research snapshot: 19 December 2026.** This page shows the latest *nonblank* annual rows in the downloaded WDI extract. Years differ by series; they are not all 2026 observations. A dash means no matching sampled row, not zero activity.

## Observed international baseline

| Measure | Latest year | Value | Unit | Nonblank years |
| --- | ---: | ---: | --- | ---: |
| Merchandise exports (`TX.VAL.MRCH.CD.WT`) | 2025 | 753.58 | USD bn | 66 |
| Merchandise imports (`TM.VAL.MRCH.CD.WT`) | 2025 | 831.83 | USD bn | 66 |
| National-accounts goods/services exports (`NE.EXP.GNFS.CD`) | 2025 | 853.81 | USD bn | 65 |
| National-accounts goods/services imports (`NE.IMP.GNFS.CD`) | 2025 | 841.37 | USD bn | 65 |
| Current-account balance (BoP) (`BN.CAB.XOKA.CD`) | 2025 | 52.33 | USD bn | 28 |
| FDI net inflows (BoP) (`BX.KLT.DINV.CD.WD`) | 2025 | 120.98 | USD bn | 56 |
| Personal remittances received (`BX.TRF.PWKR.CD.DT`) | 2025 | 0.48 | USD bn | 28 |
| Applied tariff, trade-weighted mean (`TM.TAX.MRCH.WM.AR.ZS`) | 2022 | 0.00 | % | 28 |
| Applied tariff, simple mean (`TM.TAX.MRCH.SM.AR.ZS`) | 2022 | 0.00 | % | 28 |

[Measured WDI extract](../evidence/wdi-trade-external-tariffs-latest.csv). Merchandise trade, national-accounts goods/services and BoP current account have different definitions. FDI and remittances are flows; a tariff mean is not a line-level duty. The WDI source update timestamp is **2026-12-16**, but the latest observation year is shown in the table.

## Next national source checks

1. Find the customs/statistics office’s goods release. Record product classification, partner definition, monthly/annual period, valuation and whether a public bulk file or API works.
2. Find the central bank or statistics office’s BoP and IIP series. Check the latest reference period, BPM version, currency, sign convention and revisions.
3. Find the customs tariff schedule and legal changes by effective date; use [WITS/UNCTAD TRAINS](https://wits.worldbank.org/witsapiintro.aspx) and [WTO TTD](https://ttd.wto.org/en/api-docs/ttd-standard) as cross-country routes.

## Interpretation

For country/commodity exposure, obtain a **reporter–partner–HS6** matrix, then match the *importing* market’s dated tariff schedule. For external financing, keep BoP transactions, bilateral investment positions and maritime proxies in separate series. Verify commercial display rights before serving records in Investor.

[Overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
