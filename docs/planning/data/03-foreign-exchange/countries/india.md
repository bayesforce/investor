# India — foreign exchange data

Reviewed **19 December 2026**. Geography key **IND**; ISO-2/BIS candidate area **IN**. Current snapshot currency code(s): **INR**. This is a currency crosswalk, not a claim that every currency pair trades in this country or that the code applied throughout its history.

## 1. Currency and evidence

The main local benchmark is the FBIL USD/INR reference rate. RBI published its predecessor through 9 July 2018. FBIL also publishes EUR/INR, GBP/INR and JPY/INR; AED/INR and IDR/INR began in January 2026, and RUB/INR in September 2026. A benchmark fixing is not a continuous spot stream.

## 2. Zero subscription cost

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BIS bilateral USD rates | BIS area IN; current code(s) INR; check any older currency regime | Frequencies in area: D, M, Q, A. Daily: INR 1973-01-02–2026-12-15 (14,010 observations). Monthly average: INR 1957-01–2026-11 | Public bulk file reviewed 17 Dec 2026; weekly dataset update | No public API key or stable day quota established | One complete topic ZIP (10.4 MB compressed in sample); SDMX filtered requests | Free historical/statistical use under BIS terms; no minute prices | [Area series](../evidence/bis-bilateral-series.csv) · [BIS](https://data.bis.org/topics/XRU) |
| BIS effective exchange-rate index | Area IN; trade-weighted basket, not a bilateral pair | D, M; daily N/B 1996-04-11–2026-12-15 | Public bulk reviewed 17 Dec 2026 | No numeric API quota published | Whole-topic ZIP, 6.7 MB compressed in sample | Preserve nominal/real and broad/narrow basket | [Series](../evidence/bis-effective-series.csv) · [BIS EER](https://data.bis.org/topics/EER) |
| Frankfurter v2 | INR present in sampled fiat currency catalogue | Daily reference-rate metadata start dates: INR: 1973-01-02; actual pair start may be later | Official source releases during day; no continuous FX stream | No monthly/daily cap; abuse throttle unspecified | One base/date or period to all selected quotes; NDJSON supported | Free API; underlying provider rights and pegged/derived-rate attribution matter | [API](https://frankfurter.dev/) · [currency list](https://api.frankfurter.dev/v2/currencies) |
| RBI Reference Rate Archive | USD/INR, EUR/INR, GBP/INR, JPY/INR; selected other archive choices | Daily fixings; historical RBI period through 9 Jul 2018 | Published on Mumbai business days in its operating period | No published stable API quota | Spreadsheet export by currency/date range | Legacy source; check current reuse terms and quote conventions | [RBI archive](https://www.rbi.org.in/scripts/ReferenceRateArchive.aspx) · [handoff](https://www.rbi.org.in/commonman/english/scripts/PressReleases.aspx?Id=3111) |
| FBIL reference rates | USD/INR and major derived crosses; newer AED/IDR/RUB | Daily benchmark fixes from 10 Jul 2018; longer archive/export rights verify | Mumbai business-day publication; time per benchmark | Public-page quota unpublished | Public table and 3/6/12-month trend downloads; full archive/API may need registration | Benchmark use and redistribution fees depend on use class; request current licence | [FBIL](https://www.fbil.org.in/) · [2026 newsletter](https://www.fbil.org.in/uploads/Newsletter_for_the_month_of_November_2026_1_53864e1ec6.pdf) |
| ECB EUR reference rate | EUR/INR in selected six-market comparison; list/dates verify | Daily reference series; start varies by code, generally 1999 onward | Around 16:00 CET on TARGET workdays | No published stable public quota | Multi-currency/multi-date SDMX CSV request | Reference for information, not an executable quote | [ECB rates](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html) · [API](https://data.ecb.europa.eu/help/api/data-examples) |

### Free minute and tick candidates

For **USD/INR**, [Massive Basic](../price-ladder.md#zero-subscription-cost) offers minute bars released after the trading day under a two-year window and 5 requests/minute. [Twelve Data Basic](../price-ladder.md#zero-subscription-cost) advertises live forex and 800 free credits/day. [Dukascopy](https://www.dukascopy.com/swiss/english/marketwatch/historical/), [HistData](https://www.histdata.com/download-free-forex-data/), [FXCM](https://github.com/fxcm/MarketData) and [TrueFX](https://www.truefx.com/truefx-historical-downloads-2/) offer selected broker/quote archives. Check exact USD/INR availability, oldest day, quote side and licence before selecting any as a product feed.

## 3. Paid price points

These are selected **worldwide plan prices** relevant to the proposed pair. Their public plan pages do not prove this pair is included in the authenticated entitlement. The [complete ascending ladder](../price-ladder.md#paid-price-points-ascending) covers the other vendors and billing options. Currency conversion uses the [OHLCV FX snapshot](../../../ohlcv-data-sources.md#price-conversion).

### 3.1. Approximately ₹769.21/month

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| fxapi Basic annual | USD/INR to verify in vendor symbol inventory; 190+ supported codes; any base | Daily history since 1999; no bulk range | Hourly | 15,000 requests/month; no minute cap | All quoted currencies/date; multi-date history billed per date | USD99.99/year prepaid; monthly USD9.99; commercial-use terms check | [Pricing](https://fxapi.com/pricing/) |

### 3.2. Approximately ₹769.28/month

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ExchangeRate-API Pro annual | USD/INR to verify in vendor symbol inventory; Full supported currency list | Daily historical; 1990–2020 only 35 currencies, 2021+ full list | Hourly latest | 30,000 requests/month | One base/date to all quote currencies | USD100/year prepaid; monthly USD10; indicative mid, no settlement rate | [Plans](https://www.exchangerate-api.com/) · [history](https://www.exchangerate-api.com/docs/historical-data-requests) |
| CurrencyBeacon Basic annual | USD/INR to verify in vendor symbol inventory; Provider-supported currencies; USD base until Startup | Historical date queries; pair history unresolved | 15-minute latest | 50,000 requests/month | One base/date snapshot; no timeseries | USD100/year prepaid, calculated from USD10/month less published USD20 annual saving; commercial use advertised | [Pricing](https://api.currencybeacon.com/pricing) |

### 3.3. Approximately ₹923.14/month

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Open Exchange Rates Developer annual | USD/INR to verify in vendor symbol inventory; 195+ / 200+ advertised codes; any base | Daily history back to 1999 | Hourly | 10,000 requests/month | One date/base all currencies; no plan timeseries | USD120/year prepaid; monthly USD12 | [Pricing](https://openexchangerates.org/signup/) · [request accounting](https://support.openexchangerates.org/article/69-plans-pricing-guide) |

### 3.4. Approximately ₹1,530.88/month

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EODHD EOD Historical annual | USD/INR to verify in vendor symbol inventory; Supported FX instruments and symbols | Daily OHLC, full pair-specific historical archive | EOD | 100,000 call credits/day; 1,000 requests/min | One pair/date range costs 1 call; bulk exchange-day 100 | USD199/year prepaid; monthly USD19.99; personal plan; product licence separate | [Plans](https://eodhd.com/pricing) · [limits](https://eodhd.com/financial-apis/api-limits) |

### 3.5. Approximately ₹2,215.54/month

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Twelve Data Grow 55 annual | USD/INR to verify in vendor symbol inventory; Supported forex plus other markets | 1m+ bars; pair-specific earliest date unresolved | Real-time forex advertised | 55 API credits/min; no daily cap; 8 trial WS | 5,000 points/time_series; 1 credit/pair | USD288/year prepaid; monthly USD29; individual/internal only | [Pricing](https://twelvedata.com/pricing) · [history](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |

### 3.6. Approximately ₹2,307.08/month

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EODHD EOD+Intraday annual | USD/INR to verify in vendor symbol inventory; Supported FX pairs; check instrument list | 1m FX data advertised since 2009; 5m/1h since Oct 2020; pair-specific history verify | Intraday bars finalized about 2–3 hours after market close; live endpoint is separate | 100,000 credits/day; 1,000 requests/min; intraday costs 5 | One pair/window; maximum requested span 120d at 1m, 600d at 5m, 7,200d at 1h; chunk older history | USD299.90/year prepaid; monthly USD29.99; personal use | [Plans](https://eodhd.com/pricing) · [intraday](https://eodhd.com/financial-apis/intraday-historical-data-api) |

### 3.7. Approximately ₹4,523.39/month

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Massive Currencies Starter monthly | USD/INR to verify in vendor symbol inventory; All advertised forex pairs; list test per pair | Minute/second quote-derived bars and quote history from 2009-09-25 where available | Real-time quotes, snapshot and WebSocket | Advertised unlimited API calls; concurrency/fair use verify | One pair, max 50,000 base aggregates; flat files for bulk | USD49/month; annual 20% discount advertised; individual use, business licence separate | [Plans](https://massive.com/pricing?product=currencies) · [bars](https://massive.com/docs/rest/forex/aggregates/custom-bars) |

### 3.8. Approximately ₹41,541.35/month

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OANDA FX Data Services Lite monthly | USD/INR to verify in vendor symbol inventory; 200+ currencies/38,000+ pairs advertised across service | Daily averages and historical reference/fixing rates; plan-specific span confirm | Plan-specific; 3–5-second spot belongs to higher entitlements | 100,000 quotes/month listed for Lite | API query returns selected base/quotes/period; hard cap verify | USD450/month; business product, plan-feature check before purchase | [Plan matrix](https://www.oanda.com/foreign-exchange-data-services/en/exchange-rates-api/api-plans/) |

### 3.9. Benchmark and institutional quotes

Also track FBIL USD/INR forward premia, onshore/offshore NDF, fixing methodology and benchmark licences. The [2020 fee notice](https://www.fbil.org.in/uploads/Comprehensive_Policy_Document_on_Pricing_of_benchmarks_1_420fee2371.pdf) and [2026 API/SFTP notice](https://www.fbil.org.in/uploads/Notification_No_13_Pricing_of_MMFOR_Swap_Rates_Curve_823523aaee.pdf) show why public viewing and product rights differ; current applicability must be confirmed.

[Global quote-based suppliers](../price-ladder.md#quote-based-and-venue-specific-routes) include LSEG WMR, ICE OTC FX, Cboe FX and market-specific venues. Bid/ask, forward/NDF, client display and history retention are separate rights.

## 4. Acquisition and unresolved checks

1. Select an explicit pair and quotation direction, for example `USD/INR`. Record any peg, dual currency, redenomination, parallel market or offshore/onshore split.
2. Download the relevant BIS series using the [CSV evidence](../evidence/bis-bilateral-series.csv), retaining `FREQ`, `CURRENCY`, `COLLECTION`, source/area and period. Check the original source notes and latest release date.
3. Get an official national fixing if available, preserving publication time, methodology and licence. Compare it with one source-attributed worldwide daily observation at a matching timestamp.
4. For minute or tick data, ask the vendor for an authenticated sample of the exact pair, first/last timestamp, missing-bar policy, quote side, maximum rows and product use rights.

[Companion monetary/fiscal page](../../02-monetary-fiscal-and-sovereign/india.md) · [FX country index](../README.md) · [Methods](../coverage-and-method.md).
