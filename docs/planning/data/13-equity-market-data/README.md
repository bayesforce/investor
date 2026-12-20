# 13. Equity market data

Research snapshot: **19 December 2026**. This folder covers listed equity prices and trading state: daily and intraday OHLCV, turnover, market capitalization, share count, liquidity, sessions, calendars, halts, corrections and price adjustment. It answers *what traded, where, when, at what price, and according to which feed*. Issuer identity and corporate actions are in [14](../14-entity-and-corporate-finance/README.md); accounts and business economics are in [15](../15-company-fundamentals-and-business-graph/README.md).

## Coverage

The six first markets already have detailed price ladders: [US](../../ohlcv/us.md), [India](../../ohlcv/india.md), [mainland China](../../ohlcv/china.md), [UK](../../ohlcv/uk.md), [Japan](../../ohlcv/japan.md), and [Brazil](../../ohlcv/brazil.md). The [OHLCV index](../../ohlcv-data-sources.md) defines how to read their quota, delay, interval, payload and rights columns and records public-download tests. Their six reports are the primary price-ladder reference; they are not duplicated here.

The [expanded-market index](markets/README.md) adds **21 markets/economies** across North America, Europe, Asia-Pacific, the Middle East and Africa. Each card uses the same free-to-paid sequence and names the official exchange route. The [shared price ladder](price-ladder.md) explains common provider entitlements and why an advertised “all world” product does not prove complete venue coverage. [Data model and checks](data-model.md) define what needs to be collected and tested before Investor can show a price or make a claim about liquidity.

The [official-product matrix](official-products-and-gaps.md) compares what each exchange publicly exposes, which data products are priced or quoted, and the precise validation still needed. It is the quickest way to distinguish a complete daily file from a per-symbol page or delayed quote.

## What the main measures mean

| Measure | Meaning and trap |
| --- | --- |
| OHLCV | Open, high, low, close and traded volume for a **specified session and interval**. A 15-minute delayed last price is not a 15-minute OHLCV bar history. |
| Turnover | Currency value traded. Report venue, trade venue versus consolidated tape, auction/block inclusion and currency. Volume is shares; turnover is money. |
| Market capitalization | `price × shares counted`. Outstanding, listed, free-float and index-adjusted shares produce different values. Share counts can change between price dates. |
| Liquidity | Observed volume/turnover, spreads, depth and impact are distinct. Daily turnover cannot stand in for the executable cost of a large order. |
| Calendar | Venue holidays, half days, special sessions, auction phases and lunch breaks. An API's approximate hours page is not an official calendar. |
| Adjusted history | Derived from action factors. Keep raw prints and adjustment methodology alongside split/dividend-adjusted views. Never overwrite the raw close. |
| Correction | Exchange cancels or revises a trade, or a vendor republishes a bar. Retain source version, correction time and the original observation. |

## Source selection

Start with a complete **official daily file** where one exists (India NSE/BSE, Brazil B3, Taiwan TWSE, Korea KRX are examples of different public access shapes). Use a paid global feed when it saves work across venues, but check exact listed symbols, delisted history, venue identity and commercial rights. Live market-wide, non-display and redistribution rights normally require a venue/vendor agreement; a retail broker entitlement or a free website is not a product license. [WFE statistics](https://www.world-exchanges.org/our-work/statistics) helps compare venues, but aggregate exchange market cap is not a company-level security master.

The acquisition plan is **daily bars first, then corrections and corporate actions, then intraday for selected markets**. A daily bar is useful for broad comparative coverage. One-minute or tick history is a distinct budget and storage decision and does not become available merely because a site displays delayed quotes. Store the source's exact publication time and keep an explicit `not covered` state for securities that were unavailable, suspended or delisted.

## Reading order

1. [Expanded markets](markets/README.md) for each venue's official route and next paid choices.
2. [Price ladder](price-ladder.md) for provider limits, request shape and rights.
3. [Data model](data-model.md) for sessions, corrections, market cap and quality tests.
4. [Issuer/event research](../14-entity-and-corporate-finance/README.md) before calculating continuous total returns.
