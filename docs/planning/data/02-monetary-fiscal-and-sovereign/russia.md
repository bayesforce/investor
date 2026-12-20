# Russia — monetary, fiscal and sovereign statistics

Reviewed 19 December 2026. Country/economy key: **RUS**; World Bank key: **RUS**; M49: **643**. This file combines measured international annual coverage with national-source research. Local and international routes are identified separately with their evidence status.

## 1. Scope and evidence

Collect policy decisions/rates, monetary/credit aggregates, public revenue/spending/balances, debt and debt service, reserves/external accounts, banking/insurance conditions, and quantitative fiscal-policy parameters. Instrument-level bond/FX/derivatives price histories are outside this pass.

**Measured core:** 13/13 sampled annual WDI series returned non-null values. For broader coverage, see the full provider catalogues below. Local APIs listed below are documented routes unless explicitly described as tested. See [method and evidence](../coverage-and-method.md).

Current international reuse, publication coverage and national-table access should be checked by dataset. A reachable agency homepage does not establish that every historical series remains updated.

## 2. Free international time-series baseline

| Source / dataset | What to collect | Observation frequency / history | Access route and cost | Quota / payload / important limit | Evidence / remaining check |
| --- | --- | --- | --- | --- | --- |
| World Bank WDI | The country-specific annual series measured in section 3 | Annual; observed ranges below | ₹0; public v2 API and downloadable CSV/Excel | No stable universal requests/day ceiling verified; tested per_page=20,000 with pagination metadata | [API documentation](https://datahelpdesk.worldbank.org/knowledgebase/articles/889392) |
| IMF WEO / DataMapper | Fiscal balance/debt, current account and related forecast-vintage series | Annual; WEO generally begins 1980, with country gaps and forecasts | ₹0; DataMapper subset API, full WEO download and new IMF SDMX APIs | Country/indicator coverage differs; WEO is not a monthly dataset | [WEO data and methods](https://data.imf.org/en/Datasets/WEO/Frequently-Asked-Questions) |
| IMF statistical dataflows / Article IV annexes | Government finance, money, financial soundness, BOP/IIP/reserves and country fiscal tables | Monthly/quarterly/annual by dataset; Article IV release date | ₹0 official data portal/API/export; report PDF tables for gaps | Inspect actual DSD/code lists; report tables can include staff estimates/forecasts | [IMF APIs](https://data.imf.org/en/Resource-Pages/IMF-API) |
| World Bank IDS / QEDS / QPSD | External/public debt and servicing, where country reports | Annual IDS; quarterly QEDS/QPSD; history per country | ₹0 API/DataBank/downloads | Low/middle-income IDS and participating QEDS reporters differ; central-government debt is not general-government debt | [Debt database FAQ](https://www.worldbank.org/en/programs/debt-statistics/faq) |
| BIS / OECD financial statistics | Policy rates, credit, debt-service and banking/insurance statistics where covered | Daily/monthly/quarterly/annual by product | ₹0 public SDMX/files; check country/dataflow coverage | No all-country coverage assumed; OECD currently 60 data downloads/hour | [BIS export](https://data.bis.org/help/export) · [OECD limits](https://www.oecd.org/en/data/insights/data-explainers/2024/11/Api-best-practices-and-recommendations.html) |
| UNECE statistical database | Selected economic/financial statistical tables | Dataset-specific | Public tables/downloads; API route where documented | Country and series coverage differ | [Database](https://w3.unece.org/PXWeb/en); evaluate actual table coverage |

## 3. Country-specific observed history

Annual WDI results for the `1900:2026` request window. Years are **non-null reference periods returned**, not release dates or a guarantee of consecutive annual coverage. A dash/zero means this query returned no non-null value, not that the concept or every other source is unavailable. First returned year is not the earliest national history that could exist.

| Indicator | Reproducible country query | First year | Last year | Non-null years | Status |
| --- | --- | --- | --- | --- | --- |
| Current-account balance share of GDP | [BN.CAB.XOKA.GD.ZS](https://api.worldbank.org/v2/country/RUS/indicator/BN.CAB.XOKA.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1994 | 2025 | 32 | Returned annual values; gaps possible |
| Tax revenue share of GDP | [GC.TAX.TOTL.GD.ZS](https://api.worldbank.org/v2/country/RUS/indicator/GC.TAX.TOTL.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1999 | 2024 | 26 | Returned annual values; gaps possible |
| Expense share of GDP | [GC.XPN.TOTL.GD.ZS](https://api.worldbank.org/v2/country/RUS/indicator/GC.XPN.TOTL.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1994 | 2023 | 28 | Returned annual values; gaps possible |
| Net lending/borrowing share of GDP | [GC.NLD.TOTL.GD.ZS](https://api.worldbank.org/v2/country/RUS/indicator/GC.NLD.TOTL.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1994 | 2024 | 29 | Returned annual values; gaps possible |
| Central-government debt share of GDP | [GC.DOD.TOTL.GD.ZS](https://api.worldbank.org/v2/country/RUS/indicator/GC.DOD.TOTL.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1998 | 2024 | 25 | Returned annual values; gaps possible |
| Broad money share of GDP | [FM.LBL.BMNY.GD.ZS](https://api.worldbank.org/v2/country/RUS/indicator/FM.LBL.BMNY.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 2001 | 2020 | 20 | Returned annual values; gaps possible |
| Domestic private-sector credit share of GDP | [FS.AST.PRVT.GD.ZS](https://api.worldbank.org/v2/country/RUS/indicator/FS.AST.PRVT.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 2001 | 2021 | 21 | Returned annual values; gaps possible |
| Lending interest rate | [FR.INR.LEND](https://api.worldbank.org/v2/country/RUS/indicator/FR.INR.LEND?source=2&format=json&per_page=20000&date=1900:2026) | 1997 | 2024 | 28 | Returned annual values; gaps possible |
| Real interest rate | [FR.INR.RINR](https://api.worldbank.org/v2/country/RUS/indicator/FR.INR.RINR?source=2&format=json&per_page=20000&date=1900:2026) | 1997 | 2024 | 28 | Returned annual values; gaps possible |
| Bank nonperforming-loan ratio | [FB.AST.NPER.ZS](https://api.worldbank.org/v2/country/RUS/indicator/FB.AST.NPER.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 2008 | 2023 | 16 | Returned annual values; gaps possible |
| Total reserves including gold, current USD | [FI.RES.TOTL.CD](https://api.worldbank.org/v2/country/RUS/indicator/FI.RES.TOTL.CD?source=2&format=json&per_page=20000&date=1900:2026) | 1993 | 2024 | 32 | Returned annual values; gaps possible |
| Total external debt, current USD | [DT.DOD.DECT.CD](https://api.worldbank.org/v2/country/RUS/indicator/DT.DOD.DECT.CD?source=2&format=json&per_page=20000&date=1900:2026) | 1992 | 2022 | 31 | Returned annual values; gaps possible |
| External debt service relative to exports | [DT.TDS.DECT.EX.ZS](https://api.worldbank.org/v2/country/RUS/indicator/DT.TDS.DECT.EX.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1994 | 2024 | 31 | Returned annual values; gaps possible |

Evidence was collected using all-country queries and then grouped by country; the links above reproduce country-filtered slices. International revisions can change a later request. Full details: [coverage CSV](../evidence/world-bank-series-coverage.csv), [request log](../evidence/world-bank-request-log.csv).

### World Bank Global Economic Monitor bulk history

The downloaded archive contained **2 annual, 2 monthly workbook series** for this country in this folder. The following table shows selected monthly and quarterly responses. Release frequency and vintage are specific to the original source.

| Workbook series | Sheet | First numeric period | Last numeric period | Numeric observations |
| --- | --- | --- | --- | --- |
| Foreign Reserves, Months Import Cover, Goods | monthly | 1996M12 | 2026M07 | 356 |
| Total Reserves | monthly | 1996M12 | 2026M08 | 357 |

[Full bulk coverage by workbook and frequency](../evidence/world-bank-gem-coverage.csv) · [World Bank catalogue and archive](https://datacatalog.worldbank.org/search/dataset/0037798/global-economic-monitor).

### BIS monetary and credit bulk history

The following series were extracted from the BIS policy-rate, debt-service and credit archives. Review the original notes for instrument or methodology changes. The credit subset uses adjusted credit as a share of GDP from all lender sectors.

| Measure | Flow / dimensions | Frequency | First period | Last period | Numeric periods |
| --- | --- | --- | --- | --- | --- |
| Policy rate | [WS_CBPOL](https://data.bis.org/static/bulk/WS_CBPOL_csv_flat.zip) / `D.RU` | Daily | 1992-01-01 | 2026-12-15 | 12768 |
| Policy rate | [WS_CBPOL](https://data.bis.org/static/bulk/WS_CBPOL_csv_flat.zip) / `M.RU` | Monthly | 1992-01 | 2026-11 | 419 |
| Debt service ratio — Private non-financial sector | [WS_DSR](https://data.bis.org/static/bulk/WS_DSR_csv_flat.zip) / `Q.RU.P` | Quarterly | 1999-Q1 | 2026-Q2 | 110 |
| Credit (% GDP), all lenders, adjusted for breaks — General government, nominal value | [WS_TC](https://data.bis.org/static/bulk/WS_TC_csv_flat.zip) / `Q.RU.G.A.N.770.A` | Quarterly | 1997-Q4 | 2026-Q2 | 115 |
| Credit (% GDP), all lenders, adjusted for breaks — Households & NPISHs, market value | [WS_TC](https://data.bis.org/static/bulk/WS_TC_csv_flat.zip) / `Q.RU.H.A.M.770.A` | Quarterly | 1998-Q1 | 2026-Q2 | 114 |
| Credit (% GDP), all lenders, adjusted for breaks — Non financial sector, market value | [WS_TC](https://data.bis.org/static/bulk/WS_TC_csv_flat.zip) / `Q.RU.C.A.M.770.A` | Quarterly | 1997-Q4 | 2026-Q2 | 115 |
| Credit (% GDP), all lenders, adjusted for breaks — Non-financial corporations, market value | [WS_TC](https://data.bis.org/static/bulk/WS_TC_csv_flat.zip) / `Q.RU.N.A.M.770.A` | Quarterly | 1998-Q1 | 2026-Q2 | 114 |
| Credit (% GDP), all lenders, adjusted for breaks — Private non-financial sector, market value | [WS_TC](https://data.bis.org/static/bulk/WS_TC_csv_flat.zip) / `Q.RU.P.A.M.770.A` | Quarterly | 1995-Q2 | 2026-Q2 | 125 |

[Full BIS coverage](../evidence/bis-series-coverage.csv) · [Official bulk catalogue](https://data.bis.org/bulkdownload).

## 4. National sources and deeper acquisition routes

The generic authority rows are **dataset targets to check**, not confirmation that every named product exists. Specific product rows provide documented access details. HTTP status records homepage/portal reachability only. No API key was registered or paid account tested.

| Publisher / product | Data available or targeted | Frequency | How to acquire | Quota / payload | History / evidence status |
| --- | --- | --- | --- | --- | --- |
| [Federal State Statistics Service](https://eng.rosstat.gov.ru) | Government accounts and financial/social statistical tables where assigned to this agency | Dataset-specific; higher-frequency scope not inferred | Free public files/tables; API only where documented | Exact date span, request and row caps unresolved | HTTP ERROR; request failed; browser/file route unresolved; [Directory evidence](https://iaos-isi.org/national-statistical-offices/) |
| [IMF-registered National Summary Data Page](https://minfin.gov.ru/en/policy_issues/macroeconomics/national_summary/) | Links to central-bank, fiscal, external and financial statistical releases | Category-specific; release dates are listed by publisher | Open category → current data/table/file; use SDMX if explicitly offered | A portal is a directory; its presence does not guarantee an API or complete history | HTTP 200 page; dataset payload not validated; [IMF registry](https://dsbb.imf.org/api/country/getAllNSDPCountries) |
| [Central Bank of the Russian Federation](https://www.cbr.ru/eng/) | Policy settings, money/credit, bank statistics, external accounts; confirm product scope | Policy events; daily to annual depending on release | Public statistical tables/reports; API where documented | Exact dataset start dates, quotas and bulk caps unresolved | HTTP 200 page; dataset payload not validated; [Institution source](https://www.bis.org/about/organisation/members) |

Additional links found on the national authority page during this pass; dataset content and download limits remain unverified:

- [FISCAL SECTOR](https://minfin.gov.ru/en/policy_issues/macroeconomics/national_summary/#FISCALSECTOR)
- [Consolidated Budget](https://www.minfin.gov.ru/en/statistics/conbud/)
- [Budget Execution Reports](http://www.roskazna.ru/en/budget-execution/the-information-on-execution-of-budgets-of-budgetary-system-of-the-russian-federation/)
- [Statistics](https://www.cbr.ru/eng/statistics/)

## 5. Forecasts, expectations and paid extensions

The public IMF DataMapper GDP-growth response contained **39 values, 1993–2031, under `RUS`**. This range mixes history, estimates and forecasts. It does not identify each country's last actual year; retrieve that field from full WEO metadata. [GDP-growth query](https://www.imf.org/external/datamapper/api/v1/NGDP_RPCH/RUS).

Official forecasts from WEO, regional development banks, government budgets or central-bank reports are forecaster-specific projections. Survey consensus is a separate dataset. Request country/indicator/vintage coverage from Consensus Economics, FocusEconomics, Trading Economics or another licensed survey/calendar provider. Free current previews do not establish a full historical consensus archive.

| Price class | Candidate | Additional value | Acquisition / unresolved point |
| --- | --- | --- | --- |
| ₹0 | Official national/international sources above | Original statistics, thematic depth and selected official forecasts | API or official files; latest release timing and revision history vary |
| Published website subscriptions; API quote separate | Trading Economics | Normalized national history, release calendars, provider forecasts and licensed consensus where included | Basic website price does not establish API/bulk/redistribution entitlement |
| Quote required | CEIC / Haver / Macrobond / LSEG / Bloomberg | National-detail harmonization, metadata, historical revisions, delivery or licensed use | Country/series rights, API quota, export cap, retained storage and price not established |
| Quote required | Consensus Economics / FocusEconomics / Oxford Economics / EIU | Survey expectations or model forecasts by product | Historical vintages, contributor detail, horizon, delivery and country coverage must be quoted |

See [global source catalogue](../source-catalogue.md) for verified provider access details and price evidence. No invented country-specific subscription price is assigned.

## 6. Collection sequence and unresolved work

1. Retrieve the measured annual series and metadata, preserving source codes, units, reference period and observation-status flags. Enumerate the broader [WDI catalogue](../evidence/world-bank-wdi-indicator-catalogue.csv) rather than treating the sampled series as the maximum.
2. Open the national source/NSDP links. Select the exact policy-rate/money/credit/fiscal/debt table, inspect definitions and release calendar, and export the longest offered CSV/Excel series. Follow the published API when documented.
3. Use the regional/thematic sources to expand coverage and reconcile country codes. For API data, retain all dimensions and complete pagination; for files, retain the original file and sheet/table identifiers.
4. Where only an HTML table or report exists, record the page/PDF URL, table title, release date and retrieval timestamp. Extract the published values and audit footnotes; keep estimates and revisions visible. See the [acquisition guide](../acquisition-guide.md).
5. Check the highest-frequency domestic releases, true earliest date, suppressed cells, revision/vintage access, latest actual/forecast boundary and product-use terms. National dataset payload tests, unconfirmed API caps and paid quotes remain open research items.

Companion: [Russia — real economy/demographics](../01-real-economy-and-demographics/russia.md). [Country index](README.md) · [Data planning index](../README.md).
