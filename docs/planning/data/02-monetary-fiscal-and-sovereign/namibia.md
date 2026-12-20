# Namibia — monetary, fiscal and sovereign statistics

Reviewed 19 December 2026. Country/economy key: **NAM**; World Bank key: **NAM**; M49: **516**. This file combines measured international annual coverage with national-source research. Local and international routes are identified separately with their evidence status.

## 1. Scope and evidence

Collect policy decisions/rates, monetary/credit aggregates, public revenue/spending/balances, debt and debt service, reserves/external accounts, banking/insurance conditions, and quantitative fiscal-policy parameters. Instrument-level bond/FX/derivatives price histories are outside this pass.

**Measured core:** 11/13 sampled annual WDI series returned non-null values. For broader coverage, see the full provider catalogues below. Local APIs listed below are documented routes unless explicitly described as tested. See [method and evidence](../coverage-and-method.md).

## 2. Free international time-series baseline

| Source / dataset | What to collect | Observation frequency / history | Access route and cost | Quota / payload / important limit | Evidence / remaining check |
| --- | --- | --- | --- | --- | --- |
| World Bank WDI | The country-specific annual series measured in section 3 | Annual; observed ranges below | ₹0; public v2 API and downloadable CSV/Excel | No stable universal requests/day ceiling verified; tested per_page=20,000 with pagination metadata | [API documentation](https://datahelpdesk.worldbank.org/knowledgebase/articles/889392) |
| IMF WEO / DataMapper | Fiscal balance/debt, current account and related forecast-vintage series | Annual; WEO generally begins 1980, with country gaps and forecasts | ₹0; DataMapper subset API, full WEO download and new IMF SDMX APIs | Country/indicator coverage differs; WEO is not a monthly dataset | [WEO data and methods](https://data.imf.org/en/Datasets/WEO/Frequently-Asked-Questions) |
| IMF statistical dataflows / Article IV annexes | Government finance, money, financial soundness, BOP/IIP/reserves and country fiscal tables | Monthly/quarterly/annual by dataset; Article IV release date | ₹0 official data portal/API/export; report PDF tables for gaps | Inspect actual DSD/code lists; report tables can include staff estimates/forecasts | [IMF APIs](https://data.imf.org/en/Resource-Pages/IMF-API) |
| World Bank IDS / QEDS / QPSD | External/public debt and servicing, where country reports | Annual IDS; quarterly QEDS/QPSD; history per country | ₹0 API/DataBank/downloads | Low/middle-income IDS and participating QEDS reporters differ; central-government debt is not general-government debt | [Debt database FAQ](https://www.worldbank.org/en/programs/debt-statistics/faq) |
| BIS / OECD financial statistics | Policy rates, credit, debt-service and banking/insurance statistics where covered | Daily/monthly/quarterly/annual by product | ₹0 public SDMX/files; check country/dataflow coverage | No all-country coverage assumed; OECD currently 60 data downloads/hour | [BIS export](https://data.bis.org/help/export) · [OECD limits](https://www.oecd.org/en/data/insights/data-explainers/2024/11/Api-best-practices-and-recommendations.html) |
| AfDB / UNECA / national African data platforms | Public-finance/debt/financial regional statistics | Mostly annual; provider-specific | Statistical tables, publication files and selected country portals | Do not confuse project-financing datasets with national accounts | [AfDB statistics](https://www.afdb.org/en/knowledge/statistics); specific country/indicator confirm |

## 3. Country-specific observed history

Annual WDI results for the `1900:2026` request window. Years are **non-null reference periods returned**, not release dates or a guarantee of consecutive annual coverage. A dash/zero means this query returned no non-null value, not that the concept or every other source is unavailable. First returned year is not the earliest national history that could exist.

| Indicator | Reproducible country query | First year | Last year | Non-null years | Status |
| --- | --- | --- | --- | --- | --- |
| Current-account balance share of GDP | [BN.CAB.XOKA.GD.ZS](https://api.worldbank.org/v2/country/NAM/indicator/BN.CAB.XOKA.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1990 | 2025 | 36 | Returned annual values; gaps possible |
| Tax revenue share of GDP | [GC.TAX.TOTL.GD.ZS](https://api.worldbank.org/v2/country/NAM/indicator/GC.TAX.TOTL.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1990 | 2024 | 35 | Returned annual values; gaps possible |
| Expense share of GDP | [GC.XPN.TOTL.GD.ZS](https://api.worldbank.org/v2/country/NAM/indicator/GC.XPN.TOTL.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1991 | 2023 | 27 | Returned annual values; gaps possible |
| Net lending/borrowing share of GDP | [GC.NLD.TOTL.GD.ZS](https://api.worldbank.org/v2/country/NAM/indicator/GC.NLD.TOTL.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1991 | 2024 | 28 | Returned annual values; gaps possible |
| Central-government debt share of GDP | [GC.DOD.TOTL.GD.ZS](https://api.worldbank.org/v2/country/NAM/indicator/GC.DOD.TOTL.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 2007 | 2015 | 8 | Returned annual values; gaps possible |
| Broad money share of GDP | [FM.LBL.BMNY.GD.ZS](https://api.worldbank.org/v2/country/NAM/indicator/FM.LBL.BMNY.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1990 | 2021 | 32 | Returned annual values; gaps possible |
| Domestic private-sector credit share of GDP | [FS.AST.PRVT.GD.ZS](https://api.worldbank.org/v2/country/NAM/indicator/FS.AST.PRVT.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 2015 | 2024 | 10 | Returned annual values; gaps possible |
| Lending interest rate | [FR.INR.LEND](https://api.worldbank.org/v2/country/NAM/indicator/FR.INR.LEND?source=2&format=json&per_page=20000&date=1900:2026) | 1991 | 2024 | 34 | Returned annual values; gaps possible |
| Real interest rate | [FR.INR.RINR](https://api.worldbank.org/v2/country/NAM/indicator/FR.INR.RINR?source=2&format=json&per_page=20000&date=1900:2026) | 1991 | 2024 | 34 | Returned annual values; gaps possible |
| Bank nonperforming-loan ratio | [FB.AST.NPER.ZS](https://api.worldbank.org/v2/country/NAM/indicator/FB.AST.NPER.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 2010 | 2025 | 16 | Returned annual values; gaps possible |
| Total reserves including gold, current USD | [FI.RES.TOTL.CD](https://api.worldbank.org/v2/country/NAM/indicator/FI.RES.TOTL.CD?source=2&format=json&per_page=20000&date=1900:2026) | 1992 | 2025 | 34 | Returned annual values; gaps possible |
| Total external debt, current USD | [DT.DOD.DECT.CD](https://api.worldbank.org/v2/country/NAM/indicator/DT.DOD.DECT.CD?source=2&format=json&per_page=20000&date=1900:2026) | — | — | 0 | No non-null values in this query |
| External debt service relative to exports | [DT.TDS.DECT.EX.ZS](https://api.worldbank.org/v2/country/NAM/indicator/DT.TDS.DECT.EX.ZS?source=2&format=json&per_page=20000&date=1900:2026) | — | — | 0 | No non-null values in this query |

Evidence was collected using all-country queries and then grouped by country; the links above reproduce country-filtered slices. International revisions can change a later request. Full details: [coverage CSV](../evidence/world-bank-series-coverage.csv), [request log](../evidence/world-bank-request-log.csv).

### World Bank Global Economic Monitor bulk history

The downloaded archive contained **1 annual, 1 monthly workbook series** for this country in this folder. The following table shows selected monthly and quarterly responses. Release frequency and vintage are specific to the original source.

| Workbook series | Sheet | First numeric period | Last numeric period | Numeric observations |
| --- | --- | --- | --- | --- |
| Total Reserves | monthly | 2000M01 | 2018M12 | 228 |

[Full bulk coverage by workbook and frequency](../evidence/world-bank-gem-coverage.csv) · [World Bank catalogue and archive](https://datacatalog.worldbank.org/search/dataset/0037798/global-economic-monitor).

### BIS monetary and credit bulk history

No country-specific series matched in the three downloaded BIS products. For common monetary settings, check the relevant aggregate or central authority. Domestic releases and IMF products may have additional coverage.

[Full BIS coverage](../evidence/bis-series-coverage.csv) · [Official bulk catalogue](https://data.bis.org/bulkdownload).

## 4. National sources and deeper acquisition routes

The generic authority rows are **dataset targets to check**, not confirmation that every named product exists. Specific product rows provide documented access details. HTTP status records homepage/portal reachability only. No API key was registered or paid account tested.

| Publisher / product | Data available or targeted | Frequency | How to acquire | Quota / payload | History / evidence status |
| --- | --- | --- | --- | --- | --- |
| [Namibia Statistics Agency](https://nsa.org.na/) | Government accounts and financial/social statistical tables where assigned to this agency | Dataset-specific; higher-frequency scope not inferred | Free public files/tables; API only where documented | Exact date span, request and row caps unresolved | HTTP 200 page; dataset payload not validated; [Directory evidence](https://iaos-isi.org/national-statistical-offices/) |
| [IMF-registered National Summary Data Page](https://nso-namibia.opendataforafrica.org/hnnomvc/national-summary-data-page-nsdp) | Links to central-bank, fiscal, external and financial statistical releases | Category-specific; release dates are listed by publisher | Open category → current data/table/file; use SDMX if explicitly offered | A portal is a directory; its presence does not guarantee an API or complete history | HTTP 403; direct retrieval unavailable; browser/file route unresolved; [IMF registry](https://dsbb.imf.org/api/country/getAllNSDPCountries) |
| [Central bank / monetary authority](https://www.bon.com.na) | Policy settings, money/credit, bank statistics, external accounts; confirm product scope | Policy events; daily to annual depending on release | Public statistical tables/reports; API where documented | Exact dataset start dates, quotas and bulk caps unresolved | HTTP 200 page; dataset payload not validated; [Institution source](https://cbu.uz/en/other-resources/) |

Additional links found on the national authority page during this pass; dataset content and download limits remain unverified:

- [Statistical Tables: Historic Macroeconomic Information Download Options](https://www.bon.com.na/Economic-information/Statistical-tables-Historic-macroeconomic-informat.aspx)
- [Online download facility](https://www.bon.com.na/Economic-information/Statistical-tables-Historic-macroeconomic-informat/Online-download-facility.aspx)
- [Download information from zipped data files from latest Quarterly Bulletin](https://www.bon.com.na/Economic-information/Statistical-tables-Historic-macroeconomic-informat/Download-information-from-zipped-data-files-from-l.aspx)
- [Finance and Administration](https://www.bon.com.na/About-Us/Departments/Finance-and-Administration.aspx)

## 5. Forecasts, expectations and paid extensions

The public IMF DataMapper GDP-growth response contained **41 values, 1991–2031, under `NAM`**. This range mixes history, estimates and forecasts. It does not identify each country's last actual year; retrieve that field from full WEO metadata. [GDP-growth query](https://www.imf.org/external/datamapper/api/v1/NGDP_RPCH/NAM).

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

Companion: [Namibia — real economy/demographics](../01-real-economy-and-demographics/namibia.md). [Country index](README.md) · [Data planning index](../README.md).
