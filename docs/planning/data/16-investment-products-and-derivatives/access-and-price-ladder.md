# Access and price ladder: portfolios, benchmarks and derivatives

Research snapshot: **19 December 2026**. Prices below are advertised USD monthly **individual** rates unless noted. They are examples with published terms, not a cheapest-provider guarantee or permission for Investor to redistribute data. Exchange and enterprise rights can add fees. A free download, web display, API request and production data licence are separate entitlements. Check prices again before procurement.

## $0 recurring subscription: official public data

| Source | What is available and how fresh | Quota / payload known here | Production gap |
| --- | --- | --- | --- |
| [AMFI NAV](https://www.amfiindia.com/net-asset-value/nav-download) and [SEBI portfolio rule](https://www.sebi.gov.in/sebi_data/attachdocs/mar-2026/1774024028162.pdf) | Indian scheme NAV daily; month-end holdings with ISIN within 10 calendar days, debt scheme fortnightly within five. | Historical NAV download allows a maximum 90-day window per request; no supported high-volume API quota established. | Build scheme/ISIN history, manager crosswalk, archival capture and reuse-rights review. |
| [SEC N-PORT](https://www.sec.gov/data-research/sec-markets-data/form-n-port-data-sets), [N-MFP](https://www.sec.gov/data-research/sec-markets-data/dera-form-n-mfp-data-sets), [13F](https://www.sec.gov/data-research/sec-markets-data/form-13f-data-sets) | Public US fund holdings, monthly money-market reports and quarterly institutional manager positions respectively, with different publication lags. | Bulk datasets; [SEC fair-access limit](https://www.sec.gov/about/developer-resources) is 10 requests/second. Use bulk over per-filing requests. | Public N-PORT monthly expansion has [2027/2028 compliance dates](https://www.sec.gov/rules-regulations/2025/04/s7-26-22); 13F is partial manager exposure. |
| [CVM daily](https://dados.cvm.gov.br/dataset/fi-doc-inf_diario) and [CDA](https://dados.cvm.gov.br/dataset/fi-doc-cda) bulk files | Brazil fund valuation and monthly component holdings across multiple fund types. | Bulk archives, not a priced request-by-request API here; inspect each ZIP/table and confidentiality flag. | Match CNPJ/class, publication lag and historical schema changes. |
| [Korean public data portal ETF API](https://www.data.go.kr/data/15094806/openapi.do) | Daily ETF trading and NAV fields, with publication after source-data linkage. | Requires a portal key; quota, maximum page size and actual history need an authenticated trial. | [KRX's old API](https://openapi.krx.co.kr/) ends 29 January 2027; do not build a new connector around it. |
| [FMP Basic](https://financialmodelingprep.com/developer/docs/pricing) / [EODHD Sandbox](https://eodhd.com/pricing/) | Test access to selected market/reference endpoints; FMP advertises 250 calls/day, EODHD 20 call units/day. | Endpoint, symbol and history restrictions apply. ETF/fund **holdings are not established as free** by these plans. | Trial access is useful for interface testing, not proof of a global fund/derivatives universe or commercial rights. |
| Issuer ETF CSVs and factsheets | Often current NAV, portfolio, manager, fees and benchmark; freshness depends on issuer/product. | File/page-specific; no universal quota. | No universal full-fund API; verify historical archives, terms and basket-versus-holdings label. |
| Public index levels, factsheets and review notices | Selected methodology, current levels and change announcements. | Page/file-specific. | Full dated constituents, historical weights and commercial reuse commonly sold separately. |
| [CFTC COT](https://publicreporting.cftc.gov/stories/s/COT-Help/p2fg-u73y/), [CME volume/OI](https://www.cmegroup.com/market-data/volume-open-interest.html), [OCC](https://www.theocc.com/market-data/market-data-reports/volume-and-open-interest/daily-volume), [NSE derivatives reports](https://www.nseindia.com/all-reports-derivatives) | Public US category positions twice weekly since 16 Dec 2026; CME preliminary EOD VOI and official next-morning bulletin; market/contract reports on venue schedules. | CFTC searchable API/export; venue reports vary by file. No universal free full-chain/tick quota. | Positions are aggregated; public pages may prohibit automated extraction and redistribution. |

Zero recurring subscription does not mean zero engineering or licensing cost. Exchange reports can cover all contracts in a report or only product totals, while an option-chain page may show one underlying/expiry at a time. Verify granularity, completeness and ability to persist historical snapshots before designing ingestion.

## $19.99/month: personal EOD fund/ETF price history

| Vendor/product | Scope and frequency | Limit and missing pieces |
| --- | --- | --- |
| [EODHD Historical All-World](https://eodhd.com/pricing/) | Advertises daily ETF price histories in its global EOD universe. | 100,000 call units/day and 1,000 requests/min; one EOD symbol call costs one unit, bulk 100+. **Fund holdings are not included by this price-history entitlement.** Personal licence; confirm exact fund symbols and exchange sourcing. |

## $29.99/month: specialist US options or index-history add-ons

| Vendor/product | Scope and frequency | Limit and missing pieces |
| --- | --- | --- |
| [EODHD US Stock Options add-on](https://eodhd.com/pricing/) | Advertised daily-updated option contract prices, Greeks and IV for about 6,000 top-traded US stocks. | Marketplace add-on; whether it requires a base plan, request quotas, historic depth and per-request chain size need a trial. Promotional price can change. |
| [EODHD Indices Historical Constituents add-on](https://eodhd.com/pricing/) | Advertised US S&P index constituents/weights since 2022 and dated additions/removals. | Check exact index universe, point-in-time correctness, underlying index licence and commercial display rights. Promotional price can change. |

## $59.99/month: ETF and US fund fundamentals

| Vendor/product | Scope and frequency | Limit and missing pieces |
| --- | --- | --- |
| [EODHD Fundamentals Data Feed](https://eodhd.com/pricing/) | Advertises fundamentals for global ETFs and US funds, plus selected European index constituent data. | 100,000 call units/day, 1,000 requests/min; fundamentals calls cost 10 units. Confirm whether a requested **full holdings history** is present for each fund; the plan matrix alone does not establish that. Personal use. |

## $99/month: US option near-EOD file delivery

| Vendor/product | Scope and frequency | Limit and missing pieces |
| --- | --- | --- |
| [ORATS near-EOD recurring files](https://orats.com/pricing) | US equity-option snapshot delivered nightly, about 6,000 symbols per advertised coverage; snapshot is 14 minutes before close. | File product, not API and not full intraday history. Individual licence; commercial rights need quote. |

## $99.99/month: combined EODHD personal package

| Vendor/product | Scope and frequency | Limit and missing pieces |
| --- | --- | --- |
| [EODHD All-In-One](https://eodhd.com/pricing/) | Combines advertised global ETF EOD/intraday prices and ETF/US fund fundamentals. | 100,000 call units/day and 1,000 requests/min; marketplace add-ons are separately priced. Fund-holding depth and Investor's commercial rights require a sample and quote. |

## $149/month billed annually: FMP fund holdings

| Vendor/product | Scope and frequency | Limit and missing pieces |
| --- | --- | --- |
| [FMP Ultimate](https://financialmodelingprep.com/developer/docs/pricing) | Advertises global ETF/mutual-fund holdings, fund information, allocations and 13F positions, with bulk/batch delivery. | Listed $149/month **billed annually**, 3,000 calls/min and 150 GB trailing-30-day bandwidth on the individual plan. Holding coverage, back-history and update cadence need a sample; display/redistribution needs a separate licence. |

## $199/month: delayed options API or multi-venue market-data entry

| Vendor/product | Scope and frequency | Limit and missing pieces |
| --- | --- | --- |
| [ORATS delayed Data API](https://orats.com/pricing) | Delayed and historical EOD US stock/ETF/index options; advertised history to 2007. | 20,000 API requests/month; confirm per-endpoint rows, max date range, commercial rights and exact delay in trial. |
| [Databento Standard](https://databento.com/pricing) | Advertised live and selected historical futures/options/equity schemas; venue and depth entitlements vary. | $199/month base with stated included history by schema; additional history is metered. Coverage is not all global exchanges or all exchange rights. |

## $299/month: live US options API

| Vendor/product | Scope and frequency | Limit and missing pieces |
| --- | --- | --- |
| [ORATS Live Data API](https://orats.com/pricing) | Live option API plus delayed/EOD history. | 100,000 requests/month; signed live-data agreements required. No claim of unlimited calls or all OPRA data fields. |

## $599/month: minute-level US options API

| Vendor/product | Scope and frequency | Limit and missing pieces |
| --- | --- | --- |
| [ORATS Live Intraday API](https://orats.com/pricing) | Intraday option-chain history down to minute and live endpoints for advertised US universe. | 1,000,000 requests/month; confirm history range, payload/page size and business-use licence. |

## $899/month: broader ORATS API bundle

| Vendor/product | Scope and frequency | Limit and missing pieces |
| --- | --- | --- |
| [ORATS All-In API](https://orats.com/pricing) | Data API and its listed tools. | 1,000,000 requests/month; still a US options product, not global futures or fund holdings. |

## $1,750/month and $4,500/month: advertised institutional Databento plans

| Advertised base | Added scope | Qualification |
| --- | --- | --- |
| [Databento Plus, $1,750/month](https://databento.com/pricing) | Enhanced live and external-distribution path, longer included L1 history. | Annual contract; advertised licence fees do not establish total venue and usage cost for Investor. |
| [Databento Unlimited, $4,500/month](https://databento.com/pricing) | Longer included history across schemas. | Annual contract; “unlimited” is product/venue scoped and still governed by use rights. |

## Metered, one-time, or quoted: no honest fixed monthly bracket

| Route | How to price a real requirement |
| --- | --- |
| [Databento historical usage](https://databento.com/pricing) | Select actual venues, contract groups, schema/depth and date range; quote is usage based. The advertised signup credit is temporary, not an ongoing zero-cost tier. |
| [ORATS historical near-EOD file](https://orats.com/pricing) | Advertised $599 one-time for its historical file bundle; verify exact date span and snapshot definition. |
| [Cboe DataShop](https://datashop.cboe.com/options), [CME DataMine](https://www.cmegroup.com/datamine.html), [Eurex](https://sim-new.eurex.com/ex-en/data/historical-data), [ICE](https://www.ice.com/publicdocs/futures/ICE_Futures_Data_MFT_User_Guide.pdf), [JPX](https://www.jpx.co.jp/english/markets/paid-info-derivatives/historical/01.html), [B3](https://www.b3.com.br/en_us/market-data-and-indices/data-services/up2data/helpdesk/), NSE/BSE | Quote exact exchanges, instruments, history, depth, refresh rate, non-display processing and redistribution. A displayed list price for personal research is not Investor's commercial entitlement. |
| NSE Indices, S&P, MSCI, FTSE Russell and other index licensors | Quote dated constituent/weight history, corporate-action files, API/SFTP, redistribution and derived-data rights. |
| Morningstar, LSEG Lipper, FactSet, Bloomberg, EPFR and other fund providers | Quote fund universe, history, holding/manager/flow granularity, reporting lag and allowed downstream use. Check incremental value against official filings. |

Before selecting a tier, define one extraction trial: one US fund, one Indian scheme, one Brazilian CDA, one ETF with a daily issuer file, one index review and one equity-option chain/futures curve. Measure complete record count, oldest date, publication lag, correction behavior, effective per-1,000-instrument cost and commercial rights. The cheapest retail package may fail a global, persistent or customer-facing use case.
