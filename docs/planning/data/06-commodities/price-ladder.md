# Commodity data price ladder

Snapshot: **19 December 2026**. Prices are the publisher's displayed **nominal fees**, before taxes, brokerage/account costs, exchange entitlements, implementation and redistribution contracts. Approximate INR equivalents use the same 18 December 2026 planning snapshot as [the OHLCV files](../../ohlcv-data-sources.md): USD 1 ≈ ₹92.31 and GBP 1 ≈ ₹118.13. Annual subscriptions are divided by 12 **only to compare brackets**; they may need full annual payment. Sort order is by approximate monthly cost, and every bracket uses the same columns. A row is usable only for the stated product and rights.

## ₹0 / $0: public data, files and evaluation APIs

| Source | Product / universe | Resolution and freshness | Quota and maximum per retrieval | Rights and limit |
| --- | --- | --- | --- | --- |
| [World Bank Pink Sheet](https://www.worldbank.org/en/research/commodity-markets) | [61 observed nonmetal series](evidence/world-bank-pink-sheet-nonmetal-coverage.csv), 57 through Nov 2026 | **Monthly** reference price; release after month-end | Entire XLSX workbook, no published request quota | Benchmark history; underlying price-source rights must be checked for product display. No intraday/daily OHLCV. |
| [FAOSTAT QCL](https://www.fao.org/faostat/en/#data/QCL) | Country crops, fibre and livestock production; [15-product extract](evidence/faostat-qcl-latest-selected-production.csv) | **Annual**, most extracted rows 2024, selected 2023/2022 | Full bulk ZIP; public hard API quota not verified | CC BY 4.0 catalogue; preserve attribution, source flags and date. |
| [USDA PSD](https://apps.fas.usda.gov/opendataweb/home), [WASDE](https://www.usda.gov/oce/commodity/wasde) | Country/market-year balance sheets and forecasts | Periodic USDA releases, often monthly for major markets | API key or commodity files; public row cap not verified | Forecast vintage and source credit. No price candles. |
| [USDA Export Sales](https://apps.fas.usda.gov/opendatawebV2/) | US destination-level agricultural export commitments | **Weekly** data for designated crops/fibre | Free key; hard payload quota not verified | Commitments differ from customs shipments. |
| [FAO Food Price Index](https://www.fao.org/worldfoodsituation/foodpricesindex) | Composite food and group indices | **Monthly** CSV nominal since 1990; annual real/nominal history since 1961 | Whole downloadable file; no key | Index, not a per-tonne wheat/cotton price. |
| [USDA NASS Quick Stats](https://quickstats.nass.usda.gov/api) | US agricultural production/acreage/yield | Dataset-dependent | **50,000 rows/query**, free key; hard daily quota not verified | US physical statistics. |
| [USDA AMS My Market News](https://mymarketnews.ams.usda.gov/mymarketnews-api) | US local/terminal physical market reports | Daily/weekly by report | **5,000 rows/request anonymous; 100,000 with account** | Not exchange futures; assess report-specific rights. |
| [CFTC Commitments of Traders](https://www.cftc.gov/MarketReports/CommitmentsofTraders/index.htm) | US futures/options aggregate positions by market and trader class | Weekly current report, historical annual compressed files | Bulk ZIP and [public reporting API](https://publicreporting.cftc.gov/stories/s/COT-Help/p2fg-u73y/); API cap not verified | Positioning signal, not market price; watch reporting-frequency updates. |
| [India OGD / AGMARKNET](https://data.gov.in/catalog/current-daily-price-various-commodities-various-markets-mandi) | Daily mandi min/max/modal price by market, variety | **Daily** where reported | CSV/resource-specific; no universal API quota established | A listed [resource API is unavailable](https://data.gov.in/apis/9ef84268-d588-465a-a308-a864a43d0070); verify each download. |
| [CME public website](https://www.cmegroup.com/articles/2026/update-to-our-market-data-online-access-policy.hideRightRail.hideHeader.hideSubnav.hideFooter.hideAddThisExt.html) | Active futures including grain/livestock | Logged-out **hourly** snapshot; EOD OHLC/settlement/volume/OI next business day **7 a.m. CT**; free login changes display | Page/report access, no established bulk API quota | Website viewing; not automatic storage/redistribution permission. |
| [NCDEX bhavcopy](https://ncdex.com/index.php/markets/bhavcopy), [B3 hub](https://b3.com.br/en_us/data/public-data-hub/), [ICE reports](https://www.ice.com/agriculture) | Venue contract and settlement reports | Primarily EOD / venue-dependent | File/page dependent; bulk guarantee not established | Instrument specification and use rights need checking. |
| [IGC public GOI](https://igc.int/en/public-site/markets/marketinfo-goi.aspx), [ICO](https://ico.org/resources/public-market-information/), [ICCO](https://www.icco.org/faq/) | Grain/oilseed index; coffee/cocoa daily indicators | Daily publication | Public pages/files; bulk historical rights differ | Indicators are specific constructions, not all local spot prices. |
| [UN Comtrade](https://uncomtrade.org/docs/subscriptions/) | Bilateral product trade | Reporter-dependent monthly/annual | **500 calls/day, 1/s, 100,000 records/call** on free tier | Trade flow, not commodity price or output. |
| [EIA](https://www.eia.gov/opendata/documentation.php) / [FRED](https://fred.stlouisfed.org/docs/api/fred/series_observations.html) | Energy and selected public commodity macro series | Source-dependent | EIA JSON **5,000** rows/call; FRED **100,000** observations/call | Inherited data-source rights. |
| [Alpha Vantage](https://www.alphavantage.co/documentation/) | Wheat, corn, cotton, sugar, coffee macro price functions | **Monthly/quarterly/annual**; underlying IMF/FRED | Free [25 requests/day](https://www.alphavantage.co/premium/); one named commodity series per call | No daily wheat/cotton exchange candles from these functions. |
| [API Ninjas free](https://api-ninjas.com/api/commodityprice) | **Seven rotating eligible commodity names per week**; eligibility may exclude wheat/cotton that week | 15-minute delayed price for eligible names | [3,000 calls/month, 100/hour](https://api-ninjas.com/pricing); one name per price call; free snapshot behavior must be tested | Evaluation/demo only, **no commercial use or storage**; attribution required. |
| [SiftingIO free](https://sifting.io/pricing?market=commodities) | Public [wheat](https://sifting.io/symbols/commodities/WHEAT), [cotton](https://sifting.io/symbols/commodities/COTTON), corn and other spot-reference symbols | Vendor-advertised real-time price and historical OHLCV, with series-specific actual history to test | **10,000 REST calls/month, 60/min**, one WebSocket connection and five symbols; history pagination via cursor | Internal/noncommercial use; no customer display. [Catalogue](https://sifting.io/symbols/commodities) and individual pages disagree on some symbol suffixes, so confirm lookup and returned payload. |
| [FYERS API](https://support.fyers.in/portal/en/kb/articles/does-fyers-charge-any-subscription-fees-for-trading-api) / [Upstox API](https://upstox.com/developer/api-documentation/api-usage-policy/) | Account-linked Indian active instruments including broker-supported MCX contracts | Live quotes and historical bars under account | Upstox V3 one instrument/period, [one month for 1–15m bars](https://upstox.com/developer/api-documentation/v3/get-historical-candle-data/); broker rate caps apply | Trading-account/personal use; no Investor redistribution entitlement inferred. |

There is **no defensible claim** that the free baseline gives one-minute wheat, cotton or all other commodity bars for every country. Monthly source frequency cannot become daily merely because an API exposes a `daily` parameter.

## ₹500/month: Indian brokerage history

| Source | Product / universe | Resolution and freshness | Quota and maximum per retrieval | Rights and limit |
| --- | --- | --- | --- | --- |
| [Zerodha Kite Connect](https://support.zerodha.com/category/trading-and-markets/general-kite/kite-api/articles/what-are-the-charges-for-kite-apis) | Broker-supported Indian exchange futures, including eligible MCX contracts | Historical intervals down to minute; live market route subject to account/entitlement | [Historical API](https://kite.trade/docs/connect/v3/historical/) is instrument/date-range based; contract/interval limits must be checked per call | Paid broker API, **not a bulk redistribution licence**. |

## $29/month (≈₹2,677): Twelve Data Grow, **coverage unverified**

| Source | Product / universe | Resolution and freshness | Quota and maximum per retrieval | Rights and limit |
| --- | --- | --- | --- | --- |
| [Twelve Data Grow](https://twelvedata.com/pricing) | Generic commodity service; **wheat/cotton exact symbols not yet established** | Advertised market-data endpoints; instrument-specific interval needs testing | **55 credits/min** on monthly Grow; response range varies by endpoint | Personal/internal plan; do **not** buy for wheat/cotton until sample and rights confirmed. |

## $59/month (≈₹5,446): API Ninjas Developer

| Source | Product / universe | Resolution and freshness | Quota and maximum per retrieval | Rights and limit |
| --- | --- | --- | --- | --- |
| [API Ninjas Developer](https://api-ninjas.com/api/commodityprice) | Named futures including wheat, corn, soybeans, coffee, cocoa, cotton, sugar | Premium live price; OHLCV **1m, 5m, 15m, 30m, 1h, 4h, 1d** | [100,000 calls/month](https://api-ninjas.com/pricing); history **1,000 bars/call**; one name/call | Commercial use listed, **storage/caching forbidden**. Check exchange rights for intended display. |

## $79/month (≈₹7,293): SiftingIO Builder, billed annually

| Source | Product / universe | Resolution and freshness | Quota and maximum per retrieval | Rights and limit |
| --- | --- | --- | --- | --- |
| [SiftingIO Builder](https://sifting.io/pricing?market=commodities) | Public wheat/cotton spot-reference symbols; confirm active identifier | Claimed real-time/historical; actual history and basis to test | **250,000 REST calls/month, 100/s**, three WebSocket connections and 100 symbol subscriptions; history cursor-paginated | Internal-use tier; no public product display presumed. |

## £760/year (≈₹7,481/month equivalent): IGC World Grain Statistics

| Source | Product / universe | Resolution and freshness | Quota and maximum per retrieval | Rights and limit |
| --- | --- | --- | --- | --- |
| [IGC World Grain Statistics](https://www.igc.int/en/public-site/publications.aspx) | Grain, rice, oilseed historical statistics | Publication-specific, largely annual/market-year | Digital subscription; downloadable database scope needs contract check | Research data, not daily futures feed. |

## £830/year (≈₹8,170/month equivalent): IGC Grain Market Indicators

| Source | Product / universe | Resolution and freshness | Quota and maximum per retrieval | Rights and limit |
| --- | --- | --- | --- | --- |
| [IGC GMI](https://www.igc.int/en/public-site/publications.aspx) | FOB export quotes for wheat, maize, barley, rice, soybeans and related products | **Weekly**, Wednesdays | Web report; bulk API not stated | Physical export quotations; subscription/reuse terms require review. |

## £900/year (≈₹8,860/month equivalent): IGC Grain Market Report

| Source | Product / universe | Resolution and freshness | Quota and maximum per retrieval | Rights and limit |
| --- | --- | --- | --- | --- |
| [IGC GMR](https://www.igc.int/en/public-site/publications.aspx) | 12 grain/rice/oilseed/pulse groups; balances for **100+ countries** | **Monthly** report and downloadable supply/demand database | Annual subscription; API quota not published | Research/forecast depth, no live price feed. |

## $105/month (≈₹9,693): CME DataMine entry example, package-dependent

| Source | Product / universe | Resolution and freshness | Quota and maximum per retrieval | Rights and limit |
| --- | --- | --- | --- | --- |
| [CME DataMine End of Market Summary](https://www.cmegroup.com/articles/faqs/access-to-cme-group-settlement-data-faq.html) | One of the published basic EOD file packages; confirm agriculture `Stlags.txt` and chosen venue in quote | Daily file; FAQ says basic file available **midnight CT** | Flat files via API/S3/SFTP/browser, exact subscription package/volume to confirm | CME states examples **$105/month, $105/month per DCM, or $2,100/month** by dataset; this row is **not a guaranteed all-agriculture quote**. Internal versus redistribution licensing differs. |

## £1,000/year (≈₹9,844/month equivalent): ICO monthly coffee history

| Source | Product / universe | Resolution and freshness | Quota and maximum per retrieval | Rights and limit |
| --- | --- | --- | --- | --- |
| [ICO price data shop](https://shop.ico.org/?product_cat=price-data) | Coffee composite/group indicator history | **Monthly**, 15 years advertised | Download product; no API quota | Specialist history, not exchange ticks or physical individual lots. |

## £1,300/year (≈₹12,797/month equivalent): ICO daily coffee history

| Source | Product / universe | Resolution and freshness | Quota and maximum per retrieval | Rights and limit |
| --- | --- | --- | --- | --- |
| [ICO price data shop](https://shop.ico.org/?product_cat=price-data) | Coffee indicator history | **Daily**, last 10 years advertised | Download product; no API quota | Check reproduction and redistribution terms. |

## $149/month (≈₹13,754): API Ninjas Business

| Source | Product / universe | Resolution and freshness | Quota and maximum per retrieval | Rights and limit |
| --- | --- | --- | --- | --- |
| [API Ninjas Business](https://api-ninjas.com/pricing) | Named futures including wheat/cotton; [history endpoint](https://api-ninjas.com/api/commodityprice) | Live price, 1m–1d historical OHLCV | **1,000,000 calls/month**, 1,000 history bars/call; up to **30 names/call** for eligible multi-name price endpoint | Commercial use and storage allowed by plan; underlying exchange/redistribution rights still need written confirmation. |

## $239/month (≈₹22,063): SiftingIO Pro, billed annually

| Source | Product / universe | Resolution and freshness | Quota and maximum per retrieval | Rights and limit |
| --- | --- | --- | --- | --- |
| [SiftingIO Pro](https://sifting.io/pricing?market=commodities) | Public wheat/cotton and other commodity **spot-reference** symbols; sample exact series | Advertised historical/live; history varies by series | **5 million REST calls/month, 150/s**, ten WebSocket connections and 1,000 symbol subscriptions; per-page limit to test | Customer display stated by vendor subject to plan and source terms. |

## £2,500/year (≈₹24,610/month equivalent): complete ICO daily indicator archive

| Source | Product / universe | Resolution and freshness | Quota and maximum per retrieval | Rights and limit |
| --- | --- | --- | --- | --- |
| [ICO price data shop](https://shop.ico.org/?product_cat=price-data) | Daily coffee indicator history **since 1963** | Daily historical | Download product; no API quota | Historical coffee benchmark only; reuse agreement needed. |

## $639/month (≈₹58,988): SiftingIO Ultra, billed annually

| Source | Product / universe | Resolution and freshness | Quota and maximum per retrieval | Rights and limit |
| --- | --- | --- | --- | --- |
| [SiftingIO Ultra](https://sifting.io/pricing?market=commodities) | Commodity spot-reference symbols listed by vendor | Vendor-advertised live/history | **Unlimited monthly REST calls**, sustained **250/s**; 50 WebSocket connections and unlimited symbol subscriptions | Commercial/customer display subject to terms; not “unlimited” exchange-licensed contract data. |

## $2,100/month (≈₹193,859): CME DataMine upper EOD package example

| Source | Product / universe | Resolution and freshness | Quota and maximum per retrieval | Rights and limit |
| --- | --- | --- | --- | --- |
| [CME DataMine End of Market Summary](https://www.cmegroup.com/articles/faqs/access-to-cme-group-settlement-data-faq.html) | Higher CME EOD dataset in FAQ; exact venue/package to quote | Daily file; premium timing varies by package | Flat-file delivery; payload is package-defined | FAQ's **$2,100/month** example is an access fee, not an all-in live/display/redistribution licence. |

## Quote-led institutional data: price undisclosed

| Source | Product / universe | Resolution and freshness | Quota and maximum per retrieval | Rights and limit |
| --- | --- | --- | --- | --- |
| [CME MDP / licensed distributor](https://www.cmegroup.com/articles/faqs/access-to-cme-group-settlement-data-faq.html) | Official intraday and live futures/options by venue | Real-time or licensed delay | Connectivity and exchange fees are contract-specific | Separate live feed, application, user/display and redistribution rights; no single public all-in price. |
| [ICE data services](https://www.ice.com/market-data) / [B3 UP2DATA](https://www.b3.com.br/en_us/market-data-and-indices/data-services/market-data/distributors/faq/) | Soft commodities and Brazilian contracts | EOD to real-time, depending contract | Contractual feed and access quotas | User, display, non-display, history and redistribution charges are distinct. |
| [Barchart OnDemand](https://www.barchart.com/solutions/services/ondemand) | Futures, physical commodities, history and specifications | Delayed/EOD/live by contract | Limited free trial; ongoing price/quota quoted | Ask for exact contract coverage and storage/display rights. |
| [Platts](https://www.spglobal.com/commodityinsights/en), [Argus](https://www.argusmedia.com/en), [Fastmarkets](https://www.fastmarkets.com/) | Physical agriculture/energy/fertilizer assessments | Daily or more, by product | Contract-specific | Regional physical benchmarks; no reliable public all-in price. |

The next purchase decision should name a precise missing observation, such as “ICE Cotton No. 2 daily settlements for every contract since 2015, stored and shown to Investor users.” Ask vendors for instrument list, history start, publish delay, corrections, calls/rows, storage and display/redistribution terms. Paying for a generic “commodities API” without that inventory can leave the actual gap unresolved.
