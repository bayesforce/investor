# Coverage and evidence

Research snapshot **19 December 2026**. The [country indexes](README.md) distinguish downloaded observations and catalogue metadata from local access routes. Counts describe this research pass and can change with source revisions.

## 1. Geographic scope and identifiers

The roster has 199 entries. It uses the 193 UN member states and two observer states, plus Hong Kong SAR, Macao SAR, Kosovo and Taiwan for statistical coverage. Each has a real-economy file and a monetary/fiscal file. Keep the geography reported by the publisher with each series. Examples include World Bank `XKX` versus IMF DataMapper `UVK` for Kosovo, and World Bank `PSE` versus IMF `WBG` for the corresponding statistical series. WDI country mappings for the Holy See and Taiwan were absent in the source roster sampled here. National sources and other providers can use different geographic labels. [UN members](https://www.un.org/en/about-us/member-states) · [Observers](https://www.un.org/en/about-us/non-member-states) · [World Bank country catalogue](https://api.worldbank.org/v2/country?format=json&per_page=400) · [IMF economy list](https://www.imf.org/external/datamapper/api/v1/countries)

Calendar definitions are part of series identity. Preserve fiscal-year labels, territory changes and census revisions. Keep regional aggregates outside country counts. Currency union series belong to the relevant authority and jurisdiction.

## 2. What the research measured

| Evidence | Scope | What the count represents |
| --- | --- | --- |
| [World Bank source catalogue](evidence/world-bank-source-catalogue.csv) | 71 v2 catalogue entries | Source IDs, labels and access metadata returned by `/v2/source`. Availability varies by entry. |
| [WDI indicator catalogue](evidence/world-bank-wdi-indicator-catalogue.csv) | 1,498 indicator definitions | Source 2 code, label, definition and original source organization where provided. |
| [WDI annual coverage](evidence/world-bank-series-coverage.csv) | 41 series × 199 economies = 8,159 country–indicator checks | 7,278 checks returned a non-null value. The CSV records first/last non-null reference years, observation count and source update metadata. |
| [World Bank request log](evidence/world-bank-request-log.csv) | 41 all-country WDI responses | Query, row count, source update field, retrieval timestamp and SHA-256 of the saved research response record. |
| [GEM bulk coverage](evidence/world-bank-gem-coverage.csv) | 29 in-scope workbooks, 187 matched economies, 5,272 country/workbook/frequency rows | Numeric observations by workbook sheet. Includes 1,860 monthly and 1,235 quarterly coverage rows, plus annual sheets. |
| [ILOSTAT country inventory](evidence/ilostat-country-inventory.csv) | 741 country/area/aggregate and frequency entries, with 197 matches in the project roster | Publisher metadata for entire frequency files, including date spans, indicator counts and rows. Some observations are modeled or projected. |
| [ILOSTAT indicator inventory](evidence/ilostat-indicator-inventory.csv) | 1,971 dataset entries | Indicator/frequency, period span, update date, records and dimensions available in the publisher catalogue. |
| [BIS bulk series coverage](evidence/bis-series-coverage.csv) | 435 individual series, with 52 economy matches | Numeric-period coverage for policy rates, debt-service ratios and the selected credit measures. The file also retains BIS regional aggregates. |
| [IMF DataMapper indicator catalogue](evidence/imf-datamapper-indicator-catalogue.csv) | 132 returned definitions | Selected analytical series exposed by DataMapper. The IMF Data Portal has additional topical datasets. |
| [National source register](evidence/national-source-register.csv) | 537 country–publisher-role entries, including 155 matched IMF NSDP links | Offices and access points from official or professional directories, plus reachability tests. Shared authorities can appear in several countries. |

**WDI procedure.** Request source 2, `date=1900:2026`, for all countries and each of the 41 indicators. Each returned 17,556 dated records, including nulls and aggregates. Group numeric/non-null results by provider country key and exclude aggregates from the project coverage statistics. The returned `lastupdated` field was 16 December 2026 for all 41 requests. Use it as source-level metadata. Year counts may be lower than the inclusive span because some years lack values. [World Bank API parameters](https://datahelpdesk.worldbank.org/knowledgebase/articles/898581-api-basic-call-structures)

**GEM procedure.** Download the [official ZIP](https://datacatalogfiles.worldbank.org/ddh-published/0037798/DR0092042/GemDataEXTR.zip), read every in-scope annual/monthly/quarterly worksheet, map country headings and summarize numeric cells by series and country. Exclude six workbook files about exchange rates and stock indexes from the planning scope. Exclude regional and income-group aggregate headers from country counts. The downloaded 10,585,824-byte ZIP contained 35 workbooks and had SHA-256 `37f8789808531a51c6d21688fff0b47a7e51407fd0d6d6109d82c919451ed882`. The link may serve a different snapshot later. [GEM catalogue](https://datacatalog.worldbank.org/search/dataset/0037798/global-economic-monitor)

**BIS procedure.** Download flat CSV archives for policy rates, debt-service ratios and total credit. For credit, retain all lender sectors, percent of GDP, and series adjusted for breaks. Keep borrower sector and valuation in the series key. For policy rates, retain the publisher’s frequency and original instrument notes. The CSV has start/end and period counts. [Download log](evidence/bis-download-log.csv) · [BIS bulk catalogue](https://data.bis.org/bulkdownload)

**ILOSTAT procedure.** Download the official country and indicator tables of contents. Match the country key exactly and report the catalogue's spans and counts. ILOSTAT records include dimensions such as source, sex, age and labour classifications, so the row count can far exceed the number of periods. Separate observed, modeled and projected series using the source and status information. [Bulk download guide](https://ilostat.ilo.org/data/bulk/)

**Local route procedure.** Match national offices and monetary authorities from agency directories, IMF NSDPs and national sites. A public read probe was attempted for 520 unique directory URLs across two passes, using HTTPS where the source directory listed HTTP. 322 returned HTTP 200, including possible landing pages. The remaining 198 returned other status codes or request errors. HTTP 200 establishes limited page reachability. The register preserves the attempted and redirected URLs, title, timestamp and outcome. A source can remain useful through a manually downloadable publication or another official host. [UNSD office directory](https://unstats.un.org/home/nso_sites/) · [BIS members](https://www.bis.org/about/organisation/members) · [IMF NSDP directory](https://dsbb.imf.org/nsdp)

## 3. Public acquisition samples

| Route sampled | Observed payload | What to check next for bulk use |
| --- | --- | --- |
| [World Bank GDP, all countries](https://api.worldbank.org/v2/country/all/indicator/NY.GDP.MKTP.CD?source=2&format=json&date=1900:2026&per_page=20000) | One page with 17,556 observations/null slots, including aggregates | Per-source frequency, remaining pages, missing values and indicator metadata |
| [IMF DataMapper GDP growth](https://www.imf.org/external/datamapper/api/v1/NGDP_RPCH) | Public JSON, 229 geography keys including aggregates, country ranges in the files | Retrieve the latest actual period from full WEO metadata and save the issue date |
| [IMF SDMX 3.0 WEO](https://api.imf.org/external/sdmx/3.0/data/dataflow/IMF.RES/WEO/+/USA.NGDP_RPCH.A) | Public CSV with 52 U.S. annual GDP-growth observations from 1980 to 2031, spanning actuals and projections. The `startPeriod`/`endPeriod` trial returned the entire history. | For this annual flow, the [reporting-period filter](https://api.imf.org/external/sdmx/3.0/data/dataflow/IMF.RES/WEO/+/USA.NGDP_RPCH.A?c%5BTIME_PERIOD%5D=ge%3A2023-A1%2Ble%3A2025-A1) returned exactly 2023–2025. Check actual returned rows for each flow and version. |
| [ILOSTAT U.S. monthly unemployment slice](https://rplumber.ilo.org/data/indicator/?id=UNE_DEAP_SEX_AGE_RT_M&ref_area=USA&format=.csv) | 45,360 CSV rows, all under `USA`, across periods, sources and demographic dimensions | Filter source and subgroup when selecting the aggregate headline series |
| [FRED GDPC1 CSV](https://fred.stlouisfed.org/graph/fredgraph.csv?id=GDPC1) | 319 quarterly rows from 1947 Q1 to 2026 Q3 in a no-key chart CSV | Use the documented registered API for repeatable query/vintage controls and inspect original BEA release metadata |
| [ECB Financial Markets dataflow structure](https://data-api.ecb.europa.eu/service/dataflow/ECB/FM/latest) | XML structure response | Select exact series key and fetch observations before validating coverage |
| [CEPALSTAT thematic tree](https://api-cepalstat.cepal.org/cepalstat/api/v1/thematic-tree?lang=en&format=json) | Public JSON catalogue response | Resolve dynamics and country/time dimensions on a selected indicator |
| [ONS dataset discovery](https://api.beta.ons.gov.uk/v1/datasets?limit=1) and [OpenDOSM core CPI](https://api.data.gov.my/opendosm?id=cpi_core&limit=2) | ONS returned dataset metadata. OpenDOSM returned two CPI catalogue observations. | Select required dataset dimensions and verify release revisions, date and page behavior |
| [UN Comtrade public preview](https://comtradeapi.un.org/public/v1/preview/C/A/HS?reporterCode=36&period=2023&partnerCode=0&cmdCode=TOTAL&flowCode=X) | One unkeyed aggregate goods export record for Australia in 2023 | Retrieve detailed trade with reporter/period/product/partner filters and matching account entitlement |

The GEM direct series calls tested ran into request timeouts. The bulk ZIP provided coverage from a single downloaded archive. A SingStat discovery request returned HTTP 403 in this environment. Its documented API and official table download remain candidate acquisition routes. [SingStat developer guide](https://www.tablebuilder.singstat.gov.sg/view-api/for-developers)

## 4. How to interpret gaps

- **First and last returned periods** describe a specific request or workbook. Older national archives, different provider frequencies and alternate definitions can extend coverage.
- **A missing value** can reflect survey cadence, nonreporting, suppression, a short publisher window or a mapping gap. A source may also publish a newer provisional release before an international harmonized database updates.
- **Documented API or file route** identifies an acquisition option. Confirm exact first/last date, release lag, pagination and limits for the selected national table.
- **Directory lead** identifies a publisher or landing page. Its link may have moved or require a browser, and its dataset coverage is unresolved until inspected.
- **Paid coverage** depends on the quoted indicator, historical archive, delivery and use rights. No paid subscription or authenticated vendor entitlement was tested in this pass.

Depth varies across the country files. They give a measured baseline and concrete national routes where available. Detailed local payloads and full historical vintages remain dataset-level research, especially where public documentation is sparse. Extend each profile using the [acquisition guide](acquisition-guide.md) when selecting sources for implementation.
