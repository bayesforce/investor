# Brazil — foreign exchange data

Reviewed **19 December 2026**. Geography key **BRA**; ISO-2/BIS candidate area **BR**. Current snapshot currency code(s): **BRL**. This is a currency crosswalk, not a claim that every currency pair trades in this country or that the code applied throughout its history.

## 1. Currency and evidence

The BCB PTAX is a reference-rate process, with both bid and offer. Its close has been based on four intraday dealer quote windows since July 2011. Do not join its pre-1994 national-currency history as if BRL already existed.

## 2. Zero subscription cost

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BIS bilateral USD rates | BIS area BR; current code(s) BRL; check any older currency regime | Frequencies in area: D, M, Q, A. Daily: BRL 1984-12-01–2026-12-15 (11,924 observations). Monthly average: BRL 1953-01–2026-11 | Public bulk file reviewed 17 Dec 2026; weekly dataset update | No public API key or stable day quota established | One complete topic ZIP (10.4 MB compressed in sample); SDMX filtered requests | Free historical/statistical use under BIS terms; no minute prices | [Area series](../evidence/bis-bilateral-series.csv) · [BIS](https://data.bis.org/topics/XRU) |
| BIS effective exchange-rate index | Area BR; trade-weighted basket, not a bilateral pair | D, M; daily N/B 1996-04-11–2026-12-15 | Public bulk reviewed 17 Dec 2026 | No numeric API quota published | Whole-topic ZIP, 6.7 MB compressed in sample | Preserve nominal/real and broad/narrow basket | [Series](../evidence/bis-effective-series.csv) · [BIS EER](https://data.bis.org/topics/EER) |
| Frankfurter v2 | BRL present in sampled fiat currency catalogue | Daily reference-rate metadata start dates: BRL: 1994-07-01; actual pair start may be later | Official source releases during day; no continuous FX stream | No monthly/daily cap; abuse throttle unspecified | One base/date or period to all selected quotes; NDJSON supported | Free API; underlying provider rights and pegged/derived-rate attribution matter | [API](https://frankfurter.dev/) · [currency list](https://api.frankfurter.dev/v2/currencies) |
| BCB PTAX OData | USD/BRL and selected major BRL crosses; public dataset lists DKK, NOK, SEK, USD, AUD, CAD, EUR, CHF, JPY, GBP | Daily bulletins; USD archive from 28 Nov 1984 (pre-real regimes), EUR from 2 Jan 2002 | Multiple intraday windows and PTAX close on Brazilian business days | No stable numeric public API limit verified | OData date or period query; one tested USD day returned bid, ask and timestamp | Public dataset lists ODbL; cross-currency parities may originate with Refinitiv | [Open dataset](https://opendata.bcb.gov.br/pt_PT/dataset/exchange-rates-daily-bulletins) · [OData docs](https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/documentacao) |
| ECB EUR reference rate | EUR/BRL in selected six-market comparison; list/dates verify | Daily reference series; start varies by code, generally 1999 onward | Around 16:00 CET on TARGET workdays | No published stable public quota | Multi-currency/multi-date SDMX CSV request | Reference for information, not an executable quote | [ECB rates](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html) · [API](https://data.ecb.europa.eu/help/api/data-examples) |

### Free minute and tick candidates

For **USD/BRL**, [Massive Basic](../price-ladder.md#zero-subscription-cost) offers minute bars released after the trading day under a two-year window and 5 requests/minute. [Twelve Data Basic](../price-ladder.md#zero-subscription-cost) advertises live forex and 800 free credits/day. [Dukascopy](https://www.dukascopy.com/swiss/english/marketwatch/historical/), [HistData](https://www.histdata.com/download-free-forex-data/), [FXCM](https://github.com/fxcm/MarketData) and [TrueFX](https://www.truefx.com/truefx-historical-downloads-2/) offer selected broker/quote archives. Check exact USD/BRL availability, oldest day, quote side and licence before selecting any as a product feed.

## 3. Paid price points

These are selected **worldwide plan prices** relevant to the proposed pair. Their public plan pages do not prove this pair is included in the authenticated entitlement. The [complete ascending ladder](../price-ladder.md#paid-price-points-ascending) covers the other vendors and billing options. Currency conversion uses the [OHLCV FX snapshot](../../../ohlcv-data-sources.md#price-conversion).

### 3.1. Approximately ₹769.21/month

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| fxapi Basic annual | USD/BRL to verify in vendor symbol inventory; 190+ supported codes; any base | Daily history since 1999; no bulk range | Hourly | 15,000 requests/month; no minute cap | All quoted currencies/date; multi-date history billed per date | USD99.99/year prepaid; monthly USD9.99; commercial-use terms check | [Pricing](https://fxapi.com/pricing/) |

### 3.2. Approximately ₹769.28/month

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ExchangeRate-API Pro annual | USD/BRL to verify in vendor symbol inventory; Full supported currency list | Daily historical; 1990–2020 only 35 currencies, 2021+ full list | Hourly latest | 30,000 requests/month | One base/date to all quote currencies | USD100/year prepaid; monthly USD10; indicative mid, no settlement rate | [Plans](https://www.exchangerate-api.com/) · [history](https://www.exchangerate-api.com/docs/historical-data-requests) |
| CurrencyBeacon Basic annual | USD/BRL to verify in vendor symbol inventory; Provider-supported currencies; USD base until Startup | Historical date queries; pair history unresolved | 15-minute latest | 50,000 requests/month | One base/date snapshot; no timeseries | USD100/year prepaid, calculated from USD10/month less published USD20 annual saving; commercial use advertised | [Pricing](https://api.currencybeacon.com/pricing) |

### 3.3. Approximately ₹923.14/month

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Open Exchange Rates Developer annual | USD/BRL to verify in vendor symbol inventory; 195+ / 200+ advertised codes; any base | Daily history back to 1999 | Hourly | 10,000 requests/month | One date/base all currencies; no plan timeseries | USD120/year prepaid; monthly USD12 | [Pricing](https://openexchangerates.org/signup/) · [request accounting](https://support.openexchangerates.org/article/69-plans-pricing-guide) |

### 3.4. Approximately ₹1,530.88/month

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EODHD EOD Historical annual | USD/BRL to verify in vendor symbol inventory; Supported FX instruments and symbols | Daily OHLC, full pair-specific historical archive | EOD | 100,000 call credits/day; 1,000 requests/min | One pair/date range costs 1 call; bulk exchange-day 100 | USD199/year prepaid; monthly USD19.99; personal plan; product licence separate | [Plans](https://eodhd.com/pricing) · [limits](https://eodhd.com/financial-apis/api-limits) |

### 3.5. Approximately ₹2,215.54/month

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Twelve Data Grow 55 annual | USD/BRL to verify in vendor symbol inventory; Supported forex plus other markets | 1m+ bars; pair-specific earliest date unresolved | Real-time forex advertised | 55 API credits/min; no daily cap; 8 trial WS | 5,000 points/time_series; 1 credit/pair | USD288/year prepaid; monthly USD29; individual/internal only | [Pricing](https://twelvedata.com/pricing) · [history](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |

### 3.6. Approximately ₹2,307.08/month

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EODHD EOD+Intraday annual | USD/BRL to verify in vendor symbol inventory; Supported FX pairs; check instrument list | 1m FX data advertised since 2009; 5m/1h since Oct 2020; pair-specific history verify | Intraday bars finalized about 2–3 hours after market close; live endpoint is separate | 100,000 credits/day; 1,000 requests/min; intraday costs 5 | One pair/window; maximum requested span 120d at 1m, 600d at 5m, 7,200d at 1h; chunk older history | USD299.90/year prepaid; monthly USD29.99; personal use | [Plans](https://eodhd.com/pricing) · [intraday](https://eodhd.com/financial-apis/intraday-historical-data-api) |

### 3.7. Approximately ₹4,523.39/month

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Massive Currencies Starter monthly | USD/BRL to verify in vendor symbol inventory; All advertised forex pairs; list test per pair | Minute/second quote-derived bars and quote history from 2009-09-25 where available | Real-time quotes, snapshot and WebSocket | Advertised unlimited API calls; concurrency/fair use verify | One pair, max 50,000 base aggregates; flat files for bulk | USD49/month; annual 20% discount advertised; individual use, business licence separate | [Plans](https://massive.com/pricing?product=currencies) · [bars](https://massive.com/docs/rest/forex/aggregates/custom-bars) |

### 3.8. Approximately ₹41,541.35/month

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OANDA FX Data Services Lite monthly | USD/BRL to verify in vendor symbol inventory; 200+ currencies/38,000+ pairs advertised across service | Daily averages and historical reference/fixing rates; plan-specific span confirm | Plan-specific; 3–5-second spot belongs to higher entitlements | 100,000 quotes/month listed for Lite | API query returns selected base/quotes/period; hard cap verify | USD450/month; business product, plan-feature check before purchase | [Plan matrix](https://www.oanda.com/foreign-exchange-data-services/en/exchange-rates-api/api-plans/) |

### 3.9. Benchmark and institutional quotes

Tested public OData request: [`CotacaoDolarDia` for 17 Dec 2026](https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/CotacaoDolarDia(dataCotacao=@dataCotacao)?@dataCotacao=%2712-17-2026%27&$top=2&$format=json). The response returned one bid, ask and local timestamp. The endpoint is not a tick history.

[Global quote-based suppliers](../price-ladder.md#quote-based-and-venue-specific-routes) include LSEG WMR, ICE OTC FX, Cboe FX and market-specific venues. Bid/ask, forward/NDF, client display and history retention are separate rights.

## 4. Acquisition and unresolved checks

1. Select an explicit pair and quotation direction, for example `USD/BRL`. Record any peg, dual currency, redenomination, parallel market or offshore/onshore split.
2. Download the relevant BIS series using the [CSV evidence](../evidence/bis-bilateral-series.csv), retaining `FREQ`, `CURRENCY`, `COLLECTION`, source/area and period. Check the original source notes and latest release date.
3. Get an official national fixing if available, preserving publication time, methodology and licence. Compare it with one source-attributed worldwide daily observation at a matching timestamp.
4. For minute or tick data, ask the vendor for an authenticated sample of the exact pair, first/last timestamp, missing-bar policy, quote side, maximum rows and product use rights.

[Companion monetary/fiscal page](../../02-monetary-fiscal-and-sovereign/brazil.md) · [FX country index](../README.md) · [Methods](../coverage-and-method.md).
