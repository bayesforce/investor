# South Korea: equity market data

Research snapshot: **19 December 2026**. Principal venue codes: **XKRX; XKOS**. Follow the [six-market OHLCV method](../../../ohlcv-data-sources.md) and [shared price ladder](../price-ladder.md). Published plan coverage is an entitlement hypothesis until a domestic symbol and full trading day have been fetched.

## ₹0 / $0 subscription

| Vendor / route | Stocks and fields | Bar interval / freshness | Quota, payload and rights | Evidence |
| --- | --- | --- | --- | --- |
| Official/public portal | [Korean public data portal stock-price API](https://www.data.go.kr/data/15094808/openapi.do) is the migration route for daily stock data; the older KRX keyed API is scheduled to close **29 January 2027**. | Daily or per-security public observations; a complete one-minute archive is **not established**. | Request/page/date limits, eligible-stock count, history and reuse rights need an authenticated portal test. [KRX shutdown notice](https://openapi.krx.co.kr/). | [Public data portal](https://www.data.go.kr/data/15094808/openapi.do) |
| EODHD sandbox | Conditional sample symbols, not a proven full venue. | Daily EOD; one-year advertised ceiling. | 20 units/day, 20 requests/min; 100+ unit bulk cannot fit free daily allowance. | [Pricing](https://eodhd.com/pricing/) |

## $19.99/month: EODHD EOD all-world, personal

| Stock coverage | Interval / freshness | History, quota and maximum payload | Evidence / gate |
| --- | --- | --- | --- |
| Verify XKRX; XKOS symbols, all ordinary shares and delisted names. | One daily EOD bar; not minute bars. | Advertises 30+ years where available; 100,000 call units/day and 1,000 requests/min; one symbol EOD call costs 1 unit, market-day bulk costs 100+. | [Plan](https://eodhd.com/pricing/); test venue and Investor rights. |

## $29.99/month: EODHD EOD + intraday all-world, personal

| Stock coverage | Interval / freshness | History, quota and maximum payload | Evidence / gate |
| --- | --- | --- | --- |
| XKRX; XKOS intraday eligibility and complete ordinary-share universe need authenticated test. | Potential one-minute/five-minute bars; local delay unverified. | One-minute request window at most 120 days, five-minute 600 days; 5 call units/request; history depth depends on venue. | [Plan](https://eodhd.com/pricing/) · [Intraday guide](https://eodhd.com/financial-academy/how-to-get-stocks-data-examples/how-to-get-stocks-intraday-historical-data-on-python) |

## $99/month: Twelve Data Pro, individual/internal

| Coverage | Interval / freshness | History, quota and maximum payload | Evidence / gate |
| --- | --- | --- | --- |
| Venue shown at Pro in exchange matrix. | EOD or unspecified matrix delay; live/minute access not inferred. | 610 credits/min, no paid daily cap; up to 5,000 time-series points/request. | [Exchange matrix](https://twelvedata.com/exchanges?level=pro) · [Plans](https://twelvedata.com/pricing); business tier separate. |

## Official feed / Investor commercial use: quote or verify

| Route | What it could add | Price and rights |
| --- | --- | --- |
| [KRX data products](https://openapi.krx.co.kr/contents/OPP/DATA/OPPDATA002.jsp) | Venue feeds and detailed products beyond the public portal's daily series. | Obtain current feed tariff, storage/display/non-display/redistribution rights; the soon-to-close Open API is not a tick-history entitlement. |

## Market-specific checks

- Separate KOSPI/KOSDAQ; check adjusted policy and delisted symbols.
- Fetch a liquid and thinly traded ordinary share, a halted/delisted or action-affected name, one complete recent exchange day and one older date. Save actual symbol count, interval, release time, date window, payload size and quota debit.
- Reconcile official close and turnover to vendor bars. Preserve raw/adjusted values, currency, auction/off-book inclusion and corrections; join through the [issuer identity model](../../14-entity-and-corporate-finance/data-model.md), never ticker alone.
