# Congo (Democratic Republic) — trade and external-flow data route

**Research snapshot: 19 December 2026.** This page shows the latest *nonblank* annual rows in the downloaded WDI extract. Years differ by series; they are not all 2026 observations. A dash means no matching sampled row, not zero activity.

## Observed international baseline

| Measure | Latest year | Value | Unit | Nonblank years |
| --- | ---: | ---: | --- | ---: |
| Merchandise exports (`TX.VAL.MRCH.CD.WT`) | 2025 | 32.00 | USD bn | 66 |
| Merchandise imports (`TM.VAL.MRCH.CD.WT`) | 2025 | 28.20 | USD bn | 66 |
| National-accounts goods/services exports (`NE.EXP.GNFS.CD`) | 2025 | 37.47 | USD bn | 32 |
| National-accounts goods/services imports (`NE.IMP.GNFS.CD`) | 2025 | 41.52 | USD bn | 32 |
| Current-account balance (BoP) (`BN.CAB.XOKA.CD`) | 2025 | -3.94 | USD bn | 21 |
| FDI net inflows (BoP) (`BX.KLT.DINV.CD.WD`) | 2025 | 1.87 | USD bn | 56 |
| Personal remittances received (`BX.TRF.PWKR.CD.DT`) | 2025 | 3.32 | USD bn | 21 |
| Applied tariff, trade-weighted mean (`TM.TAX.MRCH.WM.AR.ZS`) | 2020 | 8.40 | % | 9 |
| Applied tariff, simple mean (`TM.TAX.MRCH.SM.AR.ZS`) | 2020 | 11.57 | % | 9 |

[Measured WDI extract](../evidence/wdi-trade-external-tariffs-latest.csv). Merchandise trade, national-accounts goods/services and BoP current account have different definitions. FDI and remittances are flows; a tariff mean is not a line-level duty. The WDI source update timestamp is **2026-12-16**, but the latest observation year is shown in the table.

## Next national source checks

1. Find the customs/statistics office’s goods release. Record product classification, partner definition, monthly/annual period, valuation and whether a public bulk file or API works.
2. Find the central bank or statistics office’s BoP and IIP series. Check the latest reference period, BPM version, currency, sign convention and revisions.
3. Find the customs tariff schedule and legal changes by effective date; use [WITS/UNCTAD TRAINS](https://wits.worldbank.org/witsapiintro.aspx) and [WTO TTD](https://ttd.wto.org/en/api-docs/ttd-standard) as cross-country routes.

## Interpretation

For country/commodity exposure, obtain a **reporter–partner–HS6** matrix, then match the *importing* market’s dated tariff schedule. For external financing, keep BoP transactions, bilateral investment positions and maritime proxies in separate series. Verify commercial display rights before serving records in Investor.

[Overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Price ladder](../price-ladder.md) · [Country index](README.md).
