# Canada: equity market data

Research snapshot: **19 December 2026**. Principal venue codes: **XTSE; XTSX; XCNQ/NEOE**. Follow the [six-market OHLCV method](../../../ohlcv-data-sources.md) and [shared price ladder](../price-ladder.md). Published plan coverage is an entitlement hypothesis until a domestic symbol and full trading day have been fetched.

## ₹0 / $0 subscription

| Vendor / route | Stocks and fields | Bar interval / freshness | Quota, payload and rights | Evidence |
| --- | --- | --- | --- | --- |
| Official venue | No verified free complete TSX/TSXV daily bulk API. Per-symbol browser view is not a universe feed. | Daily or per-security public observations; a complete one-minute archive is **not established**. | Exact eligible-stock count, historical start, machine-readable date limit, calls/min and reuse rights need test unless stated here. | [TMX Money per-symbol price history; TMX Datalinx sales](https://money.tmx.com/en/quote/%5ETSX/price-history) |
| EODHD sandbox | Conditional sample symbols, not a proven full venue. | Daily EOD; one-year advertised ceiling. | 20 units/day, 20 requests/min; 100+ unit bulk cannot fit free daily allowance. | [Pricing](https://eodhd.com/pricing/) |

## $19.99/month: EODHD EOD all-world, personal

| Stock coverage | Interval / freshness | History, quota and maximum payload | Evidence / gate |
| --- | --- | --- | --- |
| Verify XTSE; XTSX; XCNQ/NEOE symbols, all ordinary shares and delisted names. | One daily EOD bar; not minute bars. | Advertises 30+ years where available; 100,000 call units/day and 1,000 requests/min; one symbol EOD call costs 1 unit, market-day bulk costs 100+. | [Plan](https://eodhd.com/pricing/); test venue and Investor rights. |

## $29/month: Twelve Data Grow, individual/internal

| Coverage | Interval / freshness | History, quota and maximum payload | Evidence / gate |
| --- | --- | --- | --- |
| Venue shown at Grow in exchange matrix. | EOD; intraday entitlement is not established. | 55 credits/min, no paid daily cap; up to 5,000 time-series points/request; credits per symbol. | [Exchange matrix](https://twelvedata.com/exchanges?level=pro) · [Plans](https://twelvedata.com/pricing); business plan separate. |

## $29.99/month: EODHD EOD + intraday all-world, personal

| Stock coverage | Interval / freshness | History, quota and maximum payload | Evidence / gate |
| --- | --- | --- | --- |
| XTSE; XTSX; XCNQ/NEOE intraday eligibility and complete ordinary-share universe need authenticated test. | Potential one-minute/five-minute bars; local delay unverified. | One-minute request window at most 120 days, five-minute 600 days; 5 call units/request; history depth depends on venue. | [Plan](https://eodhd.com/pricing/) · [Intraday guide](https://eodhd.com/financial-academy/how-to-get-stocks-data-examples/how-to-get-stocks-intraday-historical-data-on-python) |

## Official feed / Investor commercial use: quote or verify

| Route | What it could add | Price and rights |
| --- | --- | --- |
| [TMX Money per-symbol price history; TMX Datalinx sales](https://money.tmx.com/en/quote/%5ETSX/price-history) | Precise venue provenance, potentially complete daily/tick and correction products according to specification. | Obtain current tariff, API specification and storage/display/non-display/redistribution rights; public page does not establish these. |

## Market-specific checks

- Keep TSX, TSXV, CSE and Cboe Canada distinct; cross-listed US shares need separate venue IDs.
- Fetch a liquid and thinly traded ordinary share, a halted/delisted or action-affected name, one complete recent exchange day and one older date. Save actual symbol count, interval, release time, date window, payload size and quota debit.
- Reconcile official close and turnover to vendor bars. Preserve raw/adjusted values, currency, auction/off-book inclusion and corrections; join through the [issuer identity model](../../14-entity-and-corporate-finance/data-model.md), never ticker alone.
