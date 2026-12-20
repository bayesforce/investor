# France — real economy and demographics

Reviewed 19 December 2026. Country/economy key: **FRA**; World Bank key: **FRA**; M49: **250**. This file combines measured international annual coverage with national-source research. Local and international routes are identified separately with their evidence status.

## 1. Scope and evidence

Collect output/income, production, consumer/producer prices, labour, consumption, investment/saving, household distribution, demographics and aggregate trade. Observed inflation belongs here; monetary targets and decisions belong in the companion file.

**Measured core:** 28/28 sampled annual WDI series returned non-null values. For broader coverage, see the full provider catalogues below. Local APIs listed below are documented routes unless explicitly described as tested. See [method and evidence](../coverage-and-method.md).

## 2. Free international time-series baseline

| Source / dataset | What to collect | Observation frequency / history | Access route and cost | Quota / payload / important limit | Evidence / remaining check |
| --- | --- | --- | --- | --- | --- |
| World Bank WDI | The country-specific annual series measured in section 3 | Annual; observed ranges below | ₹0; public v2 API and downloadable CSV/Excel | No stable universal requests/day ceiling verified; tested per_page=20,000 with pagination metadata | [API documentation](https://datahelpdesk.worldbank.org/knowledgebase/articles/889392) |
| IMF WEO / DataMapper | GDP/inflation/labour and other forecast-vintage series | Annual; WEO generally begins 1980, with country gaps and forecasts | ₹0; DataMapper subset API, full WEO download and new IMF SDMX APIs | Country/indicator coverage differs; WEO is not a monthly dataset | [WEO data and methods](https://data.imf.org/en/Datasets/WEO/Frequently-Asked-Questions) |
| UN DESA WPP | Population by age/sex, fertility, mortality, dependency and migration estimates/projections | Published release covers 1950–2100; confirm this geography | ₹0; official CSV/Excel bulk files or population API | Separate historical estimates from projection variants; not all national-account data | [WPP download entry](https://population.un.org/wpp/) |
| ILOSTAT / PIP / SDG custodian agencies | Labour breakdowns; survey poverty/Gini; education, health and living-condition indicators | Monthly/quarterly/annual/survey by source | ₹0 public thematic bulk files/APIs; filter provider country code | Survey gaps and modeled estimates remain explicit; country coverage verify | [ILOSTAT bulk](https://ilostat.ilo.org/data/bulk/) · [PIP](https://pip.worldbank.org/use-pip) |
| Eurostat | National accounts, prices, labour, demography | Monthly/quarterly/annual, dataset-dependent | Free Statistics/SDMX API or downloadable files | DSD/geography/unit filters; size-dependent async delivery | [API documentation](https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access/api-introduction); exact country/table history verify |
| UNECE statistical database | Economic, population and social tables | Dataset-specific | Public tables/downloads; API route where documented | Country and series coverage differ | [Database](https://w3.unece.org/PXWeb/en); evaluate actual table coverage |

## 3. Country-specific observed history

Annual WDI results for the `1900:2026` request window. Years are **non-null reference periods returned**, not release dates or a guarantee of consecutive annual coverage. A dash/zero means this query returned no non-null value, not that the concept or every other source is unavailable. First returned year is not the earliest national history that could exist.

| Indicator | Reproducible country query | First year | Last year | Non-null years | Status |
| --- | --- | --- | --- | --- | --- |
| GDP, current USD | [NY.GDP.MKTP.CD](https://api.worldbank.org/v2/country/FRA/indicator/NY.GDP.MKTP.CD?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2025 | 66 | Returned annual values; gaps possible |
| GDP, constant 2015 USD | [NY.GDP.MKTP.KD](https://api.worldbank.org/v2/country/FRA/indicator/NY.GDP.MKTP.KD?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2025 | 66 | Returned annual values; gaps possible |
| Real GDP growth, percent | [NY.GDP.MKTP.KD.ZG](https://api.worldbank.org/v2/country/FRA/indicator/NY.GDP.MKTP.KD.ZG?source=2&format=json&per_page=20000&date=1900:2026) | 1961 | 2025 | 65 | Returned annual values; gaps possible |
| GDP per capita, constant 2015 USD | [NY.GDP.PCAP.KD](https://api.worldbank.org/v2/country/FRA/indicator/NY.GDP.PCAP.KD?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2025 | 66 | Returned annual values; gaps possible |
| GDP, current international PPP dollars | [NY.GDP.MKTP.PP.CD](https://api.worldbank.org/v2/country/FRA/indicator/NY.GDP.MKTP.PP.CD?source=2&format=json&per_page=20000&date=1900:2026) | 1990 | 2025 | 36 | Returned annual values; gaps possible |
| GNI per capita, Atlas current USD | [NY.GNP.PCAP.CD](https://api.worldbank.org/v2/country/FRA/indicator/NY.GNP.PCAP.CD?source=2&format=json&per_page=20000&date=1900:2026) | 1962 | 2025 | 64 | Returned annual values; gaps possible |
| Population | [SP.POP.TOTL](https://api.worldbank.org/v2/country/FRA/indicator/SP.POP.TOTL?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2025 | 66 | Returned annual values; gaps possible |
| Population growth, percent | [SP.POP.GROW](https://api.worldbank.org/v2/country/FRA/indicator/SP.POP.GROW?source=2&format=json&per_page=20000&date=1900:2026) | 1961 | 2025 | 65 | Returned annual values; gaps possible |
| Urban population share | [SP.URB.TOTL.IN.ZS](https://api.worldbank.org/v2/country/FRA/indicator/SP.URB.TOTL.IN.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2025 | 66 | Returned annual values; gaps possible |
| Working-age population share | [SP.POP.1564.TO.ZS](https://api.worldbank.org/v2/country/FRA/indicator/SP.POP.1564.TO.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2025 | 66 | Returned annual values; gaps possible |
| Fertility rate | [SP.DYN.TFRT.IN](https://api.worldbank.org/v2/country/FRA/indicator/SP.DYN.TFRT.IN?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2024 | 65 | Returned annual values; gaps possible |
| Life expectancy | [SP.DYN.LE00.IN](https://api.worldbank.org/v2/country/FRA/indicator/SP.DYN.LE00.IN?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2024 | 65 | Returned annual values; gaps possible |
| Unemployment, modeled ILO estimate | [SL.UEM.TOTL.ZS](https://api.worldbank.org/v2/country/FRA/indicator/SL.UEM.TOTL.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1991 | 2025 | 35 | Returned annual values; gaps possible |
| Labor-force participation, modeled ILO estimate | [SL.TLF.CACT.ZS](https://api.worldbank.org/v2/country/FRA/indicator/SL.TLF.CACT.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1990 | 2025 | 36 | Returned annual values; gaps possible |
| Employment/population, modeled ILO estimate | [SL.EMP.TOTL.SP.ZS](https://api.worldbank.org/v2/country/FRA/indicator/SL.EMP.TOTL.SP.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1991 | 2025 | 35 | Returned annual values; gaps possible |
| Consumer-price inflation, annual percent | [FP.CPI.TOTL.ZG](https://api.worldbank.org/v2/country/FRA/indicator/FP.CPI.TOTL.ZG?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2025 | 66 | Returned annual values; gaps possible |
| Consumer-price index | [FP.CPI.TOTL](https://api.worldbank.org/v2/country/FRA/indicator/FP.CPI.TOTL?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2025 | 66 | Returned annual values; gaps possible |
| Gini index | [SI.POV.GINI](https://api.worldbank.org/v2/country/FRA/indicator/SI.POV.GINI?source=2&format=json&per_page=20000&date=1900:2026) | 1970 | 2023 | 33 | Returned annual values; gaps possible |
| International poverty headcount, current WB definition | [SI.POV.DDAY](https://api.worldbank.org/v2/country/FRA/indicator/SI.POV.DDAY?source=2&format=json&per_page=20000&date=1900:2026) | 1970 | 2023 | 33 | Returned annual values; gaps possible |
| Household consumption share of GDP | [NE.CON.PRVT.ZS](https://api.worldbank.org/v2/country/FRA/indicator/NE.CON.PRVT.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2025 | 66 | Returned annual values; gaps possible |
| Gross capital formation share of GDP | [NE.GDI.TOTL.ZS](https://api.worldbank.org/v2/country/FRA/indicator/NE.GDI.TOTL.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2025 | 66 | Returned annual values; gaps possible |
| Gross savings share of GDP | [NY.GNS.ICTR.ZS](https://api.worldbank.org/v2/country/FRA/indicator/NY.GNS.ICTR.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1975 | 2025 | 51 | Returned annual values; gaps possible |
| Exports of goods and services, current USD | [NE.EXP.GNFS.CD](https://api.worldbank.org/v2/country/FRA/indicator/NE.EXP.GNFS.CD?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2025 | 66 | Returned annual values; gaps possible |
| Imports of goods and services, current USD | [NE.IMP.GNFS.CD](https://api.worldbank.org/v2/country/FRA/indicator/NE.IMP.GNFS.CD?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2025 | 66 | Returned annual values; gaps possible |
| Manufacturing value-added share | [NV.IND.MANF.ZS](https://api.worldbank.org/v2/country/FRA/indicator/NV.IND.MANF.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2025 | 66 | Returned annual values; gaps possible |
| Agriculture value-added share | [NV.AGR.TOTL.ZS](https://api.worldbank.org/v2/country/FRA/indicator/NV.AGR.TOTL.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2025 | 66 | Returned annual values; gaps possible |
| Industry value-added share | [NV.IND.TOTL.ZS](https://api.worldbank.org/v2/country/FRA/indicator/NV.IND.TOTL.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2025 | 66 | Returned annual values; gaps possible |
| Services value-added share | [NV.SRV.TOTL.ZS](https://api.worldbank.org/v2/country/FRA/indicator/NV.SRV.TOTL.ZS?source=2&format=json&per_page=20000&date=1900:2026) | 1960 | 2025 | 66 | Returned annual values; gaps possible |

Evidence was collected using all-country queries and then grouped by country; the links above reproduce country-filtered slices. International revisions can change a later request. Full details: [coverage CSV](../evidence/world-bank-series-coverage.csv), [request log](../evidence/world-bank-request-log.csv).

### World Bank Global Economic Monitor bulk history

The downloaded archive contained **25 annual, 22 monthly, 17 quarterly workbook series** for this country in this folder. The following table shows selected monthly and quarterly responses. Release frequency and vintage are specific to the original source.

| Workbook series | Sheet | First numeric period | Last numeric period | Numeric observations |
| --- | --- | --- | --- | --- |
| CPI Price, nominal, not seas. adj | monthly | 1996M11 | 2026M09 | 359 |
| Core CPI, not seas. adj | monthly | 1996M11 | 2026M08 | 358 |
| Exports Merchandise, Customs, current US$, millions, not seas. adj | monthly | 1996M11 | 2026M07 | 357 |
| GDP at market prices, constant 2010 LCU, millions, seas. adj | quarterly | 1996Q4 | 2026Q2 | 119 |
| Imports Merchandise, Customs, current US$, millions, not seas. adj | monthly | 1996M11 | 2026M07 | 357 |
| Industrial Production, constant 2010 US$, not seas. adj | monthly | 1996M11 | 2026M07 | 357 |
| Retail Sales Volume Index, seas. adj | monthly | 1999M01 | 2026M07 | 331 |
| Unemployment Rate, seas. adj | monthly | 1996M11 | 2026M03 | 353 |

[Full bulk coverage by workbook and frequency](../evidence/world-bank-gem-coverage.csv) · [World Bank catalogue and archive](https://datacatalog.worldbank.org/search/dataset/0037798/global-economic-monitor).

### ILOSTAT labour inventory

The ILOSTAT country catalogue reported the following datasets. The span is the earliest and latest year listed across each whole frequency file. Rows include breakdowns and can include estimates or projections. Check individual indicator, source, sex, age and classification before assigning an observed history window.

| Country file ID | Frequency | Catalogue span | Records | Indicator count | Source |
| --- | --- | --- | --- | --- | --- |
| `FRA_A` | Annual | 1955–2030 | 2,755,048 | 1011 | [ILOSTAT country inventory](https://rplumber.ilo.org/metadata/toc/ref_area?format=.csv&lang=en) |
| `FRA_Q` | Quarterly | 1955–2026 | 3,075,499 | 327 | [ILOSTAT country inventory](https://rplumber.ilo.org/metadata/toc/ref_area?format=.csv&lang=en) |
| `FRA_M` | Monthly | 1955–2026 | 32,998 | 7 | [ILOSTAT country inventory](https://rplumber.ilo.org/metadata/toc/ref_area?format=.csv&lang=en) |

See the [country inventory](../evidence/ilostat-country-inventory.csv) and [indicator inventory](../evidence/ilostat-indicator-inventory.csv) for the downloaded metadata.

## 4. National sources and deeper acquisition routes

The generic authority rows are **dataset targets to check**, not confirmation that every named product exists. Specific product rows provide documented access details. HTTP status records homepage/portal reachability only. No API key was registered or paid account tested.

| Publisher / product | Data available or targeted | Frequency | How to acquire | Quota / payload | History / evidence status |
| --- | --- | --- | --- | --- | --- |
| [Institut National de la Statistique et des Études Économiques (INSEE)](http://www.insee.fr) | National accounts, prices, labour, demographics and household surveys; confirm each product | Dataset-specific; higher-frequency scope not inferred | Free public files/tables; API only where documented | Exact date span, request and row caps unresolved | HTTP 200 page; dataset payload not validated; [Directory evidence](https://iaos-isi.org/national-statistical-offices/) |
| [IMF-registered National Summary Data Page](https://www.insee.fr/en/statistiques/2136564) | Links to national accounts, prices and employment releases | Category-specific; release dates are listed by publisher | Open category → current data/table/file; use SDMX if explicitly offered | A portal is a directory; its presence does not guarantee an API or complete history | HTTP 200 page; dataset payload not validated; [IMF registry](https://dsbb.imf.org/api/country/getAllNSDPCountries) |
| [INSEE BDM / Melodi](https://www.insee.fr/fr/information/2862759) | Economic time series plus harmonised statistical datasets | Monthly/quarterly/annual by product | BDM SDMX 2.1 and idbank; Melodi API and downloads | BDM simplified route 1–400 series; Melodi official FAQ says 30/minute; other catalogue limits conflict | Series-specific earliest date; not measured in this pass; documented route, authenticated access not tested |
| [INSEE API catalogue migration](https://www.insee.fr/fr/information/8184146) | Melodi replaces former local-data API | Interface metadata | Use Melodi or BDM according to dataset | Former local-data API closed 1 December 2026; do not build against it | Series-specific earliest date; not measured in this pass; documented route, authenticated access not tested |

Additional links found on the national authority page during this pass; dataset content and download limits remain unverified:

- [Le catalogue des API de l'Insee](https://www.insee.fr/fr/information/8184146)
- [Retrieve indices and time series](https://www.insee.fr/en/information/2512785)
- [Contributing to the Index database of natural persons (BRPP)](https://www.insee.fr/en/information/2107743)
- [Statistiques et études](https://www.insee.fr/fr/statistiques)

## 5. Forecasts, expectations and paid extensions

The public IMF DataMapper GDP-growth response contained **52 values, 1980–2031, under `FRA`**. This range mixes history, estimates and forecasts. It does not identify each country's last actual year; retrieve that field from full WEO metadata. [GDP-growth query](https://www.imf.org/external/datamapper/api/v1/NGDP_RPCH/FRA).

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
2. Open the national source/NSDP links. Select the exact GDP/CPI/labour/household table, inspect definitions and release calendar, and export the longest offered CSV/Excel series. Follow the published API when documented.
3. Use the regional/thematic sources to expand coverage and reconcile country codes. For API data, retain all dimensions and complete pagination; for files, retain the original file and sheet/table identifiers.
4. Where only an HTML table or report exists, record the page/PDF URL, table title, release date and retrieval timestamp. Extract the published values and audit footnotes; keep estimates and revisions visible. See the [acquisition guide](../acquisition-guide.md).
5. Check the highest-frequency domestic releases, true earliest date, suppressed cells, revision/vintage access, latest actual/forecast boundary and product-use terms. National dataset payload tests, unconfirmed API caps and paid quotes remain open research items.

Companion: [France — monetary/fiscal/sovereign](../02-monetary-fiscal-and-sovereign/france.md). [Country index](README.md) · [Data planning index](../README.md).
