# United States — monetary, fiscal and sovereign statistics

Reviewed 19 December 2026. Country/economy key: **USA**; World Bank key: **USA**; M49: **840**. This file combines measured international annual coverage with national-source research. Local and international routes are identified separately with their evidence status.

## 1. Scope and evidence

Collect policy decisions/rates, monetary/credit aggregates, public revenue/spending/balances, debt and debt service, reserves/external accounts, banking/insurance conditions, and quantitative fiscal-policy parameters. Instrument-level bond/FX/derivatives price histories are outside this pass.

**Measured core:** 11/13 sampled annual WDI series returned non-null values. For broader coverage, see the full provider catalogues below. Local APIs listed below are documented routes unless explicitly described as tested. See [method and evidence](../coverage-and-method.md).

The statistical system is decentralized: BEA, BLS, Census, Federal Reserve and Treasury own different releases. FRED is a convenient redistributor; retain original publisher, release and vintage.

## 2. Free international time-series baseline

| Source / dataset | What to collect | Observation frequency / history | Access route and cost | Quota / payload / important limit | Evidence / remaining check |
| --- | --- | --- | --- | --- | --- |
| World Bank WDI | The country-specific annual series measured in section 3 | Annual; observed ranges below | ₹0; public v2 API and downloadable CSV/Excel | No stable universal requests/day ceiling verified; tested per_page=20,000 with pagination metadata | [API documentation](https://datahelpdesk.worldbank.org/knowledgebase/articles/889392) |
| IMF WEO / DataMapper | Fiscal balance/debt, current account and related forecast-vintage series | Annual; WEO generally begins 1980, with country gaps and forecasts | ₹0; DataMapper subset API, full WEO download and new IMF SDMX APIs | Country/indicator coverage differs; WEO is not a monthly dataset | [WEO data and methods](https://data.imf.org/en/Datasets/WEO/Frequently-Asked-Questions) |
| IMF statistical dataflows / Article IV annexes | Government finance, money, financial soundness, BOP/IIP/reserves and country fiscal tables | Monthly/quarterly/annual by dataset; Article IV release date | ₹0 official data portal/API/export; report PDF tables for gaps | Inspect actual DSD/code lists; report tables can include staff estimates/forecasts | [IMF APIs](https://data.imf.org/en/Resource-Pages/IMF-API) |
| World Bank IDS / QEDS / QPSD | External/public debt and servicing, where country reports | Annual IDS; quarterly QEDS/QPSD; history per country | ₹0 API/DataBank/downloads | Low/middle-income IDS and participating QEDS reporters differ; central-government debt is not general-government debt | [Debt database FAQ](https://www.worldbank.org/en/programs/debt-statistics/faq) |
| BIS / OECD financial statistics | Policy rates, credit, debt-service and banking/insurance statistics where covered | Daily/monthly/quarterly/annual by product | ₹0 public SDMX/files; check country/dataflow coverage | No all-country coverage assumed; OECD currently 60 data downloads/hour | [BIS export](https://data.bis.org/help/export) · [OECD limits](https://www.oecd.org/en/data/insights/data-explainers/2024/11/Api-best-practices-and-recommendations.html) |

## 3. Country-specific observed history

Annual WDI results for the `1900:2026` request window. Years are **non-null reference periods returned**, not release dates or a guarantee of consecutive annual coverage. A dash/zero means this query returned no non-null value, not that the concept or every other source is unavailable. First returned year is not the earliest national history that could exist.

| Indicator | Reproducible country query | First year | Last year | Non-null years | Status |
| --- | --- | --- | --- | --- | --- |
| Current-account balance share of GDP | [BN.CAB.XOKA.GD.ZS](https://api.worldbank.org/v2/country/USA/indicator/BN.CAB.XOKA.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1970 | 2025 | 56 | Returned annual values; gaps possible |
| Tax revenue share of GDP | [GC.TAX.TOTL.GD.ZS](https://api.worldbank.org/v2/country/USA/indicator/GC.TAX.TOTL.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1972 | 2025 | 54 | Returned annual values; gaps possible |
| Expense share of GDP | [GC.XPN.TOTL.GD.ZS](https://api.worldbank.org/v2/country/USA/indicator/GC.XPN.TOTL.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1972 | 2023 | 52 | Returned annual values; gaps possible |
| Net lending/borrowing share of GDP | [GC.NLD.TOTL.GD.ZS](https://api.worldbank.org/v2/country/USA/indicator/GC.NLD.TOTL.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1972 | 2025 | 54 | Returned annual values; gaps possible |
| Central-government debt share of GDP | [GC.DOD.TOTL.GD.ZS](https://api.worldbank.org/v2/country/USA/indicator/GC.DOD.TOTL.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1989 | 2025 | 37 | Returned annual values; gaps possible |
| Broad money share of GDP | [FM.LBL.BMNY.GD.ZS](https://api.worldbank.org/v2/country/USA/indicator/FM.LBL.BMNY.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2025 | 66 | Returned annual values; gaps possible |
| Domestic private-sector credit share of GDP | [FS.AST.PRVT.GD.ZS](https://api.worldbank.org/v2/country/USA/indicator/FS.AST.PRVT.GD.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2025 | 66 | Returned annual values; gaps possible |
| Lending interest rate | [FR.INR.LEND](https://api.worldbank.org/v2/country/USA/indicator/FR.INR.LEND?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2021 | 62 | Returned annual values; gaps possible |
| Real interest rate | [FR.INR.RINR](https://api.worldbank.org/v2/country/USA/indicator/FR.INR.RINR?source=2&format=json&per_page=20000&date=1900:2026) | 1961 | 2021 | 61 | Returned annual values; gaps possible |
| Bank nonperforming-loan ratio | [FB.AST.NPER.ZS](https://api.worldbank.org/v2/country/USA/indicator/FB.AST.NPER.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 2009 | 2025 | 17 | Returned annual values; gaps possible |
| Total reserves including gold, current USD | [FI.RES.TOTL.CD](https://api.worldbank.org/v2/country/USA/indicator/FI.RES.TOTL.CD?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2025 | 66 | Returned annual values; gaps possible |
| Total external debt, current USD | [DT.DOD.DECT.CD](https://api.worldbank.org/v2/country/USA/indicator/DT.DOD.DECT.CD?source=2&format=json&per_page=20000&date=1900:2026) | — | — | 0 | No non-null values in this query |
| External debt service relative to exports | [DT.TDS.DECT.EX.ZS](https://api.worldbank.org/v2/country/USA/indicator/DT.TDS.DECT.EX.ZS?source=2&format=json&per_page=20000&date=1900:2026) | — | — | 0 | No non-null values in this query |

Evidence was collected using all-country queries and then grouped by country; the links above reproduce country-filtered slices. International revisions can change a later request. Full details: [coverage CSV](../evidence/world-bank-series-coverage.csv), [request log](../evidence/world-bank-request-log.csv).

### World Bank Global Economic Monitor bulk history

The downloaded archive contained **2 annual, 2 monthly workbook series** for this country in this folder. The following table shows selected monthly and quarterly responses. Release frequency and vintage are specific to the original source.

| Workbook series | Sheet | First numeric period | Last numeric period | Numeric observations |
| --- | --- | --- | --- | --- |
| Foreign Reserves, Months Import Cover, Goods | monthly | 1996M11 | 2026M07 | 357 |
| Total Reserves | monthly | 1996M11 | 2026M08 | 358 |

[Full bulk coverage by workbook and frequency](../evidence/world-bank-gem-coverage.csv) · [World Bank catalogue and archive](https://datacatalog.worldbank.org/search/dataset/0037798/global-economic-monitor).

### BIS monetary and credit bulk history

The following series were extracted from the BIS policy-rate, debt-service and credit archives. Review the original notes for instrument or methodology changes. The credit subset uses adjusted credit as a share of GDP from all lender sectors.

| Measure | Flow / dimensions | Frequency | First period | Last period | Numeric periods |
| --- | --- | --- | --- | --- | --- |
| Policy rate | [WS_CBPOL](https://data.bis.org/static/bulk/WS_CBPOL_csv_flat.zip) / `D.US` | Daily | 1954-07-01 | 2026-12-15 | 26466 |
| Policy rate | [WS_CBPOL](https://data.bis.org/static/bulk/WS_CBPOL_csv_flat.zip) / `M.US` | Monthly | 1954-07 | 2026-11 | 869 |
| Debt service ratio — Households & NPISHs | [WS_DSR](https://data.bis.org/static/bulk/WS_DSR_csv_flat.zip) / `Q.US.H` | Quarterly | 1999-Q1 | 2026-Q2 | 110 |
| Debt service ratio — Non-financial corporations | [WS_DSR](https://data.bis.org/static/bulk/WS_DSR_csv_flat.zip) / `Q.US.N` | Quarterly | 1999-Q1 | 2026-Q2 | 110 |
| Debt service ratio — Private non-financial sector | [WS_DSR](https://data.bis.org/static/bulk/WS_DSR_csv_flat.zip) / `Q.US.P` | Quarterly | 1999-Q1 | 2026-Q2 | 110 |
| Credit (% GDP), all lenders, adjusted for breaks — General government, market value | [WS_TC](https://data.bis.org/static/bulk/WS_TC_csv_flat.zip) / `Q.US.G.A.M.770.A` | Quarterly | 1947-Q4 | 2026-Q2 | 315 |
| Credit (% GDP), all lenders, adjusted for breaks — General government, nominal value | [WS_TC](https://data.bis.org/static/bulk/WS_TC_csv_flat.zip) / `Q.US.G.A.N.770.A` | Quarterly | 1947-Q4 | 2026-Q2 | 315 |
| Credit (% GDP), all lenders, adjusted for breaks — Households & NPISHs, market value | [WS_TC](https://data.bis.org/static/bulk/WS_TC_csv_flat.zip) / `Q.US.H.A.M.770.A` | Quarterly | 1947-Q4 | 2026-Q2 | 315 |
| Credit (% GDP), all lenders, adjusted for breaks — Non financial sector, market value | [WS_TC](https://data.bis.org/static/bulk/WS_TC_csv_flat.zip) / `Q.US.C.A.M.770.A` | Quarterly | 1947-Q4 | 2026-Q2 | 315 |
| Credit (% GDP), all lenders, adjusted for breaks — Non-financial corporations, market value | [WS_TC](https://data.bis.org/static/bulk/WS_TC_csv_flat.zip) / `Q.US.N.A.M.770.A` | Quarterly | 1947-Q4 | 2026-Q2 | 315 |
| Credit (% GDP), all lenders, adjusted for breaks — Private non-financial sector, market value | [WS_TC](https://data.bis.org/static/bulk/WS_TC_csv_flat.zip) / `Q.US.P.A.M.770.A` | Quarterly | 1947-Q4 | 2026-Q2 | 315 |

[Full BIS coverage](../evidence/bis-series-coverage.csv) · [Official bulk catalogue](https://data.bis.org/bulkdownload).

## 4. National sources and deeper acquisition routes

The generic authority rows are **dataset targets to check**, not confirmation that every named product exists. Specific product rows provide documented access details. HTTP status records homepage/portal reachability only. No API key was registered or paid account tested.

| Publisher / product | Data available or targeted | Frequency | How to acquire | Quota / payload | History / evidence status |
| --- | --- | --- | --- | --- | --- |
| [BEA / BLS / Census (decentralized federal system)](https://www.bea.gov/) | Government accounts and financial/social statistical tables where assigned to this agency | Dataset-specific; higher-frequency scope not inferred | Free public files/tables; API only where documented | Exact date span, request and row caps unresolved | HTTP 200 page; dataset payload not validated; [Directory evidence](https://www.bea.gov/resources/for-developers) |
| [IMF-registered National Summary Data Page](https://home.treasury.gov/sdds-plus) | Links to central-bank, fiscal, external and financial statistical releases | Category-specific; release dates are listed by publisher | Open category → current data/table/file; use SDMX if explicitly offered | A portal is a directory; its presence does not guarantee an API or complete history | HTTP 200 page; dataset payload not validated; [IMF registry](https://dsbb.imf.org/api/country/getAllNSDPCountries) |
| [Board of Governors of the Federal Reserve System](https://www.federalreserve.gov/) | Policy settings, money/credit, bank statistics, external accounts; confirm product scope | Policy events; daily to annual depending on release | Public statistical tables/reports; API where documented | Exact dataset start dates, quotas and bulk caps unresolved | HTTP 200 page; dataset payload not validated; [Institution source](https://www.bis.org/about/organisation/members) |
| [Treasury Fiscal Data](https://fiscaldata.treasury.gov/api-documentation/) | Debt stock, receipts/outlays, fiscal execution and federal cash statistics | Daily/monthly/annual, table-specific | Free JSON/CSV/XML API with filters and page[number]/page[size] | Paginate using response links; exact page hard cap not established here | Series-specific earliest date; not measured in this pass; documented route, authenticated access not tested |
| [Federal Reserve Board Data Download Program](https://www.federalreserve.gov/data.htm) | Policy settings, monetary aggregates, bank credit and balance sheets, financial accounts | Release-specific: daily/weekly/monthly/quarterly | Download release CSV/XML or documented data packages | Each release has its own history, calendar and revision policy | Series-specific earliest date; not measured in this pass; documented route, authenticated access not tested |

Additional links found on the national authority page during this pass; dataset content and download limits remain unverified:

- [Fiscal Agency Services](https://www.federalreserve.gov/paymentsystems/fisagy_about.htm)
- [Master Account and Services Database](https://www.federalreserve.gov/paymentsystems/master-account-and-services-database-about.htm)
- [Data Download Program](https://www.federalreserve.gov/datadownload)
- [Bureau of the Fiscal Service (BFS)](https://www.fiscal.treasury.gov/)

## 5. Forecasts, expectations and paid extensions

The public IMF DataMapper GDP-growth response contained **52 values, 1980–2031, under `USA`**. This range mixes history, estimates and forecasts. It does not identify each country's last actual year; retrieve that field from full WEO metadata. [GDP-growth query](https://www.imf.org/external/datamapper/api/v1/NGDP_RPCH/USA).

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

Companion: [United States — real economy/demographics](../01-real-economy-and-demographics/united-states.md). [Country index](README.md) · [Data planning index](../README.md).
