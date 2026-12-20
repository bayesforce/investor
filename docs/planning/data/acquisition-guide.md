# Acquiring country time series

Reviewed 19 December 2026. Start with a reproducible API query or official download for one country, indicator and period. Confirm the response structure and coverage before scaling. The [global source catalogue](source-catalogue.md) has provider limits and links. The [research record](coverage-and-method.md) identifies actual test results.

## 1. Choose a route per dataset

| Route | When it fits | Acquisition steps | Preserve |
| --- | --- | --- | --- |
| Documented API | Repeated updates, discovery, filtered history | Fetch definition and codelists, request bounded date/area selections, paginate to completion and inspect status fields. Use provider-published rate and payload limits. | Exact query with credentials omitted, response format, request/response times, series IDs, metadata version and pagination counts |
| Published bulk file | Large backfill, snapshot releases, annual/census or archived issues | Download official ZIP/CSV/Excel/SDMX file. Check release date, manifest, record count and complete dimensions. Fetch by release or change notice. | Original file URL/name, revision, checksum, sheet/table and codebooks |
| Manual export | Portal requires interactive selections or offers saved queries instead of a documented API | Select country/measure/unit/frequency and all periods. Export CSV/XLSX and save query settings. Record a repeatable navigation path and latest release date. | Filter values, export date, source table ID and downloaded artifact |
| Published HTML table | Official data are presented as an HTML table and permitted extraction is available | Locate the stable release/table page. Read headers including merged rows, localized decimals, units and footnotes. Use small requests paced to publication. Store an original snapshot and compare to a manual reading. | Original HTML/URL, table name, parser assumptions, footnotes, release and retrieval time |
| PDF or scanned table | Archive, budget, policy decision, or official series appendix has no structured file | Use text/table extraction for native PDFs. Use OCR for scans and verify values and headers against the source. Store page/table references. | Original PDF hash, page/table, units, notes, extraction confidence and review status |

A webpage's internal network request is a discovery lead. Use the publisher's documented public interface where available. If an automated request returns a challenge, a sign-in page or an unavailable response, use the official file/manual route or record the gap. Respect the publisher's access terms and limits.

## 2. World Bank API and files

