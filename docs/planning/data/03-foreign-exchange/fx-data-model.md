# How to interpret FX data

## 1. Quote direction and unit

Write a pair as **base/quote**. `USD/INR = 92` means one USD costs 92 INR. `INR/USD` is its reciprocal, subject to rounding. A historical table saying “INR per 100 JPY” needs division by 100 before comparison with `JPY/INR`. Provider symbols such as `C:USDINR`, `USDINR.FOREX` and `USD_INR` must be mapped explicitly. Cross-rate arithmetic, for example `(INR per USD)/(JPY per USD) = INR per JPY`, can introduce mismatched fixing times and stale observations.

## 2. The measurement ladder

| Type | What was measured | Typical resolution | Best use and limitation |
| --- | --- | --- | --- |
| Official central-bank/benchmark **fixing** | A published procedure at a specified time or window; sometimes transactions, sometimes contributed quotes or calculated crosses | One or several fixes per business day | Accounting, reporting and official comparisons when allowed by its licence; it is not necessarily an executable price |
| Official/statistical **reference rate** | Midpoint, average or end-of-period rate adopted for statistics | Daily to annual | Long comparable histories; record publisher, source, collection time and whether later revisions occurred |
| **Indicative midpoint** | Vendor's blend or midpoint of bid/ask quotes | Seconds to daily | Display, analysis and currency conversion; not the cash rate available to a specific customer |
| Dealer/venue **bid and ask** | A participant or venue's displayed buying and selling prices | Tick/stream/snapshot | Spread and execution-sensitive analysis, only with venue/participant, timestamp, amount and access rights |
| Quote-derived **OHLC** | Open/high/low/close over a vendor-defined bar, usually built from quote bid or midpoint | Seconds/minutes/hours/days | Charting and backtests with stated quote side and session clock; FX has no universal consolidated exchange volume |
| **Forward, swap and NDF** | Future-date FX quotation or settlement benchmark, with tenor and delivery convention | Fixing to tick | Currency hedging analysis; spot, points, outright rate, settlement, onshore/offshore and collateral conventions must stay distinct |
| **Effective exchange-rate index** | Trade-weighted basket of bilateral rates, nominal or inflation-adjusted | Daily/monthly | Competitiveness and broad currency trend; an index level is not an exchange rate between two currencies |

The [BIS bilateral archive](https://www.bis.org/pages/statistics/xrusd-documentation.pdf) stores nominal USD rates and extends low-frequency histories through older source regimes. The [ECB](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html) publishes its EUR reference rates around 16:00 CET on working days. The [Bank of England](https://www.bankofengland.co.uk/statistics/faqs) explicitly says its spot observations are not official rates and are published the next working day. These should not be collapsed into a single “live FX” field.

## 3. Time and market structure

Keep **observation time**, **provider publication time**, **retrieval time**, source time zone, business-day calendar and vintage. A daily observation released weekly is not fresh on its observation date. No single exchange reports all spot FX trading. A vendor's “volume” can mean quote count, a broker's own trade count or activity from one venue. If a minute has no quote, an OHLC provider may return no bar. Do not silently forward-fill it. [Massive's forex bar explanation](https://massive.com/knowledge-base/article/how-are-massives-forex-bars-built-and-what-do-v-and-n-mean-on-a-forex-bar) gives a concrete example.

For `CNY`, distinguish the onshore central parity and onshore spot from offshore `CNH` quotes. For pegged currencies, store the legal peg or band separately from observed rates, and do not infer tradability from a derived cross. Track redenominations and code changes at an effective date. Examples in this roster include BRL's 1994 introduction, Croatia's 2023 euro adoption, Bulgaria's 2026 euro adoption, SLE and ZWG. [Brazilian central-bank dataset history](https://opendata.bcb.gov.br/pt_PT/dataset/exchange-rates-daily-bulletins) · [Bulgaria euro adoption](https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html) · [ISO 4217 code list](https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html).

## 4. Minimum storage fields

Store `base_currency`, `quote_currency`, `rate`, `quote_side`, `rate_type`, `source`, `source_series_id`, `venue_or_contributor`, `observation_timestamp`, `publication_timestamp`, `retrieved_at`, `frequency`, `timezone`, `calendar`, `unit_multiplier`, `fixing_name`, `history_vintage`, `licence`, `commercial_display_rights` and `quality_flags`. For OHLC add bar open/close timestamps, session convention and source of volume. For forward/NDF add tenor, value date, settlement currency, quotation convention and fixing. For an effective index add basket, weights/base year and nominal/real deflator.

Before production selection, reconcile a sample of overlapping official rates by **same fixing time and quote direction**. “USD/INR” on two APIs may differ simply because one is an afternoon Mumbai fixing and another is a midnight UTC indicative quote. The [acquisition guide](../acquisition-guide.md) covers reproducible raw-file capture and revisions.
