# Measured coverage, assumptions and unresolved checks

Snapshot: **19 December 2026**. All provider prices and access rules can change; the cited pages record this research snapshot. Public pages and a downloaded file prove only what was accessed here, not a commercial entitlement.

## 1. World Bank Pink Sheet payload test

Downloaded the [historical monthly XLSX](https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/related/CMO-Historical-Data-Monthly.xlsx): HTTP 200, **588,632 bytes**, Last-Modified **2 December 2026**. Parsed the `Monthly Prices` worksheet directly from the XLSX XML, resolving shared strings and excluding the workbook's `…` missing marker. The sheet has **803 months from 1960M01 through 2026M11**. Each of the six requested metals and four adjacent metals has 803 numeric observations in this snapshot. The [evidence CSV](evidence/world-bank-pink-sheet-metal-coverage.csv) records original series labels, worksheet column, printed unit and first/last month. It is a *monthly price* file; there are no intraday bars or exchange-contract quantities in this test.

The publisher's [December 2026 commodity page](https://www.worldbank.org/en/research/commodity-markets) says the next scheduled update is January 2027. Treat a monthly observation as published on the publisher's release date, not as known in real time throughout that month.

## 2. USGS MCS 2026 country-production payload test

Queried the [official ScienceBase data-release item](https://www.sciencebase.gov/catalog/item/696a75d5d4be0228872d3bf8), downloaded `MCS2026_Commodities_Data.csv` (**3,189,010 bytes**) and parsed its source encoding as Windows-1252. Filtered the **World** sections for **2024/2025** and the six chosen metals, excluding “World total” and “Other countries”. Retained only the comparable production stages: gold/silver/zinc mine production, copper mine and refinery production, aluminium smelter production, and iron-ore usable ore plus iron content. This yielded **234 rows** in [selected-production evidence](evidence/usgs-mcs2026-selected-production.csv). The evidence preserves source value text and notes; a suppressed `—` is not zero.

The [country pages](countries/README.md) use the same 199 geography roster as earlier folders and show only separately named USGS rows. The CSV does not name all 199 countries; lack of a row means **not separately reported in this selected source**, not absence of mining or consumption. USGS also publishes reserves, capacity and U.S. domestic detail, but those were not parsed into the compact evidence file. [BGS](https://www.bgs.ac.uk/mineralsuk/statistics/world-mineral-statistics/world-mineral-statistics-data-download/) and national sources can fill historical and country gaps.

## 3. Access that was inventoried but not authenticated

| Source class | What was checked | Remaining test |
| --- | --- | --- |
| CME/LME/MCX/SHFE/SGX/JPX/B3/SGE | Official published report and market-data pages, listed delays, prices and licensing statements | Sample a contract/date payload; document pagination, corrections, available history, commercial display and machine access. |
| MetalpriceAPI, MetalAPI, Metals-API, API Ninjas, MetalCharts, SiftingIO, GoldAPI.io, Twelve Data | Current public prices, tiers, quota and stated payload caps | Sign up, query all six metal symbols and dates, compare against issuer/venue benchmark and inspect commercial rights. No quota was actually consumed. |
| USGS/BGS/UN Comtrade/WGC | Direct USGS payload plus documentation for the other services | BGS commodity/country API sample, Comtrade HS-code request, WGC workbook schema and update lag. |
| LME/IBA/Platts and other benchmark owners | Official methodology, visible price/plan/announcement pages | Confirm any direct or downstream redistribution fee; a third-party API's price does not establish a benchmark licence. |

The [MetalAPI pricing page](https://metalapi.com/pricing) says 100 Free requests/month, while an [October 2026 blog post](https://metalapi.com/blog/free-gold-price-api) says 30. An authenticated account check must resolve the contradiction before planning around either number. The [MetalAPI historical-data guide](https://metalapi.com/guides/historical-data) says its metal daily history before October 2026 derives from front-month futures settlements. That makes a long “spot history” claim unsuitable without an explicit calculation label. The [LME December 2026 announcement](https://www.lme.com/news/press-releases/2026/lme-introduces-new-standardised-market-data-licensing-framework) describes a framework to take effect **1 July 2027**; no 2027 rule was treated as already active in this snapshot.
