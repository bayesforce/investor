# What was actually measured

Snapshot **19 December 2026**. This pass used public international bulk downloads and source documentation. A table of observed aggregates is not proof of national ISIN-level completeness. No paid licence, broker account or authenticated national market-data feed was used.

## 1. World Bank/IMF Quarterly Public Sector Debt

The [World Bank Indicators API](https://datahelpdesk.worldbank.org/knowledgebase/articles/889392), source `20`, returned **13,482 country-period records** for each of two selected debt-security indicators in one paginated response (`per_page=20000`; response metadata `lastupdated=2026-11-13`). This pass counted **non-null quarterly values** and matched country ISO-3 codes to the 199-country roster:

| Indicator | Meaning | Roster entries with a non-null value |
| --- | --- | ---: |
| [`DP.DOD.DLDS.CR.CG.CD`](https://api.worldbank.org/v2/country/all/indicator/DP.DOD.DLDS.CR.CG.CD?source=20&format=json&per_page=20000) | Gross central-government debt securities, all maturities, nominal value, USD | **96/199** |
| [`DP.DOD.DLDS.CR.GG.CD`](https://api.worldbank.org/v2/country/all/indicator/DP.DOD.DLDS.CR.GG.CD?source=20&format=json&per_page=20000) | Gross general-government debt securities, all maturities, nominal value, USD | **73/199** |

Per-country first/last non-null period and number of values are in [QPSD coverage CSV](evidence/world-bank-qpsd-country-coverage.csv). A zero count means the selected API series returned no value for that geography; it does not establish zero government debt, lack of a local bond market or absence of other QPSD indicators. QPSD participation is [voluntary](https://www.worldbank.org/en/programs/debt-statistics/qpsd-methodology). India, for example, had no returned value in these two sampled QPSD indicators despite extensive public RBI security auctions.

## 2. BIS Debt Securities Statistics

Downloaded [BIS DSS CSV-flat ZIP](https://data.bis.org/static/bulk/WS_NA_SEC_DSS_csv_flat.zip): HTTP 200, `Last-Modified: 18 Dec 2026`, **64,411,745 bytes** in this sample. The ZIP held a **3,568,442,712-byte** CSV. Streamed all **3,997,396 data rows**, selecting numeric observations with reporting sector `S1311` (central government excluding social security), liability `L`, closing position `LE`, instrument `F3` (debt securities), and frequency `Q` or `A`. The filter matched **160,727 rows across 57 BIS area codes**. After matching the 199 roster ISO-2 codes, **49 areas had at least one quarterly** value and **55 at least one annual** value. The [BIS country coverage CSV](evidence/bis-dss-country-coverage.csv) records first/last period, row count and number of distinct dimension combinations. The BIS dataset [methodology](https://data.bis.org/topics/DSS) states that reporting is from national sources and that valuation differs by country.

These BIS row totals include multiple currencies, valuations, maturities, counterpart sectors and other breakdowns for the same country. **They are not a count of distinct bonds or a single annual debt total.** The generated country pages use only existence and date-range evidence. The downloaded CSV-flat header contained unquoted commas in two dimension labels; the scan parsed by fixed column position after checking sample row widths. Retain original dimension codes and the bulk-file date for production ingestion.

The [BIS international securities topic](https://data.bis.org/topics/IDS) was inventoried separately. The public bulk ZIP's HEAD response advertised **147,889,020 bytes**; it was **not downloaded** in this pass. BIS publishes aggregates from security-level commercial inputs and does not release the source bond master through the public portal.

## 3. Direct route checks and limits

| Route | Observation |
| --- | --- |
| [U.S. FiscalData auction query](https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/accounting/od/auctions_query?page%5Bsize%5D=1) | Public request returned HTTP 200 JSON and one 1979 auction record with CUSIP, auction/issue/maturity dates and numerous terms. This proves the route, not full history completeness. |
| [RBI government-securities press releases](https://www.rbi.org.in/scripts/FS_PressRelease.aspx?fn=2757) | Official public index includes central stock, T-bill, state-security, switch and premature-redemption notices. Exact bulk/API limit not established. |
| [UK DMO data](https://www.dmo.gov.uk/data/) | Public report catalogue lists gilts in issue, auction results, issuance history, redemptions, prices/yields and XML exports. Individual payloads and licence not fully tested. |
| [MOF Japan auction history](https://www.mof.go.jp/english/policy/jgbs/auction/past_auction_results/) | Official page lists separate historical Excel files for JGBs, T-bills and liquidity-enhancement auctions. Data files not parsed in this pass. |
| [ChinaMoney bond detail](https://www.chinamoney.com.cn/english/bdInfoMessage/?bondDefinedCode=adcji60015) | Public example displays ISIN, national issuer, issue/reissue dates, amount, coupon and maturity. It is not a bulk coverage test. |
| [Brazil Tesouro Transparente](https://www.tesourotransparente.gov.br/temas/divida-publica-federal/estatisticas-e-relatorios-da-divida-publica-federal) | Public CKAN resource links and reports show issuance/redemption, foreign sovereign issues and stock; resource contents and automated quota not fully tested. |

## 4. Unresolved work for a production security master

1. Count **every active and matured ISIN** from each national debt office/depository and reconcile with official outstanding totals; many national sites provide reports or PDFs rather than open APIs.
2. Test auction announcement/result publication lag and revision behavior; the same ISIN can have multiple reopenings, buybacks and switches.
3. Test commercial use rights for official evaluated prices, CSD data, trading-venue data, index/yield-curve data and prospectus documents.
4. Map local issuer tiers and debt office responsibility, especially where a central bank auctions on behalf of a government. Record central-bank bills and guaranteed agencies separately.
5. For use of proceeds, collect the applicable law/framework and every dated allocation/outturn report. A general borrowing document cannot support a claim about one project.

See [the country index](countries/README.md) for each geography's measured status and national authority route.
