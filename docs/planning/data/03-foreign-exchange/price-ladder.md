# Worldwide FX price ladder

Reviewed **19 December 2026**. Prices below are **data subscription prices**, not execution spreads, broker deposits, cloud hosting, taxes or exchange/benchmark redistribution fees. INR equivalents use the [same 18 December 2026 ECB FX snapshot as the OHLCV study](../../ohlcv-data-sources.md#price-conversion): USD 1 ≈ ₹92.3141 and GBP 1 ≈ ₹118.1295. The native price and billing period are authoritative. An annual plan's monthly equivalent requires full annual prepayment. Plans are sorted by the **least expensive evidenced billing option**, with monthly alternatives stated in the row. CurrencyBeacon Basic's USD100 annual price is calculated from its published USD10/month price and USD20 annual saving. Prices and entitlements can change, so recheck before buying.

The columns use the OHLCV comparison format. **Resolution** is the interval between observations; **freshness** is when the new value becomes available. A minute OHLC bar released only after the close has minute resolution and end-of-day freshness. FX reference rates, indicative conversion rates and executable venue quotes are different products. Symbols and rights require verification for the chosen pair and use case.

## Zero subscription cost

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and other conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BIS bilateral USD archive | 192 reporting areas; 184/199 project geographies; 82 daily area series | USD bilateral; daily for 82 areas, monthly/quarterly/annual for 192; pair-specific first date in evidence CSV | Bulk archive reviewed 17 Dec 2026; data updated weekly | No API-key quota established; portal selection export up to 4,500 series | Whole topic ZIP about 10.4 MB compressed / 450 MB CSV in this snapshot | Free export; attribution and BIS terms; low-frequency backcasts need regime notes | [BIS data](https://data.bis.org/topics/XRU) · [bulk](https://data.bis.org/static/bulk/WS_XRU_csv_flat.zip) |
| BIS effective-rate archive | 64 areas, trade-weighted currency baskets | Daily nominal for subset; monthly nominal/real; country/basket-specific history | Bulk archive reviewed 17 Dec 2026 | No API-key quota established | Whole topic ZIP about 6.7 MB compressed / 298 MB CSV here | Index, not pair rate; keep basket/base-year definition | [BIS EER](https://data.bis.org/topics/EER) · [bulk](https://data.bis.org/static/bulk/WS_EER_csv_flat.zip) |
| ECB EXR reference rates | EUR vs selected major currencies, including USD/INR/CNY/GBP/JPY/BRL; exact active list changes | Daily reference series, chiefly since euro launch in 1999; some series shorter | Around 16:00 CET on TARGET working days | No stable public per-day API cap published | Wildcard/multi-code API returns multiple currencies and dates; ZIP/XML history | Reference valuation, not executable quote; source terms and ECB attribution | [ECB rates](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html) · [API](https://data.ecb.europa.eu/help/api/data-examples) |
| National central banks / fixings | Domestic pair and benchmark lists; six detailed country pages | Usually daily; some have multiple daily bulletins or longer archives | Authority and calendar specific | Most have no published stable API quota | Table, CSV/Excel, SDMX or PDF by agency; BoE Excel max 250 series | Some public pages still require explicit benchmark/redisplay permission | [Country index](README.md) · [source catalogue](source-catalogue.md) |
| Frankfurter v2 public API | Sampled endpoint returned 161 fiat codes, 35 crypto and 4 metals; multiple source providers | Daily official/reference observations, provider-specific first dates; API metadata includes dates back to 1948 | Updates during day as source banks publish; not a streaming spot quote | No monthly/daily cap; abuse throttling, numerical throttle unpublished | One request for all quote currencies or a date range; NDJSON for large responses | No key; commercial API use stated, but underlying provider terms apply; blended by default | [API](https://frankfurter.dev/) · [provider list](https://api.frankfurter.dev/v2/providers) |
| ExchangeRate-API open endpoint | Supported fiat pairs; base chosen in URL | Latest daily snapshot; no historical endpoint on open route | Once per day | No key; rate limited, hourly polling described as safe | One base currency and all supported targets per response | Attribution required; caching allowed; redistribution prohibited | [Open API terms](https://www.exchangerate-api.com/docs/free) |
| ExchangeRate-API keyed Free | Supported fiat pairs | Current snapshot only: provider history documentation says paid only | Once per day | 1,500 requests/month | One base and all supported targets per call | No payment card; pricing page appears to label history generally, but historical endpoint explicitly requires paid plan | [Plans](https://www.exchangerate-api.com/) · [history entitlement](https://www.exchangerate-api.com/docs/historical-data-requests) |
| Fawaz Ahmed exchange-api | 200+ fiat/crypto/metal codes advertised; pair/code availability date dependent | Daily snapshots; npm date-version archive starts 2024-03-02 per migration research | Daily publication | No advertised request quota; CDN fair-use limits still apply | One base currency to all others per dated JSON file | Keyless CDN/community source; verify data rights and dates before product use | [Repository](https://github.com/fawazahmed0/exchange-api) |
| CurrencyFreaks Open Rates | Major currency subset; marketing currently says 170 codes | Daily reference/history, per-currency start varies | Daily | No monthly quota; IP abuse throttling, exact cap unpublished | Open date/base route; full all-code payload cap to check | Keyless, personal/noncommercial; separate from keyed Free | [Open rates](https://www.currencyfreaks.com/) · [history](https://currencyfreaks.com/historical-exchange-rates-api) |
| CurrencyFreaks Developer | USD-base currency set; precise fiat list check | Latest only; history begins on paid Starter | 24-hour refresh | 1,000 requests/month; no hourly/daily throttle advertised | All quoted currencies against USD per call | Key required; free plan usage rights need confirmation | [Pricing](https://www.currencyfreaks.com/pricing) |
| Open Exchange Rates Free | Over 200 advertised currency codes; USD base fixed | Daily historical snapshots back to 1999 | Hourly latest updates | 1,000 requests/month | One date or latest USD-base all-currency snapshot; one call per historical date | Free plan for evaluation/small projects; external product rights verify | [Plans](https://openexchangerates.org/signup/) · [request accounting](https://support.openexchangerates.org/article/69-plans-pricing-guide) |
| CurrencyBeacon Free | Supported currency list; USD base fixed on free tier | Latest and historical; earliest date and per-pair list not established | Hourly latest refresh | 5,000 requests/month shared with MCP | One base snapshot/date; no free timeseries or base switching | HTTPS and commercial use advertised; history response cap verify | [Pricing](https://api.currencybeacon.com/pricing) |
| CurrencyAPI.net Free | Provider currency list; fixed base on Free | Latest rate only; no historical access on Free | 60-minute refresh | 500 requests/month; 10/min | One base snapshot; exact currency count and response cap verify | Key required; personal use only | [Pricing](https://currencyapi.net/pricing/) |
| currencyapi Free | 171 fiat currencies advertised | Daily history since 1999; free has no range endpoint | Daily latest | 300 requests/month; 10/min | One base/date to all targets; exact hard response cap unpublished | Private/testing use, commercial use paid | [Pricing](https://currencyapi.com/pricing/) |
| fxapi Free | 190+ codes including non-fiat; all bases | Daily history since 1999; one date/call | Daily latest | 300 requests/month; 10/min | All currencies on a date in one call; historical multi-date counts per date | Testing/personal use; commercial rights on paid plan | [Pricing](https://fxapi.com/pricing/) |
| Freecurrencyapi | 33 named major currencies, any base | Daily history since 1999-01-01 | Daily latest | 1,000 requests/month; 10/min | One base/date to other 32; no bulk range endpoint | Hobby/personal; commercial requires currencyapi plan | [Product and limits](https://freecurrencyapi.com/) |
| FloatRates free feed | Currency-by-base XML lists; exact universe verify | Current snapshot only | Every 12 hours | No published stable quota | One base-currency XML feed | No-key; source terms and retention rights verify | [Feed list](https://www.floatrates.com/feeds.html) |
| Alpha Vantage Free | FX_DAILY / FX_WEEKLY / FX_MONTHLY for documented pairs | Daily OHLC, compact latest 100 points; full-history access is endpoint/plan dependent | FX_DAILY documentation says updated realtime; interval entitlement verify | 25 API calls/day | One pair per time-series request; compact = 100 bars | Key required; FX_INTRADAY is marked Premium | [FX docs](https://www.alphavantage.co/documentation/) · [free quota](https://www.alphavantage.co/premium/) |
| Massive Currencies Basic | All advertised forex tickers; verify local/exotic pair inventory | Minute and daily quote-derived OHLC; rolling two-year history | Minute bars available after end of day; no free live quotes | 5 API calls/minute | One pair custom bars; max 50,000 base aggregates, not always 50,000 returned bars; daily grouped market file | Individual use; commercial licence separate; bar volume is quote activity | [Plans](https://massive.com/pricing?product=currencies) · [bar limit](https://massive.com/docs/rest/forex/aggregates/custom-bars) |
| Twelve Data Basic | Real-time forex for supported pairs; verify list | 1-minute+ time series; per-pair oldest date unknown; max 5,000 points/call | Live forex advertised, actual venue/source latency verify | 8 credits/min, 800 credits/day, 8 trial WS credits | Up to 5,000 time-series points; 1 API credit per pair | Free personal/testing/internal non-display; public product needs business rights | [Plans](https://twelvedata.com/pricing) · [credit rules](https://support.twelvedata.com/en/articles/5615854-credits) |
| EODHD Free | Limited eligible FX symbols; exact free symbol universe verify | EOD trial history limited to one year; no inference of full FX market | EOD; current entitlement test needed | 20 call credits/day | One pair history/request; intraday costs 5 credits but plan access limited | Sandbox/testing, no full-market promise | [Plan limits](https://eodhd.com/help/plans) · [call costs](https://eodhd.com/financial-apis/api-limits) |
| Yahoo Finance via yfinance | FX tickers such as INR=X; pair list undocumented | Daily OHLC as returned; intraday minute data limited to recent window, library warns within 60 days | Intraday indicative feed; exact delay/quality pair-specific | No published stable unofficial quota | Underlying chart request per symbol; multi-ticker library fan-out | Research/personal-use context; unofficial endpoint, no product entitlement | [Library behavior](https://github.com/ranaroussi/yfinance/blob/main/yfinance/scrapers/history.py) |
| FXCM public candle archive | Advertised 17 currency set / selected pairs | M1/H1/D1 CSV.GZ by pair/week or year; 2009+ broader provider history, public sample dates vary | Weekly update advertised; public GitHub sample itself lists 2017–2020, so verify recent file | No authenticated API quota for public files; download pacing unspecified | One pair/week compressed file for minute/hour; one pair/year for daily | Personal use and FXCM EULA; indicative prices; no live feed | [Public repository](https://github.com/fxcm/MarketData) · [provider description](https://www.fxcm.com/pro/market-data/fx-price-feed/) |
| Dukascopy historical export | Supported broker FX pairs, exact pair list verify | Tick through monthly export; pair-specific first date | Historical export, no live entitlement inferred | Manual tool/JForex API pacing unpublished | Selected pair, interval and period/export file | Free broker data for analysis; external redistribution rights verify | [Historical export](https://www.dukascopy.com/swiss/english/marketwatch/historical/) · [JForex history](https://wiki.dukascopy.com/en/development/strategy-api/historical-data/overview-historical-data/) |
| HistData free downloads | 66 advertised FX crosses | M1 bid OHLC and tick bid/ask; pair-specific starts, EUR/USD May 2000 | Monthly downloadable files; latest month/publication lag verify | No public API quota, manual downloads | One pair/year/month ZIP | No consolidated FX volume; EST timestamps without daylight-saving adjustment; no warranty | [Pair list](https://www.histdata.com/download-free-forex-data/) · [FAQ](https://www.histdata.com/f-a-q/) |
| TrueFX free tick archive | Free historical pairs; exact current list verify | Tick-by-tick historic CSV by available pair/period | Archive updates, exact delay verify | Registration and download limits unresolved | Per-pair historical file | Quote source and redistribution terms require checking | [Free downloads](https://www.truefx.com/truefx-historical-downloads-2/) |
| OANDA v20 trading API | Tradeable account pairs, jurisdiction dependent | Candles from 2005 advertised; configurable from 5-second bars upward | Live account stream; demo prices for practice | Connection/account limits; exact rate ceiling verify | Up to 5,000 candles per pair/request | Broker/demo account and API licence; not an independent redisplay licence | [API intro](https://developer.oanda.com/rest-live-v20/introduction/) · [candles](https://developer.oanda.com/rest-live-v20/pricing-ep/) |
| IBKR FX via funded account | Broker-tradeable FX contracts | Historical midpoint/bid/ask bars and up to 1,000 ticks per historical-tick request | Account-entitled streaming/live; quote venue is broker-specific | 100 live market-data lines default; history pacing applies | One contract/bar request; up to 1,000 ticks/request | No incremental FX subscription cited; account funding/API conditions, no general redistribution right | [Subscription FAQ](https://www.interactivebrokers.com/docs/third-party-integrations/general-third-party-frequently-asked-questions) · [pacing](https://www.interactivebrokers.com/campus/?p=260244) |

### What the ₹0 options actually buy

For **long official history**, start with the BIS full archive and the domestic source. For **daily worldwide reference conversion**, use a source-attributed official/Frankfurter rate with caching and record its publication time. For **minute backtests**, Massive Basic supplies EOD-released minute bars, while HistData/FXCM/Dukascopy provide broker/quote archives with different rights. For **live exploratory monitoring**, Twelve Data Basic and broker practice accounts are candidates; neither grants public redistribution. A one-minute vendor refresh is not equivalent to a venue's full tick stream.

## Paid price points, ascending

Advertised monthly prices and supported annual discounts only. A plan can increase call volume without improving freshness or adding bid/ask. The maximum payload is specific to the endpoint; “all currencies” means a snapshot, not all historical dates in one request.

### 1. Approximately ₹769.21/month — fxapi Basic annual

Published price **USD 99.99/year**. Full annual prepayment is required.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| fxapi Basic annual | 190+ supported codes; any base | Daily history since 1999; no bulk range | Hourly | 15,000 requests/month; no minute cap | All quoted currencies/date; multi-date history billed per date | USD99.99/year prepaid; monthly USD9.99; commercial-use terms check | [Pricing](https://fxapi.com/pricing/) |

### 2. Approximately ₹769.28/month — CurrencyBeacon Basic annual

Published price **USD 100.00/year**. Full annual prepayment is required.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CurrencyBeacon Basic annual | Provider-supported currencies; USD base until Startup | Historical date queries; pair history unresolved | 15-minute latest | 50,000 requests/month | One base/date snapshot; no timeseries | USD100/year prepaid, calculated from USD10/month less published USD20 annual saving; commercial use advertised | [Pricing](https://api.currencybeacon.com/pricing) |

### 3. Approximately ₹769.28/month — ExchangeRate-API Pro annual

Published price **USD 100.00/year**. Full annual prepayment is required.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ExchangeRate-API Pro annual | Full supported currency list | Daily historical; 1990–2020 only 35 currencies, 2021+ full list | Hourly latest | 30,000 requests/month | One base/date to all quote currencies | USD100/year prepaid; monthly USD10; indicative mid, no settlement rate | [Plans](https://www.exchangerate-api.com/) · [history](https://www.exchangerate-api.com/docs/historical-data-requests) |

### 4. Approximately ₹922.22/month — CurrencyAPI.net Essential monthly

Published price **USD 9.99/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CurrencyAPI.net Essential monthly | Provider-supported currencies; base switching | Latest and historical single dates; per-currency start unverified | 60-minute refresh | 20,000 requests/month; no per-minute cap advertised | One base/date snapshot; no timeframe endpoint | USD9.99/month; annual saving advertised, annual checkout price not assigned; commercial use | [Pricing](https://currencyapi.net/pricing/) |

### 5. Approximately ₹922.22/month — CurrencyFreaks Starter monthly

Published price **USD 9.99/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CurrencyFreaks Starter monthly | 1000+ total codes incl crypto/metals; fiat pair inventory verify | Daily history, major fiat as early as 1984 | Hourly latest | 15,000 requests/month | One date/base all rates; timeseries only higher tier | USD9.99/month; annual discount advertised but exact checkout price not assigned | [Pricing](https://www.currencyfreaks.com/pricing) · [history](https://currencyfreaks.com/historical-exchange-rates-api) |

### 6. Approximately ₹923.14/month — Open Exchange Rates Developer annual

Published price **USD 120.00/year**. Full annual prepayment is required.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Open Exchange Rates Developer annual | 195+ / 200+ advertised codes; any base | Daily history back to 1999 | Hourly | 10,000 requests/month | One date/base all currencies; no plan timeseries | USD120/year prepaid; monthly USD12 | [Pricing](https://openexchangerates.org/signup/) · [request accounting](https://support.openexchangerates.org/article/69-plans-pricing-guide) |

### 7. Approximately ₹999.30/month — currencyapi Small annual

Published price **USD 129.90/year**. Full annual prepayment is required.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| currencyapi Small annual | 171 fiat advertised; any base | Daily history since 1999 | Hourly | 15,000 requests/month, no per-minute cap | One base/date all rates; no range endpoint | USD129.90/year prepaid; monthly USD12.99; commercial use | [Pricing](https://currencyapi.com/pricing/) |

### 8. Approximately ₹1,383.79/month — APILayer Basic family: exchangerate.host / Currencylayer / Fixer

Published price **USD 14.99/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| APILayer Basic family: exchangerate.host / Currencylayer / Fixer | Approximately 168–170 codes, product-dependent | Historical single-date requests; product-specific base | Hourly | 10,000 requests/month | One source/date all currencies; bulk range reserved higher tier | Monthly USD14.99, commercial use; APILayer sibling products share a pricing pattern, verify endpoint terms separately | [Exchangerate.host](https://exchangerate.host/pricing/) · [Currencylayer](https://docs.apilayer.com/currencylayer/docs/authentication-and-setup) |

### 9. Approximately ₹1,530.88/month — EODHD EOD Historical annual

Published price **USD 199.00/year**. Full annual prepayment is required.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EODHD EOD Historical annual | Supported FX instruments and symbols | Daily OHLC, full pair-specific historical archive | EOD | 100,000 call credits/day; 1,000 requests/min | One pair/date range costs 1 call; bulk exchange-day 100 | USD199/year prepaid; monthly USD19.99; personal plan; product licence separate | [Plans](https://eodhd.com/pricing) · [limits](https://eodhd.com/financial-apis/api-limits) |

### 10. Approximately ₹2,215.54/month — Twelve Data Grow 55 annual

Published price **USD 288.00/year**. Full annual prepayment is required.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Twelve Data Grow 55 annual | Supported forex plus other markets | 1m+ bars; pair-specific earliest date unresolved | Real-time forex advertised | 55 API credits/min; no daily cap; 8 trial WS | 5,000 points/time_series; 1 credit/pair | USD288/year prepaid; monthly USD29; individual/internal only | [Pricing](https://twelvedata.com/pricing) · [history](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |

### 11. Approximately ₹2,307.08/month — EODHD EOD+Intraday annual

Published price **USD 299.90/year**. Full annual prepayment is required.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EODHD EOD+Intraday annual | Supported FX pairs; check instrument list | 1m FX data advertised since 2009; 5m/1h since Oct 2020; pair-specific history verify | Intraday bars finalized about 2–3 hours after market close; live endpoint is separate | 100,000 credits/day; 1,000 requests/min; intraday costs 5 | One pair/window; maximum requested span 120d at 1m, 600d at 5m, 7,200d at 1h; chunk older history | USD299.90/year prepaid; monthly USD29.99; personal use | [Plans](https://eodhd.com/pricing) · [intraday](https://eodhd.com/financial-apis/intraday-historical-data-api) |

### 12. Approximately ₹2,307.08/month — currencyapi Pro annual

Published price **USD 299.90/year**. Full annual prepayment is required.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| currencyapi Pro annual | 171 fiat advertised; any base | Daily history since 1999; range endpoint adds intraday time windows | 15-minute latest | 100,000 requests/month | Range max 6 hours/request, last 7 days for intraday per product page; confirm dates/format | USD299.90/year prepaid; monthly USD29.99; commercial use | [Pricing](https://currencyapi.com/pricing/) · [forex product](https://currencyapi.com/products/forex-api/) |

### 13. Approximately ₹2,307.85/month — ExchangeRate-API Business annual

Published price **USD 300.00/year**. Full annual prepayment is required.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ExchangeRate-API Business annual | Supported fiat list | Daily history: 35 currencies in 1990–2020, all supported from 2021 | 5-minute latest | 125,000 requests/month | One base/date all rates; no minute bars | USD300/year prepaid; monthly USD30 | [Plans](https://www.exchangerate-api.com/) · [history](https://www.exchangerate-api.com/docs/historical-data-requests) |

### 14. Approximately ₹2,692.42/month — fxapi Professional annual

Published price **USD 349.99/year**. Full annual prepayment is required.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| fxapi Professional annual | 190+ codes | Daily history since 1999; range and OHLC endpoints | 60-second latest | 600,000 requests/month | Daily range up to 366 days/request; OHLC endpoint coverage/interval verify | USD349.99/year prepaid; monthly USD34.99; no bid/ask | [Pricing](https://fxapi.com/pricing/) · [product](https://fxapi.com/) |

### 15. Approximately ₹3,230.07/month — CurrencyAPI.net StartUp monthly

Published price **USD 34.99/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CurrencyAPI.net StartUp monthly | Provider-supported currencies; base switching | Historical daily and timeframe endpoint; first date and range cap unverified | 60-second refresh | 125,000 requests/month; no per-minute cap advertised | One base/date or timeframe query; hard row cap unverified | USD34.99/month; annual saving advertised, annual checkout price not assigned; commercial use | [Pricing](https://currencyapi.net/pricing/) |

### 16. Approximately ₹3,615.64/month — Open Exchange Rates Enterprise annual

Published price **USD 470.00/year**. Full annual prepayment is required.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Open Exchange Rates Enterprise annual | Supported currencies, any base | Daily history since 1999; timeseries enabled | 30-minute latest | 100,000 requests/month | Timeseries counts one request per returned day, not one for entire range | USD470/year prepaid; monthly USD47 | [Plans](https://openexchangerates.org/signup/) · [request accounting](https://support.openexchangerates.org/article/69-plans-pricing-guide) |

### 17. Approximately ₹4,523.39/month — Massive Currencies Starter monthly

Published price **USD 49.00/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Massive Currencies Starter monthly | All advertised forex pairs; list test per pair | Minute/second quote-derived bars and quote history from 2009-09-25 where available | Real-time quotes, snapshot and WebSocket | Advertised unlimited API calls; concurrency/fair use verify | One pair, max 50,000 base aggregates; flat files for bulk | USD49/month; annual 20% discount advertised; individual use, business licence separate | [Plans](https://massive.com/pricing?product=currencies) · [bars](https://massive.com/docs/rest/forex/aggregates/custom-bars) |

### 18. Approximately ₹4,614.78/month — CurrencyFreaks Growth monthly

Published price **USD 49.99/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CurrencyFreaks Growth monthly | Provider-supported pair list | Daily history; historical ranges per currency | 10-minute latest | 150,000 requests/month | One base/date all currencies; timeseries not included | USD49.99/month; annual two months free advertised | [Pricing](https://www.currencyfreaks.com/pricing) |

### 19. Approximately ₹5,384.22/month — currencyapi Medium annual

Published price **USD 699.90/year**. Full annual prepayment is required.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| currencyapi Medium annual | 171 fiat advertised | Daily history since 1999, recent intraday range | 60-second latest | 600,000 requests/month | One base all rates; intraday range window per endpoint | USD699.90/year prepaid; monthly USD69.99; commercial use | [Pricing](https://currencyapi.com/pricing/) |

### 20. Approximately ₹5,537.92/month — APILayer Professional family

Published price **USD 59.99/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| APILayer Professional family | Product-specific 168–170 codes | Historical single-date; timeframe on selected products | 10-minute latest | 100,000 requests/month | One date/base all rates; range entitlement differs by product | USD59.99/month; commercial use | [Exchangerate.host](https://exchangerate.host/pricing/) · [Currencylayer](https://docs.apilayer.com/currencylayer/docs/authentication-and-setup) |

### 21. Approximately ₹6,922.63/month — CurrencyAPI.net Professional monthly

Published price **USD 74.99/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CurrencyAPI.net Professional monthly | Provider-supported currencies; base switching | Historical daily, timeframe and OHLC endpoints; pair-specific history unverified | 60-second refresh | 10,000,000 requests/month; no per-minute cap advertised | OHLC/timeframe hard row caps unverified | USD74.99/month; annual saving advertised, annual checkout price not assigned; commercial use | [Pricing](https://currencyapi.net/pricing/) |

### 22. Approximately ₹6,922.63/month — fxapi Enterprise monthly

Published price **USD 74.99/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| fxapi Enterprise monthly | 190+ codes | Daily history, OHLC/range on supported pairs | 60-second latest | 1,700,000 requests/month | Range/ohlc limits as Professional | USD74.99/month; annual USD749.99; includes SLA | [Pricing](https://fxapi.com/pricing/) |

### 23. Approximately ₹7,462.06/month — Open Exchange Rates Unlimited annual

Published price **USD 970.00/year**. Full annual prepayment is required.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Open Exchange Rates Unlimited annual | Supported currencies | Daily history since 1999; intraday history is VIP quote | 5-minute latest | Unlimited API requests advertised | One base snapshot; timeseries counts by days but no monthly cap | USD970/year prepaid; monthly USD97; VIP 1-second/bid-ask/OHLC quoted separately | [Plans](https://openexchangerates.org/signup/) · [VIP](https://support.openexchangerates.org/article/69-plans-pricing-guide) |

### 24. Approximately ₹9,139.10/month — CurrencyBeacon Startup monthly

Published price **USD 99.00/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CurrencyBeacon Startup monthly | Supported pairs, any base | Historical and timeseries | 60-second latest | 500,000 requests/month | Range/payload cap not published | USD99/month; commercial use advertised | [Pricing](https://api.currencybeacon.com/pricing) |

### 25. Approximately ₹9,139.10/month — Twelve Data Pro 610 monthly

Published price **USD 99.00/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Twelve Data Pro 610 monthly | Supported forex pairs; check source | 1m+ history, endpoint max 5,000 points | Real-time forex; 500 WS credits | 610 API credits/min; no daily cap | 5,000 points and 1 credit per pair on basic time_series | USD99/month; individual/internal only; business display requires separate plan | [Pricing](https://twelvedata.com/pricing) |

### 26. Approximately ₹9,230.49/month — APILayer Business family

Published price **USD 99.99/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| APILayer Business family | Product-specific codes | Historical and range endpoint on selected products | 60-second latest | 500,000 requests/month | Range caps product-specific | USD99.99/month; commercial use | [Exchangerate.host](https://exchangerate.host/pricing/) · [Currencylayer](https://docs.apilayer.com/currencylayer/docs/authentication-and-setup) |

### 27. Approximately ₹9,230.49/month — CurrencyFreaks Professional monthly

Published price **USD 99.99/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CurrencyFreaks Professional monthly | Provider-supported pair list | Historical daily and time series | 60-second latest | 550,000 requests/month | Date range per timeseries endpoint; exact hard max verify | USD99.99/month; commercial use | [Pricing](https://www.currencyfreaks.com/pricing) |

### 28. Approximately ₹11,908.52/month — currencyapi Large monthly

Published price **USD 129.00/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| currencyapi Large monthly | 171 fiat advertised | Same source/interval as Medium | 60-second latest | 1,700,000 requests/month | Range cap per endpoint | USD129/month; commercial use | [Pricing](https://currencyapi.com/pricing/) |

### 29. Approximately ₹18,370.51/month — currencyapi Business monthly

Published price **USD 199.00/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| currencyapi Business monthly | 171 fiat advertised | Same source/interval as Medium | 60-second latest | 3,000,000 requests/month | Range cap per endpoint | USD199/month; commercial use | [Pricing](https://currencyapi.com/pricing/) |

### 30. Approximately ₹41,541.35/month — OANDA FX Data Services Lite monthly

Published price **USD 450.00/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OANDA FX Data Services Lite monthly | 200+ currencies/38,000+ pairs advertised across service | Daily averages and historical reference/fixing rates; plan-specific span confirm | Plan-specific; 3–5-second spot belongs to higher entitlements | 100,000 quotes/month listed for Lite | API query returns selected base/quotes/period; hard cap verify | USD450/month; business product, plan-feature check before purchase | [Plan matrix](https://www.oanda.com/foreign-exchange-data-services/en/exchange-rates-api/api-plans/) |

### 31. Approximately ₹46,064.74/month — Twelve Data Venture business monthly

Published price **USD 499.00/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Twelve Data Venture business monthly | Business contract markets and forex entitlements must be confirmed | Minute and live FX subject to business agreement | Real-time advertised; exact licence scope obtain | API/WS credits by selected business plan, unresolved here | Per endpoint max 5,000 time-series points | Starting USD499/month per 2026 announcement; external display entitlement requires contract confirmation | [Business plan announcement](https://twelvedata.com/news/march-2026-updates) |

### 32. Approximately ₹55,296.15/month — CurrencyBeacon Professional monthly

Published price **USD 599.00/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CurrencyBeacon Professional monthly | Supported pairs; exact list check | Historical and timeseries | Real-time updates advertised without exact interval | 2,000,000 requests/month | One base/date or timeseries; cap verify | USD599/month; business product and SLA | [Pricing](https://api.currencybeacon.com/pricing) |

### 33. Approximately ₹70,759.57/month — TraderMade FX & Crypto business monthly

Published price **GBP 599.00/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TraderMade FX & Crypto business monthly | All advertised FX pairs | Live tick, minute timeseries and historical tick | Streaming tick | Quota/stream concurrency to quote | REST, WebSocket and historical files; response caps quote | GBP599/month; business use, display rights should be specified | [Pricing](https://www.tradermade.com/pricing) |

### 34. Approximately ₹77,543.84/month — OANDA FX Data Services Premium monthly

Published price **USD 840.00/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OANDA FX Data Services Premium monthly | Service 200+ currencies, plan-specific pair list | Daily and intraday features by plan; verify matrix | Plan-specific | Advertised unlimited quotes in upper tier; confirm exact Premium entitlement | Historical/range API response caps verify | USD840/month; API business contract | [Plans](https://www.oanda.com/foreign-exchange-data-services/en/exchange-rates-api/api-plans/) |

### 35. Approximately ₹107,084.36/month — OANDA FX Data Services Premium plus monthly

Published price **USD 1,160.00/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OANDA FX Data Services Premium plus monthly | Service 200+ currencies, plan-specific pair list | Spot/forward/intraday features by plan; verify matrix | 3–5-second spot listed among service features | Advertised unlimited quotes in upper tier; exact cap verify | API/stream payload and pair rights confirm | USD1,160/month; API business contract | [Plans](https://www.oanda.com/foreign-exchange-data-services/en/exchange-rates-api/api-plans/) |

### 36. Approximately ₹155,087.69/month — OANDA FX Data Services Premium + Crypto monthly

Published price **USD 1,680.00/month**.

| Vendor / plan | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OANDA FX Data Services Premium + Crypto monthly | FX plus crypto service | Plan-specific FX history and streaming | Plan-specific high-frequency spot | Upper-tier quote limit verify | Payload and stream limit verify | USD1,680/month; business contract | [Plans](https://www.oanda.com/foreign-exchange-data-services/en/exchange-rates-api/api-plans/) |

## Quote-based and venue-specific routes

| Supplier / route | What can improve | Cost and entitlement still required |
| --- | --- | --- |
| [LSEG WMR FX Benchmarks](https://www.lseg.com/en/ftse-russell/benchmarks/wmr-fx-benchmarks) | Licensed 4 p.m. London and other spot/forward/NDF fixings across 150+ currencies | Quote the benchmark, historical archive, client display, derived values and redistribution separately. |
| [ICE OTC FX](https://developer.ice.com/fixed-income-data-services/catalog/ice-otc-data-services-foreign-exchange-fx) | 3,200+ spot and 7,500+ forward/NDF rates, many contributed sources and high-frequency updates | Request coverage, latency, source attribution, history and feed/non-display rights. |
| [Cboe FX](https://www.cboe.com/market_data_services/global/fx/) | Venue-specific bid/ask, historical trades/quotes, ITCH stream and 50 ms FIX snapshots | Quote direct or distributor delivery; one venue is not consolidated global FX. |
| [CFETS market data](https://www.chinamoney.com.cn/english/svcmds/) | Licensed Chinese interbank FX quotes, transaction and benchmark data | Written permission required for use/derivation/redistribution; no public universal subscription price. |
| [OANDA FX Data Services](https://www.oanda.com/foreign-exchange-data-services/en/exchange-rates-api/) / [TraderMade enterprise](https://www.tradermade.com/pricing) | Additional bid/ask, streaming, forward and enterprise history | Public base subscription is above; redistribution, venue breadth, custom update rate and SLA need quote. |
| [FBIL](https://www.fbil.org.in/) | USD/INR benchmark, derived crosses, forward-premia and FX volatility benchmarks | Published legacy fee notices depend on use class; request the current licence and API/SFTP terms before using rates in a product. |
| Bloomberg, LSEG Workspace, Xe Currency Data, Xignite, Barchart, Morningstar and other distributors | Normalized enterprise delivery or additional venue/benchmark rights | No comparable public FX-only price/pair/row allowance verified in this pass; do not assign an invented bracket. |

A broker account, no-key API or terminal subscription does **not** establish permission to republish historical rates in Investor. For a user-facing product, confirm public display, derived values, permanent storage, redistribution, non-display processing and number of users. [Source catalogue](source-catalogue.md) explains the contractual questions and available acquisition methods.
