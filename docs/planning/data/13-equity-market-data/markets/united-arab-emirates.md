# United Arab Emirates: equity market data

Research snapshot: **19 December 2026**. Principal venue codes: **XADS; DFM**. Follow the [six-market OHLCV method](../../../ohlcv-data-sources.md) and [shared price ladder](../price-ladder.md). Published plan coverage is an entitlement hypothesis until a domestic symbol and full trading day have been fetched.

## ₹0 / $0 subscription

| Vendor / route | Stocks and fields | Bar interval / freshness | Quota, payload and rights | Evidence |
| --- | --- | --- | --- | --- |
| Official venue | ADX free Starter: 100 tool calls/month and current/last-session history; [DFM](https://www.dfm.ae/the-exchange/statistics-reports/historical-data/company-prices) exports up to two years of company prices. These are separate venues. | Daily or per-security public observations; a complete one-minute archive is **not established**. | Exact eligible-stock count, historical start, machine-readable date limit, calls/min and reuse rights need test unless stated here. | [ADX MCP plans and DFM historical download](https://www.adx.ae/market-data-services/model-context-protocol/adx-mcp-plans) |
| EODHD sandbox | Conditional sample symbols, not a proven full venue. | Daily EOD; one-year advertised ceiling. | 20 units/day, 20 requests/min; 100+ unit bulk cannot fit free daily allowance. | [Pricing](https://eodhd.com/pricing/) |

## AED 9.99 / 29.99 / 49.99 monthly: ADX MCP research tiers

| Plan | History and quota | Caveat |
| --- | --- | --- |
| Essential AED 9.99 | 2 years; 500 tool calls/month. | ADX only; tool schema and app rights unverified. |
| Advanced AED 29.99 | 5 years; 1,500 calls/month. | Does not cover DFM. |
| Premium AED 49.99 | Full advertised history; 4,000 calls/month. | Available ADX history, not every security ever. |

[ADX plans](https://www.adx.ae/market-data-services/model-context-protocol/adx-mcp-plans) · [DFM two-year download](https://www.dfm.ae/the-exchange/statistics-reports/historical-data/company-prices). AED prices are kept in local currency. These local tiers appear before the $19.99 USD tier because each is below it at ordinary exchange rates; checkout conversion and tax can differ.

## $19.99/month: EODHD EOD all-world, personal

| Stock coverage | Interval / freshness | History, quota and maximum payload | Evidence / gate |
| --- | --- | --- | --- |
| Verify XADS; DFM symbols, all ordinary shares and delisted names. | One daily EOD bar; not minute bars. | Advertises 30+ years where available; 100,000 call units/day and 1,000 requests/min; one symbol EOD call costs 1 unit, market-day bulk costs 100+. | [Plan](https://eodhd.com/pricing/); test venue and Investor rights. |

## $29.99/month: EODHD EOD + intraday all-world, personal

| Stock coverage | Interval / freshness | History, quota and maximum payload | Evidence / gate |
| --- | --- | --- | --- |
| XADS; DFM intraday eligibility and complete ordinary-share universe need authenticated test. | Potential one-minute/five-minute bars; local delay unverified. | One-minute request window at most 120 days, five-minute 600 days; 5 call units/request; history depth depends on venue. | [Plan](https://eodhd.com/pricing/) · [Intraday guide](https://eodhd.com/financial-academy/how-to-get-stocks-data-examples/how-to-get-stocks-intraday-historical-data-on-python) |

## $99/month: Twelve Data Pro, individual/internal

| Coverage | Interval / freshness | History, quota and maximum payload | Evidence / gate |
| --- | --- | --- | --- |
| ADX XADS is shown at Pro in the exchange matrix; DFM is not established by that row. | EOD or unspecified matrix delay; live/minute access not inferred. | 610 credits/min, no paid daily cap; up to 5,000 time-series points/request. | [Exchange matrix](https://twelvedata.com/exchanges?level=pro) · [Plans](https://twelvedata.com/pricing); business tier separate. |

## Official feed / Investor commercial use: quote or verify

| Route | What it could add | Price and rights |
| --- | --- | --- |
| [ADX MCP plans and DFM historical download](https://www.adx.ae/market-data-services/model-context-protocol/adx-mcp-plans) | Precise venue provenance, potentially complete daily/tick and correction products according to specification. | Obtain current tariff, API specification and storage/display/non-display/redistribution rights; public page does not establish these. |

## Market-specific checks

- ADX tiers add history and calls; confirm output schema, batching and app rights.
- Fetch a liquid and thinly traded ordinary share, a halted/delisted or action-affected name, one complete recent exchange day and one older date. Save actual symbol count, interval, release time, date window, payload size and quota debit.
- Reconcile official close and turnover to vendor bars. Preserve raw/adjusted values, currency, auction/off-book inclusion and corrections; join through the [issuer identity model](../../14-entity-and-corporate-finance/data-model.md), never ticker alone.