The no-key Indicators API has separate catalogue and observations routes. The first JSON object provides pagination. The second element contains records. These are actual source patterns used in the research. [World Bank API guide](https://datahelpdesk.worldbank.org/knowledgebase/articles/898581-api-basic-call-structures)

```text
GET https://api.worldbank.org/v2/source?format=json&per_page=400
GET https://api.worldbank.org/v2/indicator?source=2&format=json&per_page=20000
GET https://api.worldbank.org/v2/country/IND/indicator/NY.GDP.MKTP.CD?source=2&format=json&date=1960:2026&per_page=1000
GET https://api.worldbank.org/v2/country/all/indicator/NY.GDP.MKTP.CD?source=2&format=json&date=1900:2026&per_page=20000
```

Read `page`, `pages`, `per_page`, `total`, `sourceid` and `lastupdated`. Advance `page` through `pages`. `lastupdated` describes the source response and should not be interpreted as each value's release date. The all-country route includes regional and analytical aggregates. Filter geography using provider country metadata and the requested economy roster. For multiple indicators use semicolon-separated codes with the common source ID, subject to provider query constraints. For global backfill consider a source bulk file if available. Treat `per_page=20000` as an observed request setting and inspect actual returned page sizes.

Use source 15 for Global Economic Monitor, source 6 for International Debt Statistics and the current source catalogue for other products. Monthly labels such as `2026M01` and quarterly dates need the correct flow/frequency. Check the returned period strings. [Source list](evidence/world-bank-source-catalogue.csv) · [GEM catalogue](https://datacatalog.worldbank.org/search/dataset/0037798/global-economic-monitor)

## 3. SDMX and other statistical APIs

An SDMX query needs the exact dataflow and its Data Structure Definition. Dimension order, codes and filter syntax vary across providers and API versions. Start with a documented small selection, then expand within the advertised constraints.

| Source | Practical request sequence | Important constraint |
| --- | --- | --- |
| IMF | Use the current dataset page/API link. Retrieve structure and codelists, then select country, indicator, frequency and period. Use full WEO file/vintage metadata for the actual/estimate boundary. | The public WEO example below returned a complete series despite the `startPeriod`/`endPeriod` parameters. For WEO, the tested `c[TIME_PERIOD]` filter with reporting periods `2023-A1` and `2025-A1` returned three observations. Validate periods for each dataflow. |
| OECD | In Data Explorer select an indicator and restrictions, then use the Developer API link for data and structure. Read `availability` and request only changed periods where possible. | 60 data downloads/hour at review, including browser CSV; do not use the discontinued OECD.Stat URL. |
| Eurostat | Discover a dataset in the catalogue. Generate a Statistics or SDMX query with the intended `geo`, units, frequency and time. Use the asynchronous workflow or bulk files for larger slices. | The latest observation values can replace earlier ones. Save vintages at ingestion when needed. |
| ECB and BIS | Get the definition and codelists for the current flow. Filter area, instrument, sector and frequency. Use official bulk exports for entire BIS products. | Do not assume a policy-rate country series exists for each member of a monetary union. |
| ADB and regional services | Identify provider country codes and select the dataflow and dimensions using the provider catalogue or generated query. | ADB KIDB publishes 20 queries/minute. Pacific, CEPALSTAT and other quotas are provider-specific. |

[IMF API access](https://data.imf.org/en/Resource-Pages/IMF-API) · [OECD API guide](https://www.oecd.org/en/data/insights/data-explainers/2024/09/api.html) · [Eurostat SDMX 3.0](https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access/api-detailed-guidelines/sdmx3-0/data-query) · [ADB API](https://kidb.adb.org/api/)

```text
GET https://www.imf.org/external/datamapper/api/v1/NGDP_RPCH/IND
GET https://api.imf.org/external/sdmx/3.0/structure/dataflow/IMF.RES/WEO/+
GET https://api.imf.org/external/sdmx/3.0/data/dataflow/IMF.RES/WEO/+/USA.NGDP_RPCH.A
Accept: application/vnd.sdmx.data+csv;version=2.0.0
```

DataMapper is the easier route for a small selected annual IMF panel. Use the full IMF Data Portal for targeted monthly/quarterly topics and WEO metadata. The IMF API explorer may request a portal account. The public WEO sample above used no credentials. Legacy IFS examples require re-mapping to current CPI, PPI, production, accounts and other topical flows. [IMF topic mapping](https://data.imf.org/en/news/accessing%20international%20financial%20statistics)

For labour, start from an ILOSTAT country or indicator table of contents, then use the file/SDK route from the current bulk directory. The country contents list an aggregate span and record/indicator counts for a frequency. They do not specify that each indicator spans every listed year. [ILOSTAT bulk guide](https://ilostat.ilo.org/data/bulk/)

```text
GET https://rplumber.ilo.org/metadata/toc/ref_area?format=.csv&lang=en
GET https://rplumber.ilo.org/metadata/toc/indicator?format=.csv&lang=en
```

## 4. National files and higher-frequency data

1. Open the country's statistical office and IMF National Summary Data Page from the country file. Identify the actual compiler and distinguish original releases from republications.
2. For GDP, select the official quarterly accounts table and both nominal/volume definitions as needed. For prices, select monthly index levels and weights. For employment, identify survey frequency, household/establishment population and classification breaks. For public finance, use the finance ministry or Treasury's execution and debt tables alongside the monetary authority's banking publications.
3. Collect metadata, earliest/latest periods and unit/base-year changes from each selected table. If the publisher has a release archive, retain preliminary and revised files in separate vintages.
4. Confirm whether a time-series or table interface supports historical downloads in one payload, pagination or only custom exports. Use a small local trial to verify missing codes, units, frequency and totals. Treat metadata and filenames as evidence until the data payload is checked.

The current documentation differs across countries. For example, India's eSankhyiki offers CSV/Excel products, the UK ONS modern API uses dataset editions and versions, and Japan's e-Stat uses an `appId`, table ID and `NEXT_KEY`/`startPosition` pagination. The relevant country files contain access details. [India eSankhyiki](https://esankhyiki.mospi.gov.in/) · [ONS API observations](https://developer.ons.gov.uk/observations/) · [Japan e-Stat FAQ](https://www.e-stat.go.jp/api/api-dev/faq)

## 5. Normalize without losing what was known when

| Field group | What to record |
| --- | --- |
| Identity | Provider and original publisher, dataset/dataflow/table, series/dimensions, geography identifier and scope, source version |
| Value definition | Raw value and unit, multiplier, currency, scale, nominal/real/PPP convention, index base, adjustment, classification and accounting coverage |
| Time | Frequency, reference period and calendar/fiscal convention, release time with zone where known, retrieval time, effective date for policy |
| Status | Provisional, final, revised, estimated, forecast, suppression, missing reason, break and source footnotes |
| Forecast | Publication and issue date, target period, horizon, forecaster, survey panel or model, scenario and last actual period |
| Provenance | Query or file URL, checksum or response reference, dataset revision, licence/attribution and extraction method |

Backfill the longest valid history once, then refresh on the actual release schedule. A monthly series can be revised along with earlier periods. Fetch a recent revision window and compare, or use provider delta/`updatedAfter` features where supported. Use stable series identities across unchanged definitions, with explicit versioning for rebases, changes in coverage or methodology. Keep reconstructed or interpolated values in separately identified series.

For historical evaluation, choose the latest available vintage **as of the analysis date**, even if a newer revision has since been published. For consensus, compare a dated survey issue with the initial actual release for the same definition/target. Forecast snapshots need a different key from actual observations.

## 6. Decide what warrants a paid feed

Measure the cost of maintaining the official feeds and compare it to a quoted normalized service for the same series. Ask for a sample of the hardest countries and data families, earliest and latest dates, first-release history, revised vintages, archived consensus, source IDs, supported cadence, API/row/bulk limits and storage/display permissions. Public subscription pages and API contracts can have different entitlements. [Paid source comparison](source-catalogue.md#5-forecasts-consensus-aggregators-and-paid-services)
