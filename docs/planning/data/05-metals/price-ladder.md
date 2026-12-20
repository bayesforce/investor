# Metals data access and price ladder

Reviewed **19 December 2026**. Prices are provider list prices, not quotes to Investor. **₹ figures are illustrative** using the [18 December 2026 conversion used in the OHLCV study](../../ohlcv-data-sources.md#price-conversion), USD 1 ≈ ₹92.3141; taxes, FX fees, annual prepayment, benchmark entitlements and redistribution charges are extra. Below, “update” is the provider's stated source refresh/delay, **not a promise of one-minute historical OHLCV**. The named APIs were not authenticated in this pass, so advertised coverage and rights still need a sample and agreement.

## ₹0: the maximum practical free baseline

| Source | Metal coverage and grain | Freshness / history / maximum practical retrieval | Product-use boundary |
| --- | --- | --- | --- |
| [World Bank Pink Sheet](https://www.worldbank.org/en/research/commodity-markets) | Ten measured metal price series; **monthly** reference value, global USD benchmark | Full monthly XLSX in **one download** (588,632 bytes this pass), **803 months Jan 1960–Nov 2026** for all ten; refreshed monthly | Best free broad history. No daily OHLCV, bid/ask, trading volume or country retail quote. |
| [USGS MCS](https://www.sciencebase.gov/catalog/item/696a75d5d4be0228872d3bf8), [BGS](https://www.bgs.ac.uk/mineralsuk/statistics/world-mineral-statistics/world-mineral-statistics-data-download/) | Annual country mine/refinery/smelter production and reserves by selected metal/stage | USGS CSV **3.19 MB**; BGS Excel/OGC API/archive. Not price bars | Keep stage, units, estimated/suppressed and “Other countries” statuses. |
| [UN Comtrade basic](https://uncomtrade.org/docs/subscriptions/) | Country bilateral metal-ore/refined/scrap trade | Registered free key; **500 calls/day, 1 call/s, up to 100,000 records/call** | HS code, reporter, partner, period and product; not production or a quote. |
| [CME metal futures site](https://www.cmegroup.com/articles/faqs/access-to-cme-group-settlement-data-faq.html) | Contract-specific daily settlement, volume/OI and [warehouse stocks](https://www.cmegroup.com/clearing/operations-and-deliveries/registrar-reports.html) | Free website display **after midnight CT**; no free bulk/tick entitlement established | A public page may be viewed; commercial API/feed and redistribution rights are separate. |
| [LME current-year reports](https://www.lme.com/en/market-data/accessing-market-data/historical-data) | Copper/aluminium/zinc and other LME contract price/volume/stocks | **Current calendar year**, next-day website access; previous years sold by contract/year/report | [Scheduled 1 July 2027 rule change](https://www.lme.com/news/press-releases/2026/lme-introduces-new-standardised-market-data-licensing-framework) affects open Official Prices; recheck before implementing. |
| [MCX bhavcopy](https://classic.mcxindia.com/market-data/bhavcopy) | Indian futures contract EOD OHLC, volume and OI for listed metals | Daily by contract; website/query history scope not verified as a stable bulk API | [MCX feed policy](https://www.mcxindia.com/technology/datafeed) requires agreement for commercial feed/display; EOD page is not one-minute data. |
| [SHFE reports](https://www.shfe.cn/eng/reports/index.html), [SGE reports](https://en.sge.com.cn/h5_data_DailyReport) | Chinese metals futures and bullion daily/weekly reports | SHFE public charts at least **30-minute delayed**; daily/weekly data. SGE daily reports | Commercial live/vendor feeds need licence. |
| [SGX derivatives page](https://www.sgx.com/research-education/derivatives) | Iron-ore future/contract EOD OHLC, settlement, volume/OI | Recent **60 trading days**; next business day after **2 p.m. SGT** | Personal/noncommercial website use only; not an Investor feed. |
| [JPX/OSE reference](https://www.jpx.co.jp/english/markets/derivatives/reference/), [B3 product pages](https://www.b3.com.br/en_us/products-and-services/trading/equities/cash-equities/futures-market.htm) | Japan gold/silver and Brazil gold futures definitions/recent reference | JPX public historical display includes recent **4 business days**; verify each file | Public reference pages are not unlimited licensed history. |
| [MetalAPI Free](https://metalapi.com/pricing), [MetalpriceAPI Free](https://metalpriceapi.com/pricing), [Metals-API trial](https://metals-api.com/) | Vendor composite quotes; the first two list industrial symbols too | Pricing pages say **100 calls/month, daily updates** for the first two; MetalAPI Free max time-range **30 days/call**. Metals-API gives **50 calls once**, not monthly | **MetalAPI's Oct 2026 blog says 30/month while its pricing page says 100/month**; verify actual account quota. MetalpriceAPI Free is noncommercial with attribution. [MetalAPI pre-Oct 2026 history uses front-month futures](https://metalapi.com/guides/historical-data). |
| [API Ninjas Free](https://api-ninjas.com/api/metalsprice) | Gold, silver, copper and aluminium, plus platinum/palladium | [Free plan](https://api-ninjas.com/pricing): **3,000 calls/month, 100/hour**; last completed daily spot/futures close. One metal/request (batch requires Business or annual plan) | **Evaluation only; no commercial use or caching.** Copper/aluminium `spot_type=futures_based`, not independently observed physical spot. |
| [MetalCharts API Free](https://metalcharts.org/api-pricing) | 13 precious/base metal symbols, one `/v1/prices` call can return all | **200 weighted calls/month, 10 weight/min**, 30 days of daily history; history call costs 2 weight | Commercial use with visible credit link; bid/ask are indicative. Unauthenticated provider claim, benchmark rights to verify. |
| [SiftingIO Commodities Free](https://sifting.io/pricing?market=commodities) | Gold/silver and advertised broader commodities | **10,000 REST calls/month, 60/min, one WS connection, five symbols**, 20+ years claimed | Internal/noncommercial evaluation only; confirm exact metal list/history and payload with account sample. |
| [GoldAPI.io Free](https://www.goldapi.io/mcp) | XAU, XAG, XPT, XPD only | Up to **150 requests/month** in published free-plan material; WebSocket evaluation subject to token/connection rules | Precious-metals candidate; no copper/aluminium/zinc/iron. Confirm exact API and product-display rights. |

**Twelve Data Basic is not a free metal-price feed:** its [plan matrix](https://twelvedata.com/pricing) lists commodities *reference data* on Basic but **commodity market data begins on Grow**. Its 800/day free credit figure should not be interpreted as free live metals history.

**Free 15-minute delayed data is not universal.** MCX sells 1/2/5/10/15-minute delayed feeds, and LME's announced 15-minute free display is a **website closing-price product**, not an unlimited live API. An exchange's paid delayed feed and a personal website view are distinct entitlements.

## From roughly ₹460 to ₹4,600/month: small API plans

Each price-point table is sorted with the others by **monthly equivalent**. “Billed yearly” means an annual upfront invoice; verify its exact amount at checkout, because annual discounts and displayed monthly equivalents can differ. MetalpriceAPI's [symbols](https://metalpriceapi.com/currencies) include XAU/XAG, copper, aluminium, zinc and an `IRON` symbol, but its generic iron quote lacks enough physical specification to substitute for a named 61% Fe CFR-China assessment. MetalAPI likewise lists industrial symbols; [its older daily history](https://metalapi.com/guides/historical-data) is constructed from front-month futures, not an independently verified spot archive.

### $4.99 ≈ ₹461 — MetalAPI Lite

| Monthly equivalent | Provider/plan | Quota, refresh and maximum call payload | Useful scope / unresolved right |
| --- | --- | --- | --- |
| **$4.99 ≈ ₹461** | [MetalAPI Lite](https://metalapi.com/pricing) | 1,000/month, 30-minute updates; [paid time-range call up to 365 days](https://metalapi.com/docs) | Composite metal symbols; verify method/licence. Monthly billed price; yearly offer also shown. |

### $5 ≈ ₹462 — MetalpriceAPI Essential

| Monthly equivalent | Provider/plan | Quota, refresh and maximum call payload | Useful scope / unresolved right |
| --- | --- | --- | --- |
| **$5 ≈ ₹462** | [MetalpriceAPI Essential](https://metalpriceapi.com/pricing) | 1,000/month, 30-minute delay | Billed yearly; check industrial symbol/rights in authenticated sample. |

### $7.50 ≈ ₹692 — MetalCharts Starter

| Monthly equivalent | Provider/plan | Quota, refresh and maximum call payload | Useful scope / unresolved right |
| --- | --- | --- | --- |
| **$7.50 ≈ ₹692** | [MetalCharts Starter](https://metalcharts.org/api-pricing) | $90/year prepaid (or $9 monthly); 10,000 weighted calls/month, 20 weight/min, one-year history | Live provider spot, all 13 metals; verify industrial quote method and commercial benchmark rights. |

### $11.99 ≈ ₹1,107 — MetalAPI Standard

| Monthly equivalent | Provider/plan | Quota, refresh and maximum call payload | Useful scope / unresolved right |
| --- | --- | --- | --- |
| **$11.99 ≈ ₹1,107** | [MetalAPI Standard](https://metalapi.com/pricing) | 10,000/month, 10-minute updates; 365-day paid range/request | Composite, not named exchange settlement. |

### $12 ≈ ₹1,108 — MetalpriceAPI Basic

| Monthly equivalent | Provider/plan | Quota, refresh and maximum call payload | Useful scope / unresolved right |
| --- | --- | --- | --- |
| **$12 ≈ ₹1,108** | [MetalpriceAPI Basic](https://metalpriceapi.com/pricing) | 10,000/month, 10-minute delay | Billed yearly. |

### $19.99 ≈ ₹1,845 — Metals-API Copper

| Monthly equivalent | Provider/plan | Quota, refresh and maximum call payload | Useful scope / unresolved right |
| --- | --- | --- | --- |
| **$19.99 ≈ ₹1,845** | [Metals-API Copper](https://metals-api.com/pricing) | 2,500/month; 60 requests/min; up to **10 latest/historical symbols**, **30 days time-series** or **10 intraday candles** per request; 10-minute updates | Billed monthly. Historical LME/LBMA endpoint eligibility must be checked; source licence remains separate. |

### $20 ≈ ₹1,846 — MetalpriceAPI Basic Plus

| Monthly equivalent | Provider/plan | Quota, refresh and maximum call payload | Useful scope / unresolved right |
| --- | --- | --- | --- |
| **$20 ≈ ₹1,846** | [MetalpriceAPI Basic Plus](https://metalpriceapi.com/pricing) | 50,000/month, 5-minute delay | Billed yearly; same symbol-definition check. |

### $24.17 ≈ ₹2,231 — MetalCharts Basic

| Monthly equivalent | Provider/plan | Quota, refresh and maximum call payload | Useful scope / unresolved right |
| --- | --- | --- | --- |
| **$24.17 ≈ ₹2,231** | [MetalCharts Basic](https://metalcharts.org/api-pricing) | $290/year prepaid (or $29 monthly); 250,000 weight/month; one-year history | Same provider feed; larger quota does not add exchange licence. |

### $24.99 ≈ ₹2,307 — MetalAPI Advanced

| Monthly equivalent | Provider/plan | Quota, refresh and maximum call payload | Useful scope / unresolved right |
| --- | --- | --- | --- |
| **$24.99 ≈ ₹2,307** | [MetalAPI Advanced](https://metalapi.com/pricing) | 50,000/month, 60-second updates; 365-day paid range/request | Vendor quote/derived-history provenance check. |

### $32 ≈ ₹2,954 — MetalpriceAPI Professional

| Monthly equivalent | Provider/plan | Quota, refresh and maximum call payload | Useful scope / unresolved right |
| --- | --- | --- | --- |
| **$32 ≈ ₹2,954** | [MetalpriceAPI Professional](https://metalpriceapi.com/pricing) | 100,000/month, 60-second delay | Billed yearly; price refresh is not 1-minute OHLCV history. |

### $39.99 ≈ ₹3,692 — Metals-API Bronze

| Monthly equivalent | Provider/plan | Quota, refresh and maximum call payload | Useful scope / unresolved right |
| --- | --- | --- | --- |
| **$39.99 ≈ ₹3,692** | [Metals-API Bronze](https://metals-api.com/pricing) | 5,000/month; 60/min; **15 symbols**, **30 days time-series** or **10 intraday candles** per call, 10-minute updates | Billed monthly. |

### $49 ≈ ₹4,523 — MetalpriceAPI Professional Plus

| Monthly equivalent | Provider/plan | Quota, refresh and maximum call payload | Useful scope / unresolved right |
| --- | --- | --- | --- |
| **$49 ≈ ₹4,523** | [MetalpriceAPI Professional Plus](https://metalpriceapi.com/pricing) | 250,000/month, 30-second delay | Billed yearly. |

### $49.99 ≈ ₹4,615 — MetalAPI Pro

| Monthly equivalent | Provider/plan | Quota, refresh and maximum call payload | Useful scope / unresolved right |
| --- | --- | --- | --- |
| **$49.99 ≈ ₹4,615** | [MetalAPI Pro](https://metalapi.com/pricing) | 100,000/month, 60-second updates; provider says stream endpoint from Pro | Licensed stream/display requires plan-term check. |

## From roughly ₹5,400/month upward: higher quota and specialist data

### $59 ≈ ₹5,447/month — API Ninjas Developer

| Monthly equivalent or exact purchase | Provider/plan | Quota, payload, timing | What the payment does and does not buy |
| --- | --- | --- | --- |
| **$59 ≈ ₹5,447/month** | [API Ninjas Developer](https://api-ninjas.com/pricing) | 100,000 calls/month; [metals](https://api-ninjas.com/api/metalsprice) spot refreshed ~1 minute | Commercial use permitted, but Developer plan forbids storing/caching; copper/aluminium remain futures-based composites. |

### $74 ≈ ₹6,831/month — MetalpriceAPI Business

| Monthly equivalent or exact purchase | Provider/plan | Quota, payload, timing | What the payment does and does not buy |
| --- | --- | --- | --- |
| **$74 ≈ ₹6,831/month** | [MetalpriceAPI Business](https://metalpriceapi.com/pricing) | 500,000/month, up to 15-second delay | Billed yearly; exchange benchmark rights still need confirmation. |

### $79 ≈ ₹7,293/month — SiftingIO Commodities Builder

| Monthly equivalent or exact purchase | Provider/plan | Quota, payload, timing | What the payment does and does not buy |
| --- | --- | --- | --- |
| **$79 ≈ ₹7,293/month** | [SiftingIO Commodities Builder](https://sifting.io/pricing?market=commodities) | Billed annually; 250,000 REST calls/month, 100 req/s, three WS connections, 100 symbols | Page describes **internal use/personal projects**; for customer-facing display, ask for Pro rights. Verify metal universe. |

### $79.99 ≈ ₹7,384/month — Metals-API Silver

| Monthly equivalent or exact purchase | Provider/plan | Quota, payload, timing | What the payment does and does not buy |
| --- | --- | --- | --- |
| **$79.99 ≈ ₹7,384/month** | [Metals-API Silver](https://metals-api.com/pricing) | 10,000/month, 120/min, **20 symbols**, 30-day time-series, up to 100 intraday candles, 60-second updates | Generic API plus advertised historical LME/LBMA routes; verify entitlements. |

### $82.50 ≈ ₹7,616/month — MetalCharts Pro

| Monthly equivalent or exact purchase | Provider/plan | Quota, payload, timing | What the payment does and does not buy |
| --- | --- | --- | --- |
| **$82.50 ≈ ₹7,616/month** | [MetalCharts Pro](https://metalcharts.org/api-pricing) | $990/year prepaid (or $99 monthly); 1 million weight/month, five-year history | Check exact live source, benchmark and display scope. |

### $99.99 ≈ ₹9,230/month — MetalAPI Ultra

| Monthly equivalent or exact purchase | Provider/plan | Quota, payload, timing | What the payment does and does not buy |
| --- | --- | --- | --- |
| **$99.99 ≈ ₹9,230/month** | [MetalAPI Ultra](https://metalapi.com/pricing) | 500,000/month, 15-second updates | Vendor composite; check symbol specification. |

### $105 ≈ ₹9,693/month starting — CME DataMine End of Market Summary

| Monthly equivalent or exact purchase | Provider/plan | Quota, payload, timing | What the payment does and does not buy |
| --- | --- | --- | --- |
| **$105 ≈ ₹9,693/month starting** | [CME DataMine End of Market Summary](https://www.cmegroup.com/articles/faqs/access-to-cme-group-settlement-data-faq.html) | CME says subscriptions vary from **$105/month**, **$105/month per exchange**, to **$2,100/month** by file tier; COMEX files delivered by midnight CT on basic tier | Exact chosen data tier, exchange coverage and external-use licence affect total. This is official exchange EOD, not live tick data. |

### $132 ≈ ₹12,185/month — MetalpriceAPI Business Plus

| Monthly equivalent or exact purchase | Provider/plan | Quota, payload, timing | What the payment does and does not buy |
| --- | --- | --- | --- |
| **$132 ≈ ₹12,185/month** | [MetalpriceAPI Business Plus](https://metalpriceapi.com/pricing) | 1,000,000/month, up to 15-second delay | Billed yearly. |

### $149.99 ≈ ₹13,846/month — MetalAPI Business and Metals-API Gold

| Monthly equivalent or exact purchase | Provider/plan | Quota, payload, timing | What the payment does and does not buy |
| --- | --- | --- | --- |
| **$149.99 ≈ ₹13,846/month** | [MetalAPI Business](https://metalapi.com/pricing) | 500,000 requests/month, 15-second updates | Published as distinct from Ultra despite the same quota/update; verify any practical benefit before buying. |
| **$149.99 ≈ ₹13,846/month** | [Metals-API Gold](https://metals-api.com/pricing) | 100,000/month, 120/min, **30 symbols**, **90 days time-series**, up to 100 intraday candles, 60-second updates | Compare vendor quote against direct venue benchmark on sample dates. |

### $207.50 ≈ ₹19,155/month — MetalCharts Ultimate

| Monthly equivalent or exact purchase | Provider/plan | Quota, payload, timing | What the payment does and does not buy |
| --- | --- | --- | --- |
| **$207.50 ≈ ₹19,155/month** | [MetalCharts Ultimate](https://metalcharts.org/api-pricing) | $2,490/year prepaid (or $249 monthly); gold history back to 1966; published no monthly ceiling | Per-minute and endpoint limits still apply; compare metal-by-metal history and rights. |

### $219.99 ≈ ₹20,308/month — Metals-API Platinum

| Monthly equivalent or exact purchase | Provider/plan | Quota, payload, timing | What the payment does and does not buy |
| --- | --- | --- | --- |
| **$219.99 ≈ ₹20,308/month** | [Metals-API Platinum](https://metals-api.com/pricing) | 500,000/month, 240/min, **40 symbols**, **120 days time-series**, up to 1,000 intraday candles | Provider advertises WebSocket from this tier. |

### $239 ≈ ₹22,063/month — SiftingIO Commodities Pro

| Monthly equivalent or exact purchase | Provider/plan | Quota, payload, timing | What the payment does and does not buy |
| --- | --- | --- | --- |
| **$239 ≈ ₹22,063/month** | [SiftingIO Commodities Pro](https://sifting.io/pricing?market=commodities) | Billed annually; 5 million REST calls/month, 150 req/s, ten WS connections, 1,000 symbols | Provider states commercial/customer display subject to plan terms. Confirm benchmark rights and exact metal coverage. |

### $299.99 ≈ ₹27,693/month — MetalAPI Enterprise

| Monthly equivalent or exact purchase | Provider/plan | Quota, payload, timing | What the payment does and does not buy |
| --- | --- | --- | --- |
| **$299.99 ≈ ₹27,693/month** | [MetalAPI Enterprise](https://metalapi.com/pricing) | 1.5 million/month, 5-second updates | This plan name/price is published, but exchange-level entitlement and benchmark equivalence remain unverified. |

### $479.99 ≈ ₹44,310/month — Metals-API Palladium

| Monthly equivalent or exact purchase | Provider/plan | Quota, payload, timing | What the payment does and does not buy |
| --- | --- | --- | --- |
| **$479.99 ≈ ₹44,310/month** | [Metals-API Palladium](https://metals-api.com/pricing) | 1 million/month, 240/min, **50 symbols**, **180 days time-series**, up to 1,000 intraday candles | Higher API quota is not automatically deeper official exchange history. |

### $833.33 ≈ ₹76,928/month — MetalCharts Enterprise

| Monthly equivalent or exact purchase | Provider/plan | Quota, payload, timing | What the payment does and does not buy |
| --- | --- | --- | --- |
| **$833.33 ≈ ₹76,928/month** | [MetalCharts Enterprise](https://metalcharts.org/api-pricing) | $10,000/year prepaid (or $1,200 monthly); no published monthly ceiling | Per-minute weights and redistribution agreement still apply. |

### $999 ≈ ₹92,222/month — Metals-API Rhodium

| Monthly equivalent or exact purchase | Provider/plan | Quota, payload, timing | What the payment does and does not buy |
| --- | --- | --- | --- |
| **$999 ≈ ₹92,222/month** | [Metals-API Rhodium](https://metals-api.com/pricing) | 5 million/month, 240/min, **100 symbols**, **365 days time-series**, up to 1,000 intraday candles | Verify API and source rights before considering this instead of direct licensing. |

The advertised Metals-API paid plans also list **$0.032435 per extra call** after monthly quota on their [pricing page](https://metals-api.com/pricing); check whether this applies to the selected endpoint and any contract minimum before relying on it.

## One-off historical files and annual institutional subscriptions

These cannot be compared directly with a month-to-month API plan. The period and rights purchased are different.

| Payment due | Product and exact scope | Granularity, payload and restriction |
| --- | --- | --- |
| **$85 ≈ ₹7,847 per purchase unit** | [LME standard historical report](https://www.lme.com/en/market-data/accessing-market-data/historical-data) | **One LME contract × one year × one report type** (e.g. official/settlement prices, volume or warehouse movements), usually daily. First five reports $85 each, later standard reports in same purchase $55 each. Excel; research/internal use, no automatic redistribution. |
| **$470 ≈ ₹43,388 per unit** | [LME premium historical report](https://www.lme.com/en/market-data/accessing-market-data/historical-data) | One contract/year/report type such as closing prices or OHLC; tick/order book is a separate product. |
| **$1,200/year ≈ ₹9,231/month equivalent** | [LME daily off-warrant stocks/API](https://www.lme.com/en/market-data/accessing-market-data/historical-data) | Annual prepaid licence, not a metal price. Confirm warehouse/location reporting coverage and permitted display. |
| **€740/year (€61.67/month equivalent)** | [worldsteel Statistical Yearbook Excel](https://worldsteel.org/data/about-our-data/) | 2016–2025 annual steel/iron-ore context, five users; internal only, no third-party sharing. |
| **€1,620/year (€135/month equivalent)** | [worldsteel monthly iron and crude steel](https://worldsteel.org/data/about-our-data/) | Current and previous year, monthly uploads ~22nd–25th next month; internal only. This is production, not iron-ore price. |
| **$2,490/year ≈ ₹19,155/month equivalent** | [LME next-day XML feed](https://www.lme.com/about/faqs/market-data-faqs) | Annual prepaid; data class and commercial rights must be confirmed with LME, especially in view of 2027 licensing changes. |
| **MCX separately priced** | [MCX data feed](https://www.mcxindia.com/technology/datafeed) | Internet transport **₹100,000/year + taxes** (~₹8,333/month) or leased line **₹150,000/year + taxes** (~₹12,500/month), plus the applicable feed/licence tariff and agreement. Do not treat transport charge as the whole data price. |

## When an institutional quote is unavoidable

For **real-time depth/ticks** on COMEX, LME, MCX, SHFE, SGX or JPX, ask the venue or authorized distributor for the exact contracts, history, delay, feed format, concurrent users, storage/derived-data and redistribution rights. For **iron-ore physical spot**, ask [Platts](https://www.spglobal.com/energy/en/pricing-benchmarks/assessments/metals/iron-ore-index-iodex-price-explained), Fastmarkets or Argus for the grade/location assessment and commercial display/API rights. For bullion fixings ask IBA/LBMA licensing separately. No public list price found in this pass buys **every metal, every local physical grade, every futures contract, unlimited live tick depth and unrestricted redistribution**.
