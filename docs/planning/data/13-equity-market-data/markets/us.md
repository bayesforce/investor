# United States OHLCV price ladder

Reviewed 19 December 2026. Coverage distinguishes consolidated US stock volume from a single trading venue.

## 1. Reading this comparison

Every price-point table uses the same eight columns. **Daily** means one bar for a trading session. **One-minute** means separate bars within that session. Publication after the close does not change a daily file into intraday history. “Not established” identifies a field this research has not verified.

Prices are sorted by approximate **INR monthly equivalent**, with the vendor's original currency and payment schedule shown. Annual subscriptions require the full annual payment. Tax, exchange fees, account costs and payment FX can increase the invoice. The comparison uses [ECB rates dated 18 December 2026](https://www.ecb.europa.eu/stats/shared/pdf/eurofxref.pdf), as recorded in the [index](../ohlcv-data-sources.md#price-conversion). Account-holder free APIs mean zero additional API subscription charge; check account eligibility and other costs. Public downloads, trials and community copies have their access conditions stated in the table.

Coverage is per venue/security/series. A full-market claim still requires checking delisted listings, suspended securities, security types and missing bars. Broker/individual prices do not establish external display or redistribution rights.

## 2. Zero data-subscription cost

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Massive Basic | US stock tickers, advertised full-market coverage | 1-minute/daily aggregates; two-year history | Released EOD; exact daily completion SLA unresolved | 5 calls/minute | One ticker; up to 50,000 base aggregates queried; pagination | Free individual plan; stream/files excluded | [Pricing](https://massive.com/pricing) · [Bar limits](https://massive.com/docs/rest/stocks/aggregates/custom-bars) |
| Alpaca Basic — historical SIP | US stocks/ETFs, consolidated exchange feed | Minute/higher/daily bars since 2016 | Latest 15 minutes excluded; intraday available before close | 200 historical requests/minute | 10,000 total bars/page across all requested symbols; follow token | Account/API key and feed entitlement apply | [Plans](https://docs.alpaca.markets/us/v1.1/docs/about-market-data-api) · [Bars](https://docs.alpaca.markets/us/reference/stockbars) |
| Alpaca Basic — live IEX | IEX venue trades for US stocks; not total US traded volume | Live trade/bar stream; same tickers can have sparse venue activity | Real time at IEX | 30 streaming symbols | Stream subscription rather than whole-market archive | Free eligible account; do not label IEX volume consolidated | [Plans](https://docs.alpaca.markets/us/v1.1/docs/about-market-data-api) · [Bars](https://docs.alpaca.markets/us/reference/stockbars) |
| Tiingo Starter | Supported EOD universe; 500 unique symbols/month | Daily raw/adjusted series; instrument history varies | EOD service; exact update time unresolved | 50/hour; 1,000/day; 1 GB/month | Ticker/date-range query; hard row limit unresolved | Free/internal use; IEX is a separate product | [Plans](https://www.tiingo.com/about/pricing) |
| FMP Basic | Price endpoint restricted to AAPL/TSLA/AMZN plus 84 other symbols in current matrix | Daily prices; headline five-year history; no free minute charts | EOD historical access | 250/day; 500 MB per trailing 30 days | Endpoint maximum 5,000 rows; symbol/date range | A free quota is not all-US coverage | [Exact tier coverage](https://site.financialmodelingprep.com/pricing-plans) · [5,000-row endpoint](https://site.financialmodelingprep.com/developer/docs/stable/historical-price-eod-full) |
| StockData.org Free | US IEX trading feed; not consolidated US volume | One month of EOD/intraday history | Exact free quote delay not established | 100 requests/day | 3 symbols/quote; 1/intraday query; bar row cap unresolved | API key; confirm adjustment/feed | [Plans](https://www.stockdata.org/pricing) |
| MarketData.app Free | US stocks/ETFs supported by plan | One-year history tier; resolutions subject to entitlement | 24-hour delayed stock data | 100 credits/day | Candle cost 1 credit/1,000 bars; hard response cap unresolved | Free Forever tier; temporary trial entitlements differ | [Pricing / free delay](https://www.marketdata.app/pricing/) · [Limits](https://www.marketdata.app/docs/account/plan-limits/) |
| Marketstack Free | Eligible global/US EOD listings | Daily, one-year history | EOD | 100 symbol-request units/month | Batch requests cost per symbol; page cap unresolved | No free intraday entitlement | [Plans](https://marketstack.com/pricing) · [Symbol accounting](https://marketstack.com/faq) |
| Alpha Vantage Free | Supported symbols and free endpoint entitlements | Daily compact history; full output entitlement varies | US quote/history freshness endpoint-specific | 25 API requests/day | Daily compact = latest 100 points; generally one symbol | No assumption of free full history | [Docs](https://www.alphavantage.co/documentation/) |
| EODHD Free | Free eligible EOD symbols; validate actual universe | Historical testing; free history/endpoint restrictions apply | EOD; freshness per endpoint | 20 call credits/day | Single-ticker EOD costs 1; exchange-day bulk costs 100 and exceeds free daily quota | Trial quota; not a full-market daily pipeline | [Limits](https://eodhd.com/financial-apis/api-limits) |
| Yahoo / yfinance | Available US listings; AAPL sampled; total universe unverified | Daily history by explicit dates; recent 1/2/5/15/30/60/90-minute bars, instrument-dependent | During-session data; exact venue delay not established by sample | No published stable unofficial request quota | One ticker per underlying chart request; multi-ticker library calls fan out; see payload tests | No data API charge; source terms and personal-use context apply | [Source and behavior](https://github.com/ranaroussi/yfinance/blob/main/yfinance/scrapers/history.py) |
| Tradier customer API | Eligible US equities | Daily history; intraday time-and-sales retention depends on resolution | Real time for eligible brokerage accounts; sandbox differs | Published production example 120/min; sandbox 60/min | Symbol/range history; hard cap unresolved | Broker/account fees and entitlement separate | [Market data](https://docs.tradier.com/brokerage-api/market-data) · [Rates](https://docs.tradier.com/brokerage-api/overview/rate-limits) |
| Schwab / TradeStation customer APIs | Account-supported US equities | Historical bars/streaming, plan and endpoint dependent | Account-entitled live/historical | Schwab data quota unresolved; TradeStation barchart stream 500/5 min | Historical caps require approved endpoint docs | Conditional account access; no independent free redistribution licence | [Schwab](https://developer.schwab.com/products/trader-api--individual) · [TradeStation](https://api.tradestation.com/docs/specification/) |
| Stooq / public mirrors | Selected US symbols | Historical CSV; current completeness/depth unverified | Daily/publication cadence needs measurement | Unpublished reliable quota | Ticker downloads or available archives; caps unverified | Research candidate; no guaranteed current feed | [Overview](https://www.quantstart.com/articles/an-introduction-to-stooq-pricing-data/) |
| Twelve Data Basic | Supported US equities/ETFs; verify venue mix and volume coverage | Minute/higher/daily time series; instrument-level earliest date verify | Real-time US product advertised; consolidated SIP not established | 8 API credits/minute; 800/day; 8 WS trial credits | Up to 5,000 points/time_series; 1 credit/symbol; batched symbols cost separately | Free testing/personal use; commercial use excluded | [Pricing / credits](https://twelvedata.com/pricing) · [History requests](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |
| FinancialData.net Free | Several thousand supported symbols; exact universe validate | 20+ years daily OHLCV advertised | EOD; exact publication lag unresolved | 300 requests/day | 300 records/page; offset pagination | Free API key; international endpoint separately gated | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

## 3. Paid price points, ascending

Only evidenced prices are assigned a bracket. Vendors with unresolved fees appear in section 4. Prices are compared within their stated entitlements; a larger plan can buy history or capacity without improving freshness.

### 3.1. Approximately ₹138.47/month — IBKR individual listing-network subscriptions

Published price **USD 1.50/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| IBKR Network A / NYSE | US Network A / NYSE listing network | Historical minute/daily bars where entitled; exact earliest date and interval window verify | Live subscribed quotes; historical bars separate | 100 market-data-line baseline; history pacing applies | Single-contract historical request; bar-size/window limits; no all-market bulk promise | USD1.50/month each for eligible nonprofessionals; funded broker account, API eligibility and use restrictions apply | [Subscription prices](https://investors.interactivebrokers.com/en/pricing/market-data-pricing.php) · [Historical pacing](https://www.interactivebrokers.com/campus/?p=260244) |
| IBKR Network B / regional | US Network B / regional listing network | Historical minute/daily bars where entitled; exact earliest date and interval window verify | Live subscribed quotes; historical bars separate | 100 market-data-line baseline; history pacing applies | Single-contract historical request; bar-size/window limits; no all-market bulk promise | USD1.50/month each for eligible nonprofessionals; funded broker account, API eligibility and use restrictions apply | [Subscription prices](https://investors.interactivebrokers.com/en/pricing/market-data-pricing.php) · [Historical pacing](https://www.interactivebrokers.com/campus/?p=260244) |
| IBKR Network C / Nasdaq | US Network C / Nasdaq listing network | Historical minute/daily bars where entitled; exact earliest date and interval window verify | Live subscribed quotes; historical bars separate | 100 market-data-line baseline; history pacing applies | Single-contract historical request; bar-size/window limits; no all-market bulk promise | USD1.50/month each for eligible nonprofessionals; funded broker account, API eligibility and use restrictions apply | [Subscription prices](https://investors.interactivebrokers.com/en/pricing/market-data-pricing.php) · [Historical pacing](https://www.interactivebrokers.com/campus/?p=260244) |

### 3.2. Approximately ₹415.41/month — IBKR three listing networks combined

Published price **USD 4.50/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| IBKR A+B+C combined | Three US listing networks; verify historical trade feed | Historical minute/daily bars where entitled; exact earliest date and interval window verify | Live subscribed quotes; historical bars separate | 100 market-data-line baseline; history pacing applies | Single-contract historical request; bar-size/window limits; no all-market bulk promise | Calculated 3 × USD1.50; nonprofessional; funded broker account, API eligibility and use restrictions apply | [Subscription prices](https://investors.interactivebrokers.com/en/pricing/market-data-pricing.php) · [Historical pacing](https://www.interactivebrokers.com/campus/?p=260244) |

### 3.3. Approximately ₹922.22/month — Marketstack Basic

Published price **USD 9.99/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Marketstack Basic | Supported US EOD plus US intraday subset | Daily up to 10 years; US intraday | Intraday product interval/latency varies | 10,000 symbol-request units/month | Batch charges per symbol; response cap unresolved | Monthly billing; annual alternative $8.99/month equivalent | [Plans](https://marketstack.com/pricing) · [Symbol accounting](https://marketstack.com/faq) |

### 3.4. Approximately ₹1,107.77/month — MarketData.app Starter, annual

Published price **USD 144.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MarketData.app Starter | Supported US stock/ETF universe | Up to five-year history tier; verify resolutions | Plan-specific delayed/live entitlement | 10,000 credits/day | Candle billing per 1,000 bars; response hard cap unresolved | Annual prepayment $144; monthly alternative $30 | [Plan](https://www.marketdata.app/docs/account/plans/starter/) · [Candle credits](https://www.marketdata.app/docs/api/troubleshooting/running-out-of-credits/) |

### 3.5. Approximately ₹1,530.88/month — EODHD EOD annual

Published price **USD 199.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EODHD EOD | US exchange data supported | Daily; 30+ years for many instruments | Historical EOD / delayed quotes; intraday latency needs endpoint check | 100,000 call credits/day; 1,000 requests/min | Ticker EOD history costs 1 call; whole exchange/day costs 100 | Personal-use base package; redistribution quote required | [Prices](https://eodhd.com/pricing/) · [Limits](https://eodhd.com/financial-apis/api-limits) |

### 3.6. Approximately ₹1,753.97/month — FMP Starter annual

Published price **USD 228.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FMP Starter | US price endpoints; verify exact instrument list | Daily; five years history | Feed delay/entitlements must be verified | 300/minute; 20 GB/trailing 30 days | Daily endpoint ≤5,000 rows; intraday cap separate | Annual payment; display agreement separate | [Exact tier coverage](https://site.financialmodelingprep.com/pricing-plans) · [5,000-row endpoint](https://site.financialmodelingprep.com/developer/docs/stable/historical-price-eod-full) |

### 3.7. Approximately ₹1,845.36/month — EODHD EOD monthly

Published price **USD 19.99/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EODHD EOD | US exchange data supported | Daily; 30+ years for many instruments | Historical EOD / delayed quotes; intraday latency needs endpoint check | 100,000 call credits/day; 1,000 requests/min | Ticker EOD history costs 1 call; whole exchange/day costs 100 | Personal-use base package; redistribution quote required | [Prices](https://eodhd.com/pricing/) · [Limits](https://eodhd.com/financial-apis/api-limits) |

### 3.8. Approximately ₹1,915.52/month — FinancialData.net Standard annual

Published price **USD 249.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Standard | United States symbols listed in supported market catalogue | 20+ years daily; 10+ years minute for eligible symbols | Historical; current-week minute endpoint requires Premium | 10 requests/second; other caps unverified | 300 bars/page; offset; minute query specifies ticker and date | Exact universe/retention and product rights require validation | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.9. Approximately ₹2,215.54/month — StockData.org Basic annual, Twelve Data Grow 55 annual

Published price **USD 288.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| StockData.org Basic | US IEX feed; verify exact symbol set | Minute / EOD; one year | IEX quote/aggregate source; exact plan delay verify | 2,500 requests/day | 10 symbols/quote; 1/intraday request; bar cap unresolved | Venue volume differs from consolidated volume | [Plans](https://www.stockdata.org/pricing) · [IEX feed](https://www.stockdata.org/documentation) |
| Twelve Data Grow 55 | Entitled US stocks; exchange add-ons and venue mix check | Minute/higher/daily; earliest date varies; no deeper history inferred | US real-time advertised; selected exchange add-ons extra | 55 API credits/min; no daily API cap; 8 WS trial credits | ≤5,000 time-series points; weighted credits per symbol | Personal/internal plan; external product needs business contract | [Pricing / credits](https://twelvedata.com/pricing) · [History requests](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |

### 3.10. Approximately ₹2,677.11/month — Massive Starter, StockData.org Basic monthly, Twelve Data Grow 55 monthly, FinancialData.net Standard monthly

Published price **USD 29.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Massive Starter | Advertised all US stock tickers | Minute/daily aggregates; five years history | 15-minute delayed | Advertised unlimited API calls | One ticker; 50,000 base aggregates/request; eligible flat files market-wide | Individual plan; commercial licence separate | [Pricing](https://massive.com/pricing) · [Bar limits](https://massive.com/docs/rest/stocks/aggregates/custom-bars) |
| StockData.org Basic | US IEX feed; verify exact symbol set | Minute / EOD; one year | IEX quote/aggregate source; exact plan delay verify | 2,500 requests/day | 10 symbols/quote; 1/intraday request; bar cap unresolved | Venue volume differs from consolidated volume | [Plans](https://www.stockdata.org/pricing) · [IEX feed](https://www.stockdata.org/documentation) |
| Twelve Data Grow 55 | Entitled US stocks; exchange add-ons and venue mix check | Minute/higher/daily; earliest date varies; no deeper history inferred | US real-time advertised; selected exchange add-ons extra | 55 API credits/min; no daily API cap; 8 WS trial credits | ≤5,000 time-series points; weighted credits per symbol | Personal/internal plan; external product needs business contract | [Pricing / credits](https://twelvedata.com/pricing) · [History requests](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |
| FinancialData.net Standard | United States symbols listed in supported market catalogue | 20+ years daily; 10+ years minute for eligible symbols | Historical; current-week minute endpoint requires Premium | 10 requests/second; other caps unverified | 300 bars/page; offset; minute query specifies ticker and date | Exact universe/retention and product rights require validation | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.11. Approximately ₹2,768.50/month — EODHD EOD + Intraday

Published price **USD 29.99/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EODHD EOD + Intraday | US exchange data supported | Minute/higher history; interval-specific depth | Historical EOD / delayed quotes; intraday latency needs endpoint check | 100,000 call credits/day; 1,000 requests/min | Ticker EOD history costs 1 call; whole exchange/day costs 100 | Personal-use base package; redistribution quote required | [Prices](https://eodhd.com/pricing/) · [Limits](https://eodhd.com/financial-apis/api-limits) |

### 3.12. Approximately ₹2,769.42/month — Tiingo Power and MarketData.app Starter, MarketData.app Trader annual

Published price **USD 30.00/month**, **USD 360.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tiingo Power | Supported US universe; catalogue says 111,006 global securities | Daily EOD; 30+ years where available; IEX feed separate | EOD / venue-specific live | 10,000/hour; 100,000/day; 40 GB/month | Ticker/range request; hard row cap unresolved | Individual; internal commercial advertised $50/month | [Plans](https://www.tiingo.com/about/pricing) |
| MarketData.app Starter | Supported US stocks/ETFs | Five-year history tier; check each resolution | Account feed entitlement | 10,000 credits/day | Candle billing 1/1,000 bars; hard cap unresolved | Monthly payment | [Plan](https://www.marketdata.app/docs/account/plans/starter/) · [Candle credits](https://www.marketdata.app/docs/api/troubleshooting/running-out-of-credits/) |
| MarketData.app Trader annual | US stocks supported by plan; exact source/feed verify | Minute/higher/daily; no plan history cap advertised | Real-time stock data for eligible nonprofessionals | 100,000/day credits | Candles 1 credit/1,000 points; hard response cap unresolved | Plan history cap differs from actual earliest data; internal rights verify | [Plan](https://www.marketdata.app/docs/account/plans/starter/) · [Candle credits](https://www.marketdata.app/docs/api/troubleshooting/running-out-of-credits/) · [Current tiers](https://www.marketdata.app/pricing/) |

### 3.13. Approximately ₹3,784.88/month — StockData.org Standard annual, Twelve Data Grow 144 annual

Published price **USD 492.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| StockData.org Standard | US IEX feed; verify exact symbol set | Minute / EOD; 8+ years | IEX quote/aggregate source; exact plan delay verify | 10,000 requests/day | 25 symbols/quote; 1/intraday request; bar cap unresolved | Venue volume differs from consolidated volume | [Plans](https://www.stockdata.org/pricing) · [IEX feed](https://www.stockdata.org/documentation) |
| Twelve Data Grow 144 | Entitled US stocks; exchange add-ons and venue mix check | Minute/higher/daily; earliest date varies; no deeper history inferred | US real-time advertised; selected exchange add-ons extra | 144 API credits/min; no daily API cap; 8 WS trial credits | ≤5,000 time-series points; weighted credits per symbol | Personal/internal plan; external product needs business contract | [Pricing / credits](https://twelvedata.com/pricing) · [History requests](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |

### 3.14. Approximately ₹4,523.39/month — FMP Premium annual, StockData.org Standard monthly, Twelve Data Grow 144 monthly

Published price **USD 588.00/year** (full annual prepayment), **USD 49.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FMP Premium | US price endpoints; verify exact instrument list | Daily/hourly, verify intraday resolution; 30+ history | Feed delay/entitlements must be verified | 750/minute; 50 GB/trailing 30 days | Daily endpoint ≤5,000 rows; intraday cap separate | Annual payment; display agreement separate | [Exact tier coverage](https://site.financialmodelingprep.com/pricing-plans) · [5,000-row endpoint](https://site.financialmodelingprep.com/developer/docs/stable/historical-price-eod-full) |
| StockData.org Standard | US IEX feed; verify exact symbol set | Minute / EOD; 8+ years | IEX quote/aggregate source; exact plan delay verify | 10,000 requests/day | 25 symbols/quote; 1/intraday request; bar cap unresolved | Venue volume differs from consolidated volume | [Plans](https://www.stockdata.org/pricing) · [IEX feed](https://www.stockdata.org/documentation) |
| Twelve Data Grow 144 | Entitled US stocks; exchange add-ons and venue mix check | Minute/higher/daily; earliest date varies; no deeper history inferred | US real-time advertised; selected exchange add-ons extra | 144 API credits/min; no daily API cap; 8 WS trial credits | ≤5,000 time-series points; weighted credits per symbol | Personal/internal plan; external product needs business contract | [Pricing / credits](https://twelvedata.com/pricing) · [History requests](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |

### 3.15. Approximately ₹4,608.01/month — FinancialData.net Premium annual

Published price **USD 599.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Premium | United States supported symbols; not all listings guaranteed | Standard history plus latest/current-week minute prices | Current-week minute data; exact live latency unverified | 30 requests/second | 300 records/page; offset pagination | Separate source/venue and display terms require check | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.16. Approximately ₹4,614.78/month — Finnhub Basic market data and Marketstack Professional

Published price **USD 49.99/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Finnhub Basic market data | US equities; global entitlements vary | Daily 10 years; minute history plan-specific | Paid feed; delay/venue confirm | 150 calls/min | Symbol/resolution/time range; row cap unresolved | Price monthly equivalent, quarterly billing commitment | [Market plans](https://api.finnhub.io/pricing-stock-api-market-data) |
| Marketstack Professional | Supported EOD universe; intraday US subset | Daily 15+ years; selected minute intervals | Sub-15-minute intraday updates; verify venue feed | 100,000 symbol-request units/month | Per-symbol accounting; row cap unresolved | Monthly payment | [Plans](https://marketstack.com/pricing) · [Symbol accounting](https://marketstack.com/faq) |

### 3.17. Approximately ₹4,615.70/month — Tiingo internal commercial

Published price **USD 50.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tiingo internal commercial | Selected contracted feed | EOD/history; feed-specific granularity | EOD or IEX product | Package-specific commercial entitlements confirm | Per-ticker dates; cap unresolved | Internal commercial use; external display separately priced | [Plans](https://www.tiingo.com/about/pricing) |

### 3.18. Approximately ₹6,092.73/month — Twelve Data Grow 377 annual

Published price **USD 792.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Twelve Data Grow 377 | Entitled US stocks; exchange add-ons and venue mix check | Minute/higher/daily; earliest date varies; no deeper history inferred | US real-time advertised; selected exchange add-ons extra | 377 API credits/min; no daily API cap; 8 WS trial credits | ≤5,000 time-series points; weighted credits per symbol | Personal/internal plan; external product needs business contract | [Pricing / credits](https://twelvedata.com/pricing) · [History requests](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |

### 3.19. Approximately ₹6,369.67/month — FinancialData.net Premium monthly

Published price **USD 69.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Premium | United States supported symbols; not all listings guaranteed | Standard history plus latest/current-week minute prices | Current-week minute data; exact live latency unverified | 30 requests/second | 300 records/page; offset pagination | Separate source/venue and display terms require check | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.20. Approximately ₹6,923.56/month — MarketData.app Trader monthly

Published price **USD 75.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MarketData.app Trader monthly | US stocks supported by plan; exact source/feed verify | Minute/higher/daily; no plan history cap advertised | Real-time stock data for eligible nonprofessionals | 100,000/day credits | Candles 1 credit/1,000 points; hard response cap unresolved | Plan history cap differs from actual earliest data; internal rights verify | [Plan](https://www.marketdata.app/docs/account/plans/starter/) · [Candle credits](https://www.marketdata.app/docs/api/troubleshooting/running-out-of-credits/) · [Current tiers](https://www.marketdata.app/pricing/) |

### 3.21. Approximately ₹7,292.81/month — Massive Developer, Twelve Data Grow 377 monthly

Published price **USD 79.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Massive Developer | Advertised all US stock tickers | Minute/daily aggregates; 10 years history | 15-minute delayed | Advertised unlimited API calls | One ticker; 50,000 base aggregates/request; eligible flat files market-wide | Individual plan; commercial licence separate | [Pricing](https://massive.com/pricing) · [Bar limits](https://massive.com/docs/rest/stocks/aggregates/custom-bars) |
| Twelve Data Grow 377 | Entitled US stocks; exchange add-ons and venue mix check | Minute/higher/daily; earliest date varies; no deeper history inferred | US real-time advertised; selected exchange add-ons extra | 377 API credits/min; no daily API cap; 8 WS trial credits | ≤5,000 time-series points; weighted credits per symbol | Personal/internal plan; external product needs business contract | [Pricing / credits](https://twelvedata.com/pricing) · [History requests](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |

### 3.22. Approximately ₹7,569.76/month — Twelve Data Pro 610 annual

Published price **USD 984.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Twelve Data Pro 610 | Entitled US stocks; exchange add-ons and venue mix check | Minute/higher/daily; earliest date varies; no deeper history inferred | US real-time advertised; selected exchange add-ons extra | 610 API credits/min; no daily API cap; 500 WS credits | ≤5,000 time-series points; weighted credits per symbol | Personal/internal plan; external product needs business contract | [Pricing / credits](https://twelvedata.com/pricing) · [History requests](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |

### 3.23. Approximately ₹7,662.07/month — StockData.org Pro annual

Published price **USD 996.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| StockData.org Pro | US IEX feed; verify exact symbol set | Minute / EOD; 8+ years | IEX quote/aggregate source; exact plan delay verify | 25,000 requests/day | 100 symbols/quote; 3/intraday request; bar cap unresolved | Venue volume differs from consolidated volume | [Plans](https://www.stockdata.org/pricing) · [IEX feed](https://www.stockdata.org/documentation) |

### 3.24. Approximately ₹9,139.09/month — Alpaca Algo Trader Plus, FMP Ultimate annual, StockData.org Pro monthly, Twelve Data Pro 610 monthly

Published price **USD 99.00/month**, **USD 1,188.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Alpaca Algo Trader Plus | All US stock exchanges in eligible feed | Minute/daily history since 2016 | Real-time consolidated equities | 10,000 historical requests/min; unlimited stream symbols per plan | 10,000 total bars/page; pagination across all symbols | Individual/account plan; business arrangement separate | [Plans](https://docs.alpaca.markets/us/v1.1/docs/about-market-data-api) · [Bars](https://docs.alpaca.markets/us/reference/stockbars) |
| FMP Ultimate | US price endpoints; verify exact instrument list | 1-minute and higher, daily; 30+ history | Feed delay/entitlements must be verified | 3000/minute; 150 GB/trailing 30 days | Daily endpoint ≤5,000 rows; intraday cap separate | Annual payment; display agreement separate | [Exact tier coverage](https://site.financialmodelingprep.com/pricing-plans) · [5,000-row endpoint](https://site.financialmodelingprep.com/developer/docs/stable/historical-price-eod-full) |
| StockData.org Pro | US IEX feed; verify exact symbol set | Minute / EOD; 8+ years | IEX quote/aggregate source; exact plan delay verify | 25,000 requests/day | 100 symbols/quote; 3/intraday request; bar cap unresolved | Venue volume differs from consolidated volume | [Plans](https://www.stockdata.org/pricing) · [IEX feed](https://www.stockdata.org/documentation) |
| Twelve Data Pro 610 | Entitled US stocks; exchange add-ons and venue mix check | Minute/higher/daily; earliest date varies; no deeper history inferred | US real-time advertised; selected exchange add-ons extra | 610 API credits/min; no daily API cap; 500 WS credits | ≤5,000 time-series points; weighted credits per symbol | Personal/internal plan; external product needs business contract | [Pricing / credits](https://twelvedata.com/pricing) · [History requests](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |

### 3.25. Approximately ₹9,993.00/month — FinancialData.net Professional annual

Published price **USD 1,299.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Professional | United States supported stock symbols; validate universe | Premium historical/minute endpoint scope; no extra history assumed | Latest-minute route; exact venue latency unverified | 30 requests/second; other caps unverified | 300 records/page; offset pagination | Internal commercial use advertised; verify venue conditions | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.26. Approximately ₹11,446.95/month — Twelve Data Pro 987 annual

Published price **USD 1,488.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Twelve Data Pro 987 | Entitled US stocks; exchange add-ons and venue mix check | Minute/higher/daily; earliest date varies; no deeper history inferred | US real-time advertised; selected exchange add-ons extra | 987 API credits/min; no daily API cap; 1000 WS credits | ≤5,000 time-series points; weighted credits per symbol | Personal/internal plan; external product needs business contract | [Pricing / credits](https://twelvedata.com/pricing) · [History requests](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |

### 3.27. Approximately ₹11,539.26/month — MarketData.app Quant

Published price **USD 125.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MarketData.app Quant | US stocks supported by plan; exact source/feed verify | Minute/higher/daily; no plan history cap advertised | Real-time stock data for eligible nonprofessionals | 10,000/minute credits | Candles 1 credit/1,000 points; hard response cap unresolved | Plan history cap differs from actual earliest data; internal rights verify | [Plan](https://www.marketdata.app/docs/account/plans/starter/) · [Candle credits](https://www.marketdata.app/docs/api/troubleshooting/running-out-of-credits/) · [Current tiers](https://www.marketdata.app/pricing/) |

### 3.28. Approximately ₹13,754.80/month — Twelve Data Pro 987 monthly, FinancialData.net Professional monthly

Published price **USD 149.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Twelve Data Pro 987 | Entitled US stocks; exchange add-ons and venue mix check | Minute/higher/daily; earliest date varies; no deeper history inferred | US real-time advertised; selected exchange add-ons extra | 987 API credits/min; no daily API cap; 1000 WS credits | ≤5,000 time-series points; weighted credits per symbol | Personal/internal plan; external product needs business contract | [Pricing / credits](https://twelvedata.com/pricing) · [History requests](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |
| FinancialData.net Professional | United States supported stock symbols; validate universe | Premium historical/minute endpoint scope; no extra history assumed | Latest-minute route; exact venue latency unverified | 30 requests/second; other caps unverified | 300 records/page; offset pagination | Internal commercial use advertised; verify venue conditions | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.29. Approximately ₹15,324.14/month — StockData.org Pro 50K annual

Published price **USD 1,992.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| StockData.org Pro 50K | US IEX feed; verify exact symbol set | Minute / EOD; 8+ years | IEX quote/aggregate source; exact plan delay verify | 50,000 requests/day | 100 symbols/quote; 3/intraday request; bar cap unresolved | Venue volume differs from consolidated volume | [Plans](https://www.stockdata.org/pricing) · [IEX feed](https://www.stockdata.org/documentation) |

### 3.30. Approximately ₹17,631.99/month — Twelve Data Pro 1597 annual

Published price **USD 2,292.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Twelve Data Pro 1597 | Entitled US stocks; exchange add-ons and venue mix check | Minute/higher/daily; earliest date varies; no deeper history inferred | US real-time advertised; selected exchange add-ons extra | 1597 API credits/min; no daily API cap; 1500 WS credits | ≤5,000 time-series points; weighted credits per symbol | Personal/internal plan; external product needs business contract | [Pricing / credits](https://twelvedata.com/pricing) · [History requests](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |

### 3.31. Approximately ₹18,370.50/month — Massive Advanced, StockData.org Pro 50K monthly

Published price **USD 199.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Massive Advanced | Advertised all US stock tickers | Minute/daily aggregates; 20+ years history | Real time | Advertised unlimited API calls | One ticker; 50,000 base aggregates/request; eligible flat files market-wide | Individual plan; commercial licence separate | [Pricing](https://massive.com/pricing) · [Bar limits](https://massive.com/docs/rest/stocks/aggregates/custom-bars) |
| StockData.org Pro 50K | US IEX feed; verify exact symbol set | Minute / EOD; 8+ years | IEX quote/aggregate source; exact plan delay verify | 50,000 requests/day | 100 symbols/quote; 3/intraday request; bar cap unresolved | Venue volume differs from consolidated volume | [Plans](https://www.stockdata.org/pricing) · [IEX feed](https://www.stockdata.org/documentation) |

### 3.32. Approximately ₹19,993.69/month — FinancialData.net Enterprise annual

Published price **USD 2,599.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Enterprise | United States supported stock symbols; validate universe | Premium historical/minute endpoint scope; no extra history assumed | Latest-minute route; exact venue latency unverified | 50 requests/second; other caps unverified | 300 records/page; offset pagination | External commercial/display/redistribution advertised; exact exchange rights confirm | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.33. Approximately ₹21,139.93/month — Twelve Data Pro 1597 monthly

Published price **USD 229.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Twelve Data Pro 1597 | Entitled US stocks; exchange add-ons and venue mix check | Minute/higher/daily; earliest date varies; no deeper history inferred | US real-time advertised; selected exchange add-ons extra | 1597 API credits/min; no daily API cap; 1500 WS credits | ≤5,000 time-series points; weighted credits per symbol | Personal/internal plan; external product needs business contract | [Pricing / credits](https://twelvedata.com/pricing) · [History requests](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |

### 3.34. Approximately ₹23,078.52/month — MarketData.app Prime

Published price **USD 250.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MarketData.app Prime | US stocks supported by plan; exact source/feed verify | Minute/higher/daily; no plan history cap advertised | Real-time stock data for eligible nonprofessionals | 100,000/minute credits | Candles 1 credit/1,000 points; hard response cap unresolved | Plan history cap differs from actual earliest data; internal rights verify | [Plan](https://www.marketdata.app/docs/account/plans/starter/) · [Candle credits](https://www.marketdata.app/docs/api/troubleshooting/running-out-of-credits/) · [Current tiers](https://www.marketdata.app/pricing/) |

### 3.35. Approximately ₹25,294.06/month — Twelve Data Ultra 2584 annual

Published price **USD 3,288.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Twelve Data Ultra 2584 | Entitled US stocks; exchange add-ons and venue mix check | Minute/higher/daily; earliest date varies; no deeper history inferred | US real-time advertised; selected exchange add-ons extra | 2584 API credits/min; no daily API cap; 2500 WS credits | ≤5,000 time-series points; weighted credits per symbol | Personal/internal plan; external product needs business contract | [Pricing / credits](https://twelvedata.com/pricing) · [History requests](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |

### 3.36. Approximately ₹27,601.91/month — FinancialData.net Enterprise monthly

Published price **USD 299.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Enterprise | United States supported stock symbols; validate universe | Premium historical/minute endpoint scope; no extra history assumed | Latest-minute route; exact venue latency unverified | 50 requests/second; other caps unverified | 300 records/page; offset pagination | External commercial/display/redistribution advertised; exact exchange rights confirm | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.37. Approximately ₹30,371.34/month — Twelve Data Ultra 2584 monthly

Published price **USD 329.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Twelve Data Ultra 2584 | Entitled US stocks; exchange add-ons and venue mix check | Minute/higher/daily; earliest date varies; no deeper history inferred | US real-time advertised; selected exchange add-ons extra | 2584 API credits/min; no daily API cap; 2500 WS credits | ≤5,000 time-series points; weighted credits per symbol | Personal/internal plan; external product needs business contract | [Pricing / credits](https://twelvedata.com/pricing) · [History requests](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |

### 3.38. Approximately ₹30,740.59/month — MarketData.app Commercial months 1–6

Published price **USD 333.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MarketData.app Commercial months 1–6 | Contract-supported US stocks | Tick/historical and stock-price API; scope confirm | Real-time package advertised | Commercial quota / concurrency confirm | REST/stream; historical bar cap confirm | Quarterly commitment; scheduled step-up; no perpetual $333 assumption | [Pricing / conditions](https://www.marketdata.app/pricing/) |

### 3.39. Approximately ₹38,402.66/month — Twelve Data Ultra 4181 annual

Published price **USD 4,992.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Twelve Data Ultra 4181 | Entitled US stocks; exchange add-ons and venue mix check | Minute/higher/daily; earliest date varies; no deeper history inferred | US real-time advertised; selected exchange add-ons extra | 4181 API credits/min; no daily API cap; 5000 WS credits | ≤5,000 time-series points; weighted credits per symbol | Personal/internal plan; external product needs business contract | [Pricing / credits](https://twelvedata.com/pricing) · [History requests](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |

### 3.40. Approximately ₹46,064.73/month — Twelve Data Ultra 4181 monthly

Published price **USD 499.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Twelve Data Ultra 4181 | Entitled US stocks; exchange add-ons and venue mix check | Minute/higher/daily; earliest date varies; no deeper history inferred | US real-time advertised; selected exchange add-ons extra | 4181 API credits/min; no daily API cap; 5000 WS credits | ≤5,000 time-series points; weighted credits per symbol | Personal/internal plan; external product needs business contract | [Pricing / credits](https://twelvedata.com/pricing) · [History requests](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |

### 3.41. Approximately ₹61,481.18/month — MarketData.app Commercial months 7–12

Published price **USD 666.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MarketData.app Commercial months 7–12 | Contract-supported US stocks | Tick/historical and stock-price API; scope confirm | Real-time package advertised | Commercial quota / concurrency confirm | REST/stream; historical bar cap confirm | Quarterly commitment; scheduled step-up; no perpetual $333 assumption | [Pricing / conditions](https://www.marketdata.app/pricing/) |

### 3.42. Approximately ₹76,805.32/month — Twelve Data Ultra 10946 annual

Published price **USD 9,984.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Twelve Data Ultra 10946 | Entitled US stocks; exchange add-ons and venue mix check | Minute/higher/daily; earliest date varies; no deeper history inferred | US real-time advertised; selected exchange add-ons extra | 10946 API credits/min; no daily API cap; 10000 WS credits | ≤5,000 time-series points; weighted credits per symbol | Personal/internal plan; external product needs business contract | [Pricing / credits](https://twelvedata.com/pricing) · [History requests](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |

### 3.43. Approximately ₹92,221.77/month — MarketData.app Commercial month 13 onward, Twelve Data Ultra 10946 monthly

Published price **USD 999.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MarketData.app Commercial month 13 onward | Contract-supported US stocks | Tick/historical and stock-price API; scope confirm | Real-time package advertised | Commercial quota / concurrency confirm | REST/stream; historical bar cap confirm | Quarterly commitment; scheduled step-up; no perpetual $333 assumption | [Pricing / conditions](https://www.marketdata.app/pricing/) |
| Twelve Data Ultra 10946 | Entitled US stocks; exchange add-ons and venue mix check | Minute/higher/daily; earliest date varies; no deeper history inferred | US real-time advertised; selected exchange add-ons extra | 10946 API credits/min; no daily API cap; 10000 WS credits | ≤5,000 time-series points; weighted credits per symbol | Personal/internal plan; external product needs business contract | [Pricing / credits](https://twelvedata.com/pricing) · [History requests](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |

### 3.44. Approximately ₹230,692.91/month — Massive Business base

Published price **USD 2,499.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Massive Business | US universe | 20+ years; minute aggregates/history | Streaming minute aggregates and proprietary FMV; verify bar source | Advertised unlimited API calls | API, snapshots and flat files; endpoint limits remain | FMV differs from raw consolidated trades | [Business](https://massive.com/business) |

### 3.45. Approximately ₹415,228.77/month — Massive Business plus full-market live expansion

Published price **USD 4,498.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Massive Business + full-market expansion | All US exchange trades/BBO per selected expansion | Trades/quotes plus aggregate products | Real time | Plan/API/stream limits and exchange entitlements | Endpoint caps remain despite unlimited-call marketing | Calculated $2,499+$1,999; exchange fees may be additional | [Business expansions](https://massive.com/business-stocks) |

## 4. Quote required, unresolved price or unconfirmed access

These sources stay in the inventory, with no invented price or free-production entitlement. “Unresolved” is not unlimited access.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Finnhub Free | US quote/live eligibility | Historical Stock Candles is labeled Premium | As selected in product | Free 60/min; this is not free historical candle entitlement | Endpoint/dataset-specific; validate before sizing | Unresolved price / entitlement | [Source](https://finnhub.io/docs/api) |
| Alpha Vantage Premium | US / entitled global listings | Full daily and intraday endpoints by plan | As selected in product | Premium exact current price not readable; no daily quota on paid tiers | Endpoint/dataset-specific; validate before sizing | Unresolved price / entitlement | [Source](https://www.alphavantage.co/premium/) |
| Databento | Dataset-specific US venues / bundles | Second/minute/daily bars and tick history/live | As selected in product | Dataset/usage/byte entitlement quote | Endpoint/dataset-specific; validate before sizing | Unresolved price / entitlement | [Source](https://databento.com/equities) |
| Nasdaq Data Link Sharadar SEP | US securities | Daily prices, actions, identifiers | As selected in product | Database price/limits behind login; bulk/table export | Endpoint/dataset-specific; validate before sizing | Unresolved price / entitlement | [Source](https://data.nasdaq.com/databases/SEP/documentation) |
| Nasdaq Data Link E360 | Licensed US feeds | Historical/EOD/live products | As selected in product | Quote/entitlement required | Endpoint/dataset-specific; validate before sizing | Unresolved price / entitlement | [Source](https://data.nasdaq.com/databases/E360) |
| Norgate Data | US with survivorship-aware research universe | Daily database; trial three weeks/two-year history | As selected in product | Tiered history and desktop/Python delivery; current quote unresolved | Endpoint/dataset-specific; validate before sizing | Unresolved price / entitlement | [Source](https://norgatedata.com/stockmarketpackages.php) |
| FirstRate Data | US stock/ETF ticker bundles | Historical intraday/tick archives and daily updates | As selected in product | Paid archives; per ticker/year download possible; price depends bundle | Endpoint/dataset-specific; validate before sizing | Unresolved price / entitlement | [Source](https://firstratedata.com/) |
| algoseek | Consolidated US trade source | Second/minute/daily historical bars | As selected in product | Trade-date market-wide endpoint; commercial quote | Endpoint/dataset-specific; validate before sizing | Unresolved price / entitlement | [Source](https://algoseek.com/docs/rest-api/intro) |
| Intrinio | US price products | Historical EOD, delayed/live; EOD usually 16:45–17:00 Eastern | As selected in product | Package-specific price, quota and row cap | Endpoint/dataset-specific; validate before sizing | Unresolved price / entitlement | [Source](https://intrinio.com/financial-market-data/stock-prices-eod) |
| Barchart OnDemand | US / contracted markets | getHistory for bars | As selected in product | FAQ default 1,000 records unless overridden; hard max and plan quote | Endpoint/dataset-specific; validate before sizing | Unresolved price / entitlement | [Source](https://www.barchart.com/ondemand/faq) |
| SimFin | US research universe | Daily prices plus fundamentals | As selected in product | Free/paid plan-specific entitlements; published rate row 2/s | Endpoint/dataset-specific; validate before sizing | Unresolved price / entitlement | [Source](https://www.simfin.com/en/prices/) |
| Financial Datasets | Selected US financial/price datasets | Historical price API | As selected in product | Usage based; exact OHLCV plan/row cap not confirmed | Endpoint/dataset-specific; validate before sizing | Unresolved price / entitlement | [Source](https://www.financialdatasets.ai/pricing) |
| dxFeed | US licensed venues | Live/replay/candles/ticks | As selected in product | Contract quotas, prices and exchange rights | Endpoint/dataset-specific; validate before sizing | Unresolved price / entitlement | [Source](https://choose.dxfeed.com/stock-market-data/) |
| QuoteMedia | US licensed feed | Historical and live APIs | As selected in product | Product-specific quote | Endpoint/dataset-specific; validate before sizing | Unresolved price / entitlement | [Source](https://www.quotemedia.com/data-coverage) |
| Finage | US feed | Stock aggregates, live, tick/EOD, 10+ years advertised | As selected in product | Verify venue/consolidated volume and current package price | Endpoint/dataset-specific; validate before sizing | Unresolved price / entitlement | [Source](https://finage.co.uk/product/stocks) |
| EODData | US exchanges | EOD archives/API; distinct from EODHD | As selected in product | Current package quote and aggregation/adjustment basis | Endpoint/dataset-specific; validate before sizing | Unresolved price / entitlement | [Source](https://eoddata.com/products/api.aspx) |
| Finaeon / Global Financial Data | US and selected long series | Trial US history from 2019, selected deeper samples | As selected in product | OHLCV completeness, entitlement and quote unresolved | Endpoint/dataset-specific; validate before sizing | Unresolved price / entitlement | [Source](https://api.globalfinancialdata.com/) |
| IBKR / Saxo | Account-supported US instruments | Historical bars and live streams | As selected in product | Broker subscriptions/pacing and feed entitlements; see index | Endpoint/dataset-specific; validate before sizing | Unresolved price / entitlement | [Source](https://www.interactivebrokers.com/en/pricing/market-data-pricing.php?menu=B) |
| LSEG / ICE / FactSet / Bloomberg / Xignite | Contracted US market data | Enterprise historical and live products | As selected in product | Quote required for user model and delivery | Endpoint/dataset-specific; validate before sizing | Unresolved price / entitlement | [Source](https://professional.bloomberg.com/products/data/data-license) |

## 5. Payload and collection examples

- **Best evidenced free consolidated intraday route in this inventory:** Alpaca Basic historical SIP, excluding the most recent 15 minutes, at up to 10,000 bars/page. Confirm that the account has the advertised feed access. This can provide today's earlier minute bars before EOD.
- **Free EOD minute history:** Massive Basic advertises minute aggregates released EOD, so its daily availability and one-minute resolution are separate properties. A one-day liquid-stock query can fit in one request; a two-year minute archive requires several pages/date windows.
- **Alpaca payload example:** requesting AAPL and MSFT with `limit=10000` allows 10,000 points total, not 10,000 each. Continue pagination even if the first page contains only AAPL.
- **FMP free ceiling:** the current price endpoint matrix restricts Basic to 87 sample symbols, although the account permits 250 daily calls. Quota does not imply universe coverage.
- **Yahoo observed payloads:** one explicit AAPL daily query from January 2000 returned 6,782 bars. A 60-day five-minute query returned 4,637 bars. A one-month one-minute query failed with an eight-day-per-request message. A `range=max` daily request returned quarterly bars; verify the actual returned interval. See full test notes in the index.
- **Whole market:** a provider's market-day files/bulk endpoint is usually more efficient than one history call per stock. Free individual quotas and venue-only streams do not automatically cover a complete real-time all-US data service.

## 6. Evidence, caveats and selection notes

The paid ladder includes actual published entry plans and deeper tiers. It compares an annual-prepaid equivalent and monthly billing explicitly. Paid Alpha Vantage and other products without a verified current figure remain in section 4.

Marketstack's global EOD universe and US-only intraday products have different coverage. Tiingo's catalogue contains multiple security types. SimFin and Financial Datasets need endpoint-level entitlement checks before becoming acquisition choices. Finnhub's free quote quota does not override its Premium candle label.

Public SEC EDGAR data remains useful for fundamentals, with separate access limits. It does not supply stock-price bars. Community GitHub repositories built with yfinance or Stooq inherit upstream availability, adjustment and licensing constraints; a free repository is not an independent market-data licence.

See the [index](../ohlcv-data-sources.md) for the shared Yahoo tests, pricing conventions and source-selection checklist.
