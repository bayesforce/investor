# Shared equity price ladder and extraction capacity

Research snapshot: **19 December 2026**. Native monthly invoice values are shown without converting currencies. The [six-market research](../../ohlcv-data-sources.md) has a dated INR conversion table and deeper provider comparisons. These advertised personal/internal plans are **comparison points**, not a validated Investor production license. Exchange-specific cards identify local routes and exceptions.

## ₹0 / $0 subscription

| Route | Data and coverage | Freshness / history | Quota and payload | Restriction |
| --- | --- | --- | --- | --- |
| Official exchange download/API | Varies from one-market daily OHLCV files (for example Korea's [public data portal stock API](https://www.data.go.kr/data/15094808/openapi.do)) to web-only quote/historical viewers. KRX's [older Open API](https://openapi.krx.co.kr/) is scheduled to close 29 January 2027. | Usually daily after close; some web quotes are delayed. No universal one-minute archive. | Each venue's file/date range and access rules differ; see cards. | Public reading/download does not itself grant redistribution. |
| [EODHD sandbox](https://eodhd.com/pricing/) | Advertised all-world EOD samples; exact venue and symbol set need credentialed test. | One-year advertised historical ceiling. | 20 API call units/day, 20 HTTP requests/minute; market-wide bulk uses 100+ units. | Trial/personal terms; a 20-unit day cannot fetch a 100-unit bulk file. |
| [Twelve Data Basic](https://twelvedata.com/pricing) | US stocks on Basic; global venue entitlement begins at Grow/Pro or add-ons as the [exchange matrix](https://twelvedata.com/exchanges?level=pro) indicates. | US real time per product; no claim of full free global EOD. | 8 credits/min and 800/day; `/time_series` is charged per symbol. | Individual/internal usage; Basic is not for a public Investor product. |
| Yahoo chart / community wrappers | Sampled in the [six-market report](../../ohlcv-data-sources.md); can help research global symbols. | Interval-specific and unstable; explicit-date daily requests differ from `range=max`. | No published dependable unofficial calls/day entitlement. | Yahoo terms and upstream provenance require review before product use. |

## $19.99/month: EODHD EOD Historical All-World

| Coverage | Bar interval and history | Freshness | Quota / payload | What it buys |
| --- | --- | --- | --- | --- |
| Advertised worldwide EOD exchange list; verify each MIC, active/delisted symbol and trade venue. | **One day**; plan advertises 30+ years where available, not 30 years for every listing. | After close; precise local publication depends on feed. | 100,000 call units/day, 1,000 HTTP requests/min; one EOD symbol call is 1 unit, bulk exchange/day is 100+. | First low-cost route for broad daily backfill, subject to [personal vs business terms](https://eodhd.com/pricing/). |

## $29/month: Twelve Data Grow, 55 credits/minute

| Coverage | Bar interval and history | Freshness | Quota / payload | What it buys |
| --- | --- | --- | --- | --- |
| Venue matrix lists Canada TSX/TSXV, Xetra, Euronext Paris/Amsterdam, Turkey and the existing UK/India/Brazil markets at Grow. | Time-series endpoint advertises up to **5,000 bars/request**; verify interval and history per venue and ticker. | Matrix marks those local feeds EOD. | 55 symbol credits/min; no paid daily API cap. A three-symbol time-series request costs three credits. | Alternative EOD feed, symbol mapping and comparative quality check. Business-use tier is separate. [Plans](https://twelvedata.com/pricing) · [Markets](https://twelvedata.com/exchanges?level=pro) · [History](https://support.twelvedata.com/en/articles/5656039-how-to-get-historical-prices) |

## $29.99/month: EODHD EOD + Intraday All-World Extended

| Coverage | Bar interval and history | Freshness | Quota / payload | What it buys |
| --- | --- | --- | --- | --- |
| Market-dependent international intraday product; exact exchange, symbol and minute coverage need test. | One-minute requests max **120 days** per request; five-minute max **600 days** per request in [endpoint guide](https://eodhd.com/financial-academy/how-to-get-stocks-data-examples/how-to-get-stocks-intraday-historical-data-on-python). A request ceiling is not historical retention. | Feed-specific delay. | 100,000 call units/day, 1,000 HTTP requests/min; intraday request consumes 5 units. | Candidate minute-bar backfill, conditional on venue entitlement and product rights. [Plan](https://eodhd.com/pricing/) |

## $99/month: Twelve Data Pro, 610 credits/minute

| Coverage | Bar interval and history | Freshness | Quota / payload | What it buys |
| --- | --- | --- | --- | --- |
| Venue matrix lists Switzerland, Saudi Arabia, Abu Dhabi, Taiwan, Korea, Hong Kong, Indonesia, Singapore, South Africa, Spain, Italy, Mexico, Sweden, Thailand and Malaysia at Pro; **Australia requires an add-on**. | Up to 5,000 time-series points/request; exact intraday interval/history by venue requires test. | Many venues marked EOD; a dash in vendor matrix does **not** establish a delay. | 610 credits/min, no daily API cap. | Wider EOD venue catalogue for internal use; business Venture/Enterprise access has a separate quote/contract. [Plans](https://twelvedata.com/pricing) · [Markets](https://twelvedata.com/exchanges?level=pro) |

## Venue products, business use and live data: quote or local tariff

| Product | Scope | Price conclusion |
| --- | --- | --- |
| Official historical daily, trade, tick/order-book products | Usually precise venue provenance, corporate-action and revision channels. Examples: [Euronext NextHistory](https://www.euronext.com/en/products-services/nexthistory), [SGX history](https://www.sgx.com/data-connectivity/historical-data), [JSE Equity Extended](https://marketdataconnect.jse.co.za/pages/Equity-Extended). | Obtain current quote and specification; a public landing page is not a price. |
| Exchange live feed or authorized data vendor | Level 1 last/bid/ask, full trades, full depth and consolidated tapes are different products. | Negotiate venue, professional status, display/non-display, storage, users and redistribution separately. |
| Twelve Data Australian add-on | The [plan page](https://twelvedata.com/pricing) says **from $120/year** for ASX internal-use add-on, in addition to an eligible base plan. | $10/month annualized is not a standalone ASX subscription; delay shown in matrix is 20 minutes. |
| [ADX MCP](https://www.adx.ae/market-data-services/model-context-protocol/adx-mcp-plans) | Local official ADX assistant/tool interface: free 100 calls/month, AED 9.99/29.99/49.99 paid tiers with 2-year/5-year/full history. | Useful research route; data shape and Investor app rights require contract check. It does not cover Dubai DFM. |

## Capacity example and decision gate

For **5,000 symbols × 252 trading days**, one-year daily acquisition is 1.26 million bars. A one-day market-wide file is ~252 HTTP downloads for that year; one-symbol-per-day polling is ~1.26 million requests. EODHD's 100-unit bulk file costs ~25,200 units for 252 dates, within its advertised 100,000/day if the venue/file exists, but this is a **quota calculation**, not a validated delivery claim. A five-year one-symbol backfill at a 5,000-bar cap could fit in one call if the API permits that date range and the stock has records; one-minute history is orders of magnitude larger.

Before selecting a provider, test one active and one delisted domestic ordinary share; verify the full market universe, one ordinary session and one half day, last completed bar, volume/turnover units, corrections, split/rights dates, exact quota debits, maximum response bytes/date window and license for Investor display and derived analytics. A quote endpoint, 15-minute delay, monthly API price or “all world” label alone settles none of these.
