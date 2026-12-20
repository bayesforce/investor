# Australia: equity market data

Research snapshot: **19 December 2026**. Principal venue codes: **XASX; CXAC**. Follow the [six-market OHLCV method](../../../ohlcv-data-sources.md) and [shared price ladder](../price-ladder.md). Published plan coverage is an entitlement hypothesis until a domestic symbol and full trading day have been fetched.

## ₹0 / $0 subscription

| Vendor / route | Stocks and fields | Bar interval / freshness | Quota, payload and rights | Evidence |
| --- | --- | --- | --- | --- |
| Official venue | Public pages but no verified free full-market daily bulk archive; official cash-equity delayed feed is 20 minutes. | Daily or per-security public observations; a complete one-minute archive is **not established**. | Exact eligible-stock count, historical start, machine-readable date limit, calls/min and reuse rights need test unless stated here. | [ASX price-data services](https://www.asx.com.au/connectivity-and-data/information-services/price-data.html) |
| EODHD sandbox | Conditional sample symbols, not a proven full venue. | Daily EOD; one-year advertised ceiling. | 20 units/day, 20 requests/min; 100+ unit bulk cannot fit free daily allowance. | [Pricing](https://eodhd.com/pricing/) |

## $19.99/month: EODHD EOD all-world, personal

| Stock coverage | Interval / freshness | History, quota and maximum payload | Evidence / gate |
| --- | --- | --- | --- |
| Verify XASX; CXAC symbols, all ordinary shares and delisted names. | One daily EOD bar; not minute bars. | Advertises 30+ years where available; 100,000 call units/day and 1,000 requests/min; one symbol EOD call costs 1 unit, market-day bulk costs 100+. | [Plan](https://eodhd.com/pricing/); test venue and Investor rights. |

## $29.99/month: EODHD EOD + intraday all-world, personal

| Stock coverage | Interval / freshness | History, quota and maximum payload | Evidence / gate |
| --- | --- | --- | --- |
| XASX; CXAC intraday eligibility and complete ordinary-share universe need authenticated test. | Potential one-minute/five-minute bars; local delay unverified. | One-minute request window at most 120 days, five-minute 600 days; 5 call units/request; history depth depends on venue. | [Plan](https://eodhd.com/pricing/) · [Intraday guide](https://eodhd.com/financial-academy/how-to-get-stocks-data-examples/how-to-get-stocks-intraday-historical-data-on-python) |

## Eligible base plan plus ASX add-on

| Coverage | Interval / freshness | History, quota and maximum payload | Evidence / gate |
| --- | --- | --- | --- |
| Twelve Data XASX add-on, from **$120/year** internal use on top of eligible base plan. | Matrix says 20-minute delayed; minute archive unproven. | Base and add-on quotas apply; historical depth and request shape need test. | [Plans](https://twelvedata.com/pricing) · [Exchange matrix](https://twelvedata.com/exchanges?level=pro) |

## Official feed / Investor commercial use: quote or verify

| Route | What it could add | Price and rights |
| --- | --- | --- |
| [ASX price-data services](https://www.asx.com.au/connectivity-and-data/information-services/price-data.html) | Precise venue provenance, potentially complete daily/tick and correction products according to specification. | Obtain current tariff, API specification and storage/display/non-display/redistribution rights; public page does not establish these. |

## Market-specific checks

- ASX and Cboe Australia executions differ; verify consolidated versus ASX-only bars.
- Fetch a liquid and thinly traded ordinary share, a halted/delisted or action-affected name, one complete recent exchange day and one older date. Save actual symbol count, interval, release time, date window, payload size and quota debit.
- Reconcile official close and turnover to vendor bars. Preserve raw/adjusted values, currency, auction/off-book inclusion and corrections; join through the [issuer identity model](../../14-entity-and-corporate-finance/data-model.md), never ticker alone.
