# How to collect the most useful FX data at ₹0

Research snapshot: **19 December 2026**. This is an acquisition plan, not a claim that public viewing grants permission to display a rate to Investor users. Begin with the [worldwide price ladder](price-ladder.md) for each source's terms, limits and paid upgrade path. The [FX data model](fx-data-model.md) defines what each observation means.

## 1. Build the historical baseline once

| Need | First source | Retrieval and practical payload | What it gives | Remaining gap |
| --- | --- | --- | --- | --- |
| Broad USD bilateral history | [BIS XRU bulk ZIP](https://data.bis.org/static/bulk/WS_XRU_csv_flat.zip) | One public ZIP of **10.4 MB compressed / 450 MB CSV** in the measured snapshot; stream it rather than loading the whole CSV into memory | 192 reporting areas, including 82 with daily series and 192 with monthly, quarterly and annual series | Sparse daily coverage for many countries; not intraday or executable |
| Trade-weighted strength | [BIS EER bulk ZIP](https://data.bis.org/static/bulk/WS_EER_csv_flat.zip) | One public ZIP of **6.7 MB compressed / 298 MB CSV** in the measured snapshot | Nominal and real effective-rate indices for 64 areas | An index is not a bilateral currency pair |
| EUR reference history | [ECB EXR API](https://data.ecb.europa.eu/help/api/data-examples) | Query multiple currency codes and dates in one SDMX/CSV request, or fetch the published history file | Daily official EUR reference rates for the ECB's listed currencies | Selected currencies only, TARGET calendar, reference valuation only |
| Domestic fixing history | Central bank or benchmark administrator | Country-specific archive/API; see [the six local source routes](source-catalogue.md#2-national-sources-for-the-six-initial-markets) | Market-specific methodology, local currency convention and authoritative publication time | Historical archives and benchmark use rights vary by publisher |
| Other daily crosses | [Frankfurter v2](https://frankfurter.dev/) | Request a date range with selected `base`/`quotes`; stream NDJSON for large ranges; optionally select or expand the provider | Free keyless daily reference history and cross-currency access across its sampled 161 fiat codes | Blended/derived rates and source-specific histories; not market tick data |

The BIS archive counts are [measured](coverage-and-method.md#1-downloaded-and-counted); they do not establish a direct traded rate for every territory. Preserve the currency regime, observation frequency and rate direction. A Brazil series labelled BRL in the downloaded file predates the 1994 real, so its early records need an explicit predecessor/backcast flag.

## 2. Maintain daily reference rates

1. **Pull official publishers on their own calendars.** The [ECB](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html) updates around 16:00 CET on TARGET working days. The [Fed H.10](https://www.federalreserve.gov/releases/h10/) is a weekly release of daily observations. The [Bank of England](https://www.bankofengland.co.uk/statistics/exchange-rates) publishes its spot series the next working morning. [BOJ](https://www.boj.or.jp/en/statistics/market/forex/fxdaily/), [BCB PTAX](https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/documentacao), [CFETS](https://www.chinamoney.com.cn/english/bmkcpr/index.html?tab=2) and [FBIL](https://www.fbil.org.in/) have separate local schedules and rights.
2. **Use [Frankfurter](https://frankfurter.dev/) for wide reference coverage.** One all-quotes snapshot can be cheaper in requests than polling every pair. Record the contributing provider and its observation date with `expand=providers`, because a combined rate may mix publishers with different release times. Cache the result; there is no published numerical monthly cap, but the public service throttles abusive traffic.
3. **Use small free API allowances for independent checks.** [Open Exchange Rates Free](https://openexchangerates.org/signup/) has 1,000 requests/month, [CurrencyBeacon Free](https://api.currencybeacon.com/pricing) 5,000/month, [CurrencyAPI.net Free](https://currencyapi.net/pricing/) 500/month, [fxapi Free](https://fxapi.com/pricing/) 300/month and [currencyapi Free](https://currencyapi.com/pricing/) 300/month. At one snapshot per day, a 31-day month consumes 31 calls per provider; backfilling one date per call consumes more. Their published all-currency snapshot payloads are more useful for broad validation than querying one pair at a time.
4. **Store pair-specific freshness.** `USD/INR` from an Indian fixing, an ECB EUR/INR reference and a provider-derived USD/INR cross can represent different observation times. Keep the provider, effective time, retrieval time and derivation. Do not overwrite a prior daily value without a revision record.

## 3. Add high-resolution research selectively

| Source | Free resolution and delay | Request or file allowance | Best first use |
| --- | --- | --- | --- |
| [Massive Currencies Basic](https://massive.com/pricing?product=currencies) | One-minute quote-derived bars released after day end; rolling two-year history | 5 REST calls/minute; one pair/window with up to 50,000 **base aggregates** | Recent minute-level backtests for a verified pair |
| [Twelve Data Basic](https://twelvedata.com/pricing) | Advertised live forex and one-minute time series for supported pairs | 8 credits/minute and 800/day; `time_series` up to 5,000 points/request, typically one credit per pair | Limited live exploratory monitoring and pair samples |
| [FXCM public files](https://github.com/fxcm/MarketData), [HistData](https://www.histdata.com/download-free-forex-data/), [Dukascopy](https://www.dukascopy.com/swiss/english/marketwatch/historical/) and [TrueFX](https://www.truefx.com/truefx-historical-downloads-2/) | Selected M1, tick or broker-specific archives; publication lag and pair history differ | Usually pair/week, pair/month or export-file downloads; no common API budget | Older intraday samples and quote-quality comparisons |
| [OANDA v20](https://developer.oanda.com/rest-live-v20/pricing-ep/) or [IBKR FX](https://www.interactivebrokers.com/campus/?p=260244) | Account-entitled broker bars, streaming quotes and limited historical ticks | OANDA up to 5,000 candles/request; IBKR up to 1,000 historical ticks/request, plus pacing/account limits | A broker-specific market view for research using an eligible account |

FX is decentralized; these rows are source-specific quotes or derived bars, not one consolidated exchange tape. Bar `volume` may be quote activity or a vendor calculation. Test the exact currency pair and quote side before using any intraday row in an analysis. Free account plans usually restrict public display or redistribution.

## 4. Spend only when a measured requirement fails

| Measured need | First paid bracket to evaluate | Why the free layer may fail |
| --- | --- | --- |
| More commercial-use reference requests | Around **₹769–₹923/month equivalent**, depending on annual prepayment: [fxapi](price-ladder.md#paid-price-points-ascending), [CurrencyBeacon](price-ladder.md#paid-price-points-ascending), [ExchangeRate-API](price-ladder.md#paid-price-points-ascending), [CurrencyAPI.net](price-ladder.md#paid-price-points-ascending) | Free daily caps, fixed base or use restrictions |
| Recent minute data with live quote access | [Massive Starter](price-ladder.md#paid-price-points-ascending) from **USD49/month** on the reviewed public plan | Free minute bars arrive after day end |
| A specified live venue feed, bid/ask depth, benchmark or customer display | [Quote-based suppliers](price-ladder.md#quote-based-and-venue-specific-routes) and a written entitlement | Published API pricing does not include every venue, benchmark, display and archive right |

Before buying, request an authenticated sample for the exact pairs, dates and endpoint. Check actual oldest/newest timestamp, missing periods, rows returned per call, per-minute headers, source attribution and retention/redistribution rights. The [coverage file](evidence/country-currency-coverage.csv) is a starting crosswalk, not that vendor entitlement test.
