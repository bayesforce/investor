# India OHLCV price ladder

Reviewed 19 December 2026. Coverage includes NSE and BSE cash equities, with other security types identified separately.

## 1. Reading this comparison

Every price-point table uses the same eight columns. **Daily** means one bar for a trading session. **One-minute** means separate bars within that session. Publication after the close does not change a daily file into intraday history. “Not established” identifies a field this research has not verified.

Prices are sorted by approximate **INR monthly equivalent**, with the vendor's original currency and payment schedule shown. Annual subscriptions require the full annual payment. Tax, exchange fees, account costs and payment FX can increase the invoice. The comparison uses [ECB rates dated 18 December 2026](https://www.ecb.europa.eu/stats/shared/pdf/eurofxref.pdf), as recorded in the [index](../ohlcv-data-sources.md#price-conversion). Account-holder free APIs mean zero additional API subscription charge; check account eligibility and other costs. Public downloads, trials and community copies have their access conditions stated in the table.

Coverage is per venue/security/series. A full-market claim still requires checking delisted listings, suspended securities, security types and missing bars. Broker/individual prices do not establish external display or redistribution rights.

## 2. Zero data-subscription cost

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| NSE public CM bhavcopy | Market-wide cash-segment file for the day; filter equity types/series | Daily OHLCV only; historical day files | After close; older circular gives 17:30–18:00 IST; current final-file SLA unverified | No published download quota established | One date = whole daily file; sampled 3,732 security/series records | Public file, no broker/API key; product-use rights separate | [Reports](https://www.nseindia.com/all-reports) · [Sample CSV ZIP](https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261204_F_0000.csv.zip) |
| BSE public equity bhavcopy | Market-wide cash-segment file; filter equity types/series | Daily OHLCV only; historical day files | After close; exact guaranteed release time not established | No published download quota established | One date = whole file; sampled 5,025 security/series records | Public CSV, no broker/API key; distinct from paid Self Data Feed | [Bhavcopy](https://www.bseindia.com/markets/MarketInfo/BhavCopy.aspx) · [Sample CSV](https://www.bseindia.com/download/BhavCopy/Equity/BhavCopy_BSE_CM_0_0_0_20261204_F_0000.CSV) |
| FYERS Standard | Supported NSE/BSE instruments; no fixed stock-count ceiling for sequential history | Minute and daily OHLCV; rolling one-year intraday / five-year daily | Completed candles; current prices via separate feed | 5 requests/s; 50/min; 5,000/day; 100 streamed symbols | One symbol; minutes ≤100 days; daily/week/month ≤366 days | FYERS customer account | [Plans](https://fyers.in/products/api) · [History windows](https://support.fyers.in/portal/en/kb/articles/how-can-i-get-historical-data-for-a-symbol-over-a-specific-date-range-using-the-history-api) |
| Upstox Standard | Supported account instruments; 500 quote keys/call is not historical batch size | 1–300-minute, hourly, daily; minute/hour since Jan 2022, daily since Jan 2000 | Current day via intraday API; live feed available | 50/s; 500/min; 2,000/30 min; 2 feed connections; mode-specific key limits | One symbol; 1–15 min ≤1 month; larger minutes/hour ≤quarter; daily ≤decade | Account required; documented private-use storage permission | [Historical V3](https://upstox.com/developer/api-documentation/v3/get-historical-candle-data/) · [Limits](https://upstox.com/developer/api-documentation/rate-limiting/) |
| Angel One SmartAPI | Supported NSE/BSE and other segments; exact eligible universe not fixed | 1-minute and higher OHLCV; earliest history unverified | Historical and live streaming available; final-bar timing unverified | Current candle quota unresolved; older moderator post: 3/s, 500/min | Release note: one symbol, 1-minute ≤30 days and 8,000 records | Account required; current docs partly inaccessible | [Free-history release](https://smartapi.angelone.in/smartapi/forum/topic/4012/release-note-free-historical-data-access-for-indices-nse-nfo-bse-bfo-mcx-and-cds-with-smartapi) · [Rate post](https://smartapi.angelbroking.com/smartapi/forum/topic/4387/changes-in-api-rate-limit) |
| ICICI Direct Breeze | Supported NSE instruments/segments; verify BSE equity support | Historical candles including 1-second example; depth varies | Historical and live endpoints; exact publication lag unverified | 100 calls/min; 5,000/day | One instrument/contract and date range; hard row maximum unresolved | Broker account; API fee/eligibility reconfirm | [Reference](https://api.icicidirect.com/breezeapi/documents/index.html) · [1-second bars](https://www.icicidirect.com/faqs/fno/does-breeze-api-allows-fetching-of-1sec-data) |
| Shoonya / Finvasia | Supported exchange tokens | Intraday time-price series and daily series; depth unresolved | Live stream plus history; latest-completed-bar lag unverified | Current data quota and stream cap unresolved | One exchange/token, dates and interval; maximum unresolved | Free for eligible account holders | [Free API](https://shoonya.com/apis) · [SDK](https://github.com/Shoonya-Dev/ShoonyaApi-py) |
| Samco | Supported NSE/BSE and other account segments | Daily/intraday OHLCV; advertises 30-year adjusted equity history | Daily historical to-date defaults to yesterday; separate intraday/live | Historical rate table has 5/s and 20/s categories; applicable category unresolved | One symbol/date range; cap unresolved | Customer account; published zero API subscription | [Free access](https://www.samco.in/help-support/article/is-there-a-subscription-cost-for-accessing-the-samco-trade-api/) · [History](https://docs-tradeapi.samco.in/historical/historical-candle-data.html) |
| INDstocks / INDmoney | Supported exchange instruments | Historical OHLCV and streaming; earliest dates unresolved | Current/live route documented; finalization SLA unresolved | Data APIs: 5/s, 100,000/day | Historical per-call range/cap unresolved | Free access advertised; account required | [History](https://api-docs.indstocks.com/historicalData/) · [Quotas](https://api-docs.indstocks.com/conventions/) |
| Flattrade Pi | Supported customer instruments | Time-series history and streaming; depth unresolved | During-session streaming and historical retrieval | Data-specific quota/stream cap unresolved | Symbol/time-series request; cap unresolved | No standard API fee; eligibility and fair use apply | [Docs](https://pi.flattrade.in/docs) · [Terms](https://flattrade.in/algo-terms/) |
| Yahoo / yfinance | Available .NS / .BO listings; RELIANCE.NS sampled; total universe unverified | Daily history by explicit dates; recent 1/2/5/15/30/60/90-minute bars, instrument-dependent | During-session data; exact venue delay not established by sample | No published stable unofficial request quota | One ticker per underlying chart request; multi-ticker library calls fan out; see payload tests | No data API charge; source terms and personal-use context apply | [Source and behavior](https://github.com/ranaroussi/yfinance/blob/main/yfinance/scrapers/history.py) |
| Community dataset: nse-fno-1min-data | Maintainer states 214 NSE F&O-underlying stocks | 1-minute OHLCV; Apr 2024–Apr 2026 snapshot | Static historical copy; no current-day feed | GitHub hosting limits; no vendor SLA | Repository files; about 464 MB advertised | Coverage/provenance and data rights unverified independently | [Repository](https://github.com/voletiramu/nse-fno-1min-data) |
| Community dataset: nse1minR | Selected NSE stocks and indices | Minute data for 2013–2016, per repository | Static archive | GitHub hosting limits | R package/files; completeness unverified | Research copy; original source and licence must be checked | [Repository](https://github.com/ramamet/nse1minR) |

## 3. Paid price points, ascending

Only evidenced prices are assigned a bracket. Vendors with unresolved fees appear in section 4. Prices are compared within their stated entitlements; a larger plan can buy history or capacity without improving freshness.

### 3.1. Approximately ₹415.83/month — FYERS Prime, prepaid annual option

Published price **INR 4,990.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FYERS Prime | Supported account instruments; 5,000 stream symbols | Minute history 5+ years; daily 25+ years; seconds recent 30 trading days | Completed history; separate live feed | 10/s; 500/min; 500,000/day | One symbol; minute range ≤100 days; daily ≤366 days | Account; price excludes GST | [Plans](https://fyers.in/products/api) · [History windows](https://support.fyers.in/portal/en/kb/articles/how-can-i-get-historical-data-for-a-symbol-over-a-specific-date-range-using-the-history-api) · [Subscription](https://support.fyers.in/portal/en/kb/articles/does-fyers-charge-any-subscription-fees-for-trading-api) |

### 3.2. Approximately ₹499.00/month — FYERS Prime and Groww, Dhan Data APIs

Published price **INR 499.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FYERS Prime | Supported account instruments; 5,000 stream symbols | Minute history 5+ years; daily 25+ years; seconds recent 30 trading days | Completed history; separate live feed | 10/s; 500/min; 500,000/day | One symbol; minute range ≤100 days; daily ≤366 days | Account; price excludes GST | [Plans](https://fyers.in/products/api) · [History windows](https://support.fyers.in/portal/en/kb/articles/how-can-i-get-historical-data-for-a-symbol-over-a-specific-date-range-using-the-history-api) · [Subscription](https://support.fyers.in/portal/en/kb/articles/does-fyers-charge-any-subscription-fees-for-trading-api) |
| Groww / 915 | Supported account securities; confirm segment coverage | 1/2/3/5-minute and higher history | Live market-data access; exact bar lag unverified | Current history quota unresolved | 1–5 min ≤30 days; 10–30 min ≤90 days; hour+ ≤180 days | Free trial excludes history/market data | [Price](https://915.groww.in/pricing) · [Windows](https://groww.in/trade-api/docs/python-sdk/backtesting) |
| Dhan Data APIs | Account-supported NSE/BSE/MCX | Historical and live market data; history depth unresolved | Live feed plus REST | Marketing says OHLC 10/s; historical quota unresolved | History max payload not established | ₹499 + GST per month / 30 days; account ledger billing | [Pricing](https://dhanhq.co/trading-apis/) · [Monthly price confirmed](https://blog.dhan.co/support/platforms/dhanhq-api/what-are-the-available-api-subscription-plans-and-how-can-i-subscribe-to-them/) |

### 3.3. Approximately ₹500.00/month — Kite Connect

Published price **INR 500.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Zerodha Kite Connect | Supported account instruments | Minute/higher candles and daily; instrument-specific depth | Live WebSocket plus historical candles | History 3/s; quotes 1/s | One instrument/date range; interval-specific range cap needs verification | ₹500/app/month; account; brokerage credits may offset renewal | [Pricing](https://support.zerodha.com/category/trading-and-markets/general-kite/kite-api/articles/what-are-the-charges-for-kite-apis) · [Rates](https://www.kite.trade/docs/connect/v3/exceptions/) |

### 3.4. Approximately ₹1,915.52/month — FinancialData.net Standard annual

Published price **USD 249.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Standard | Bombay/BSE listed in catalogue; NSE coverage not established | 20+ years daily; 10+ years minute for eligible symbols | Historical; current-week minute endpoint requires Premium | 10 requests/second; other caps unverified | 300 bars/page; offset; minute query specifies ticker and date | Exact universe/retention and product rights require validation | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.5. Approximately ₹2,677.11/month — FinancialData.net Standard monthly

Published price **USD 29.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Standard | Bombay/BSE listed in catalogue; NSE coverage not established | 20+ years daily; 10+ years minute for eligible symbols | Historical; current-week minute endpoint requires Premium | 10 requests/second; other caps unverified | 300 bars/page; offset; minute query specifies ticker and date | Exact universe/retention and product rights require validation | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.6. Approximately ₹4,608.01/month — FinancialData.net Premium annual

Published price **USD 599.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Premium | Bombay/BSE listed in catalogue; NSE coverage not established | Standard history plus latest/current-week minute prices | Current-week minute data; exact live latency unverified | 30 requests/second | 300 records/page; offset pagination | Separate source/venue and display terms require check | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.7. Approximately ₹6,369.67/month — FinancialData.net Premium monthly

Published price **USD 69.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Premium | Bombay/BSE listed in catalogue; NSE coverage not established | Standard history plus latest/current-week minute prices | Current-week minute data; exact live latency unverified | 30 requests/second | 300 records/page; offset pagination | Separate source/venue and display terms require check | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.8. Approximately ₹9,993.00/month — FinancialData.net Professional annual

Published price **USD 1,299.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Professional | Bombay/BSE listed in catalogue; NSE coverage not established | Premium historical/minute endpoint scope; no extra history assumed | Latest-minute route; exact venue latency unverified | 30 requests/second; other caps unverified | 300 records/page; offset pagination | Internal commercial use advertised; verify venue conditions | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.9. Approximately ₹10,000.00/month — NSE 15-minute-delayed snapshots

Published price **INR 120,000.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| NSE delayed snapshot | Capital-market segment per licensed medium | One-minute refresh snapshots; full OHLCV bar construction must be verified | 15-minute delayed, generated each minute | File delivery, not a retail HTTP-call quota | Segment snapshot files; exact byte/record limits by specification | Annual payment; website/app and other rights can be separately charged | [NSE 2026 tariff](https://nsearchives.nseindia.com/web/mediaattachment/2026-04/Download_Pricing_file_-_Domestic_clients_20260424122229.pdf) |

### 3.10. Approximately ₹13,754.80/month — FinancialData.net Professional monthly

Published price **USD 149.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Professional | Bombay/BSE listed in catalogue; NSE coverage not established | Premium historical/minute endpoint scope; no extra history assumed | Latest-minute route; exact venue latency unverified | 30 requests/second; other caps unverified | 300 records/page; offset pagination | Internal commercial use advertised; verify venue conditions | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.11. Approximately ₹19,993.69/month — FinancialData.net Enterprise annual

Published price **USD 2,599.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Enterprise | Bombay/BSE listed in catalogue; NSE coverage not established | Premium historical/minute endpoint scope; no extra history assumed | Latest-minute route; exact venue latency unverified | 50 requests/second; other caps unverified | 300 records/page; offset pagination | External commercial/display/redistribution advertised; exact exchange rights confirm | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.12. Approximately ₹27,601.91/month — FinancialData.net Enterprise monthly

Published price **USD 299.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Enterprise | Bombay/BSE listed in catalogue; NSE coverage not established | Premium historical/minute endpoint scope; no extra history assumed | Latest-minute route; exact venue latency unverified | 50 requests/second; other caps unverified | 300 records/page; offset pagination | External commercial/display/redistribution advertised; exact exchange rights confirm | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.13. Approximately ₹35,000.00/month — NSE five-minute snapshots

Published price **INR 420,000.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| NSE five-minute snapshot | Capital-market segment per licensed medium | Five-minute refresh snapshots; full OHLCV bar construction must be verified | Current snapshots at five-minute spacing | File delivery, not a retail HTTP-call quota | Segment snapshot files; exact byte/record limits by specification | Annual payment; website/app and other rights can be separately charged | [NSE 2026 tariff](https://nsearchives.nseindia.com/web/mediaattachment/2026-04/Download_Pricing_file_-_Domestic_clients_20260424122229.pdf) |

### 3.14. Approximately ₹133,333.33/month — NSE one-minute snapshots

Published price **INR 1,600,000.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| NSE one-minute snapshot | Capital-market segment per licensed medium | One-minute refresh snapshots; full OHLCV bar construction must be verified | Current snapshots at one-minute spacing | File delivery, not a retail HTTP-call quota | Segment snapshot files; exact byte/record limits by specification | Annual payment; website/app and other rights can be separately charged | [NSE 2026 tariff](https://nsearchives.nseindia.com/web/mediaattachment/2026-04/Download_Pricing_file_-_Domestic_clients_20260424122229.pdf) |

### 3.15. Approximately ₹243,333.33/month — NSE open-website real-time Level 1 snapshot

Published price **INR 2,920,000.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| NSE real-time Level 1 snapshot | Capital-market segment per licensed medium | Quote/snapshot snapshots; full OHLCV bar construction must be verified | Real-time licensed display feed | File delivery, not a retail HTTP-call quota | Segment snapshot files; exact byte/record limits by specification | Annual payment; website/app and other rights can be separately charged | [NSE 2026 tariff](https://nsearchives.nseindia.com/web/mediaattachment/2026-04/Download_Pricing_file_-_Domestic_clients_20260424122229.pdf) |

## 4. Quote required, unresolved price or unconfirmed access

These sources stay in the inventory, with no invented price or free-production entitlement. “Unresolved” is not unlimited access.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Alice Blue ANT | Supported client instruments | Live feed verified; current historical generation/fees/quota unresolved | Not established | Not established | Not established | Quote / entitlement verification required | [Source](https://v2api.aliceblueonline.com/vendors) |
| m.Stock / Mirae | NSE/BSE account instruments | History since inception advertised; actual resolution/limit/fee unverified | Not established | Not established | Not established | Quote / entitlement verification required | [Source](https://images.mstock.com/Trading-API-post-login/) |
| Tradejini CubePlus | Supported account instruments | Historical OHLCV chart route; history subscription and fee need confirmation | Not established | Not established | Not established | Quote / entitlement verification required | [Source](https://developer.tradejini.com/docs) |
| Definedge Securities | Supported account tokens | History URL accepts segment/token/timeframe/dates; price, cap and quota unresolved | Not established | Not established | Not established | Quote / entitlement verification required | [Source](https://www.definedgesecurities.com/api-documentation/) |
| Motilal Oswal | Broker JSON REST / XTS | Free API advertised; activation, history and data-specific charges unresolved | Not established | Not established | Not established | Quote / entitlement verification required | [Source](https://invest.motilaloswal.com/moAPI/) |
| 5paisa XTS | Account market-data interface | Historical OHLCV entitlement, fee, depth and quota unresolved | Not established | Not established | Not established | Quote / entitlement verification required | [Source](https://school.5paisa.com/xts-platform) |
| Kotak Neo | Account market-data portal | Live WebSocket route; historical OHLCV API unconfirmed | Not established | Not established | Not established | Quote / entitlement verification required | [Source](https://napi.kotaksecurities.com/devportal/) |
| Pocketful | Account API product | Historical Data API marked Coming Soon on reviewed product page | Not established | Not established | Not established | Quote / entitlement verification required | [Source](https://api.pocketful.in/) |
| IIFL | Official investment API | Current OHLCV product generation, data quota and fees unconfirmed | Not established | Not established | Not established | Quote / entitlement verification required | [Source](https://investapi.iiflsecurities.com/Version.aspx) |
| TrueData | NSE/BSE/MCX specialist | Tick/minute/daily API; Workspace chart plans explicitly exclude API access | Not established | Not established | Not established | Quote / entitlement verification required | [Source](https://www.truedata.in/market-data-apis) |
| Global Datafeeds | NSE/BSE/MCX specialist | Tick/minute/day/week/month; detailed quote batch ≤25; historical cap/price need quote | Not established | Not established | Not established | Quote / entitlement verification required | [Source](https://globaldatafeeds.in/global-datafeeds-apis/global-datafeeds-apis/pricing-sales/api-pricing/) |
| Accelpix Pix APIs | Exchange data specialist | REST history/tick and streaming; current API fee/limits require quote | Not established | Not established | Not established | Quote / entitlement verification required | [Source](https://support.accelpix.com/portal/en/kb/articles/pix-apis-realtime-and-historical-data-in-rest) |
| Spider Software | Chart/EOD/intraday products | Reusable OHLCV acquisition API and rights unverified | Not established | Not established | Not established | Quote / entitlement verification required | [Source](https://www.spidersoftwareindia.com/products.php) |
| BSE Self Data Feed | Official equity/EOD API products | KYC, selected plan, pricing agreement and payment; separate from free CSV | Not established | Not established | Not established | Quote / entitlement verification required | [Source](https://marketdata.bseindia.com/) |
| EODHD / Twelve Data / FMP / Alpha Vantage | Global-vendor candidates | Current NSE/BSE OHLCV entitlement and eligible tier must be demonstrated | Not established | Not established | Not established | Quote / entitlement verification required | [Source](https://eodhd.com/pricing/) |

## 5. Payload and collection examples

- **Official free files:** one NSE and one BSE download for 4 December 2026 yielded 3,732 and 5,025 rows. Fields included `OpnPric`, `HghPric`, `LwPric`, `ClsPric` and `TtlTradgVol`. These are security/series records, not deduplicated ordinary-company counts. Each record summarizes that day. There is no one-/five-/15-minute time grid in these files.
- **One symbol's full daily history:** combine that symbol's rows across day files, or use a broker's date-range endpoint. A single daily bhavcopy does not contain the symbol's entire history.
- **One trading day at one-minute resolution:** a regular 375-minute NSE session implies about 375 bars per liquid equity. FYERS' 100-day window and Angel's 8,000-record cap are separate constraints; both the date limit and returned-row completeness matter.
- **All stocks after close:** daily bars are practical from the two exchange files. Intraday bars require sequential broker requests, a licensed bulk archive or collection from a suitable live feed. No verified free NSE/BSE official market-wide minute-bar EOD file was established.
- **Lowest paid monthly API point found among confirmed account offers:** ₹499 before tax for FYERS Prime/Groww/Dhan Data APIs. Annual FYERS payment is cheaper per month but requires ₹4,990 upfront. No verified ₹50/₹100/₹200 monthly OHLCV plan was found; no artificial price brackets are inserted.

## 6. Evidence, caveats and selection notes

NSE's older [publication circular](https://nsearchives.nseindia.com/content/circulars/CMTR53595.pdf) supports the 17:30–18:00 window for named reports, not a perpetual guarantee for every current UDiFF file. The BSE webpage could not be rendered by the browser tool, but its dated public CSV downloaded and parsed successfully in the sample test. Downloaded counts do not establish complete delisted/suspended coverage.

FYERS documentation gives different broad history labels across pages. Its current detailed history page lists NSE daily from January 1998 and intraday from December 2017 for Prime, subject to instrument availability. Capture actual earliest dates when testing. Angel One's current candle rate remains unresolved; do not turn an older announcement into a current SLA.

NSE's published vendor lists also identify Activ, Bloomberg, Cogencis, FactSet, Fidessa, FIS, ICE, Market Pulse, Morningstar, Reliable, Refinitiv, SIX, TNS, Ticker Data, TradingView, Virtu ITG and Xignite. Some entries are segment-specific or institutional. Their public downloadable OHLCV/API price remains unverified. [Vendor directory](https://nsearchives.nseindia.com/web/sites/default/files/inline-files/AUTHORISED%20REALTIME%20DATA%20VENDORS.pdf)

Additional community leads include [OptionVault](https://github.com/QuantDev-stack/OptionVault), [olo-testdata-nse](https://github.com/olo-labs/olo-testdata-nse/blob/main/docs/DATASET.md) and [OpenChart](https://github.com/Sanjdcool/openchart_nse-data-download). Verify upstream provenance, files versus downloader code, update dates and licence before relying on them.

See the [index](../ohlcv-data-sources.md) for the shared Yahoo tests, pricing conventions and source-selection checklist.
