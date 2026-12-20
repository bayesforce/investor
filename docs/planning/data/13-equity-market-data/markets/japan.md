# Japan OHLCV price ladder

Reviewed 19 December 2026. Tokyo cash equities are the primary universe; regional exchanges, PTS and indices require separate checks.

## 1. Reading this comparison

Every price-point table uses the same eight columns. **Daily** means one bar for a trading session. **One-minute** means separate bars within that session. Publication after the close does not change a daily file into intraday history. “Not established” identifies a field this research has not verified.

Prices are sorted by approximate **INR monthly equivalent**, with the vendor's original currency and payment schedule shown. Annual subscriptions require the full annual payment. Tax, exchange fees, account costs and payment FX can increase the invoice. The comparison uses [ECB rates dated 18 December 2026](https://www.ecb.europa.eu/stats/shared/pdf/eurofxref.pdf), as recorded in the [index](../ohlcv-data-sources.md#price-conversion). Account-holder free APIs mean zero additional API subscription charge; check account eligibility and other costs. Public downloads, trials and community copies have their access conditions stated in the table.

Coverage is per venue/security/series. A full-market claim still requires checking delisted listings, suspended securities, security types and missing bars. Broker/individual prices do not establish external display or redistribution rights.

## 2. Zero data-subscription cost

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| J-Quants Free | TSE supported listed issues; check security types and regional exclusions | Daily OHLCV; two years of accessible history | 12-week delay; today unavailable | 5 requests/minute/account | Date query covers listed issues with pagination; fixed page cap unverified | Individual registration; no free CSV download | [Plans](https://jpx-jquants.com/en) · [Account limits](https://jpx-jquants.com/en/spec/rate-limits) · [Daily endpoint](https://jpx-jquants.com/en/spec/eq-bars-daily) · [Update timing](https://jpx-jquants.com/en/spec/data-update) |
| Yahoo / yfinance | Available .T listings; 7203.T sampled; total universe unverified | Daily history by explicit dates; recent 1/2/5/15/30/60/90-minute bars, instrument-dependent | During-session data; exact venue delay not established by sample | No published stable unofficial request quota | One ticker per underlying chart request; multi-ticker library calls fan out; see payload tests | No data API charge; source terms and personal-use context apply | [Source and behavior](https://github.com/ranaroussi/yfinance/blob/main/yfinance/scrapers/history.py) |
| SeedFlora idx-daily-data | Selected indices and stock symbols including Japan .T; not all TSE verified | Daily files downloaded from Yahoo | Repository update cadence; latest file must be checked | Static hosting; source Yahoo limits still apply | Repository files; symbol/date completeness unverified | Community mirror; upstream provenance and terms remain | [Repository](https://github.com/SeedFlora/idx-daily-data) |
| Twelve Data / Alpha Vantage / Marketstack free candidates | Target-country free OHLCV entitlement unverified | Endpoint/plan-dependent; no full-market free claim | Not established | 800 credits/day / 25 requests/day / 100 symbol units/month | Bar/symbol cap requires endpoint verification | Tokyo domestic stock entitlement on each free endpoint unverified | [Provider](https://twelvedata.com/pricing) |

## 3. Paid price points, ascending

Only evidenced prices are assigned a bracket. Vendors with unresolved fees appear in section 4. Prices are compared within their stated entitlements; a larger plan can buy history or capacity without improving freshness.

### 3.1. Approximately ₹171.48/month — IBKR Tokyo L1, nonprofessional

Published price **JPY 300.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| IBKR Tokyo L1 | Entitled Tokyo-listed stocks | Historical minute/daily bars where entitled; exact earliest date and interval window verify | Live subscribed quotes; historical bars separate | 100 market-data-line baseline; history pacing applies | Single-contract historical request; bar-size/window limits; no all-market bulk promise | JPY300/month nonprofessional; funded broker account, API eligibility and use restrictions apply | [Subscription prices](https://investors.interactivebrokers.com/en/pricing/market-data-pricing.php) · [Historical pacing](https://www.interactivebrokers.com/campus/?p=260244) |

### 3.2. Approximately ₹943.14/month — J-Quants Light

Published price **JPY 1,650.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| J-Quants Light | Supported TSE issue universe; daily endpoint by code or date | Daily OHLCV; five years history | Around 16:30 JST after close; timing approximate | 60/minute/account | Date query returns market issues across pages; paid CSV available | Individual plan; Japanese tax included; corporate use separate | [Plans](https://jpx-jquants.com/en) · [Account limits](https://jpx-jquants.com/en/spec/rate-limits) · [Daily endpoint](https://jpx-jquants.com/en/spec/eq-bars-daily) · [Update timing](https://jpx-jquants.com/en/spec/data-update) |

### 3.3. Approximately ₹1,714.81/month — IBKR Tokyo L1, professional

Published price **JPY 3,000.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| IBKR Tokyo L1 professional | Entitled Tokyo-listed stocks | Historical minute/daily bars where entitled; exact earliest date and interval window verify | Live subscribed quotes; historical bars separate | 100 market-data-line baseline; history pacing applies | Single-contract historical request; bar-size/window limits; no all-market bulk promise | JPY3,000/month professional; no redistribution implied; funded broker account, API eligibility and use restrictions apply | [Subscription prices](https://investors.interactivebrokers.com/en/pricing/market-data-pricing.php) · [Historical pacing](https://www.interactivebrokers.com/campus/?p=260244) |

### 3.4. Approximately ₹1,886.29/month — J-Quants Standard

Published price **JPY 3,300.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| J-Quants Standard | Supported TSE issue universe; daily endpoint by code or date | Daily OHLCV; ten years history | Around 16:30 JST after close; timing approximate | 120/minute/account | Date query returns market issues across pages; paid CSV available | Individual plan; Japanese tax included; corporate use separate | [Plans](https://jpx-jquants.com/en) · [Account limits](https://jpx-jquants.com/en/spec/rate-limits) · [Daily endpoint](https://jpx-jquants.com/en/spec/eq-bars-daily) · [Update timing](https://jpx-jquants.com/en/spec/data-update) |

### 3.5. Approximately ₹1,915.52/month — FinancialData.net Standard annual

Published price **USD 249.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Standard | Japan symbols listed in supported market catalogue | 20+ years daily; 10+ years minute for eligible symbols | Historical; current-week minute endpoint requires Premium | 10 requests/second; other caps unverified | 300 bars/page; offset; minute query specifies ticker and date | Exact universe/retention and product rights require validation | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.6. Approximately ₹2,677.11/month — FinancialData.net Standard monthly

Published price **USD 29.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Standard | Japan symbols listed in supported market catalogue | 20+ years daily; 10+ years minute for eligible symbols | Historical; current-week minute endpoint requires Premium | 10 requests/second; other caps unverified | 300 bars/page; offset; minute query specifies ticker and date | Exact universe/retention and product rights require validation | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.7. Approximately ₹4,086.96/month — J-Quants Light + minute/tick add-on

Published price **JPY 7,150.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| J-Quants Light + minute/tick | TSE on-auction cash securities; excludes regional-only, PTS, off-auction | One-minute OHLCV plus tick CSV; two-year intraday retention | Daily release around 16:30 JST; not a live feed | Base-plan 60/minute/account | Minute query by code/date, paginated; all-issue tick CSV; fixed bar cap unverified | Calculated total: base ¥1,650 + ¥5,500/month; individual plan | [Plans](https://jpx-jquants.com/en) · [Account limits](https://jpx-jquants.com/en/spec/rate-limits) · [Minute endpoint](https://jpx-jquants.com/en/spec/eq-bars-minute) · [Tick files](https://jpx-jquants.com/en/spec/eq-trades) · [Release time](https://jpx-jquants.com/en/spec/data-update) |

### 3.8. Approximately ₹4,608.01/month — FinancialData.net Premium annual

Published price **USD 599.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Premium | Japan supported symbols; not all listings guaranteed | Standard history plus latest/current-week minute prices | Current-week minute data; exact live latency unverified | 30 requests/second | 300 records/page; offset pagination | Separate source/venue and display terms require check | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.9. Approximately ₹5,030.11/month — J-Quants Standard + minute/tick add-on

Published price **JPY 8,800.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| J-Quants Standard + minute/tick | TSE on-auction cash securities; excludes regional-only, PTS, off-auction | One-minute OHLCV plus tick CSV; two-year intraday retention | Daily release around 16:30 JST; not a live feed | Base-plan 120/minute/account | Minute query by code/date, paginated; all-issue tick CSV; fixed bar cap unverified | Calculated total: base ¥3,300 + ¥5,500/month; individual plan | [Plans](https://jpx-jquants.com/en) · [Account limits](https://jpx-jquants.com/en/spec/rate-limits) · [Minute endpoint](https://jpx-jquants.com/en/spec/eq-bars-minute) · [Tick files](https://jpx-jquants.com/en/spec/eq-trades) · [Release time](https://jpx-jquants.com/en/spec/data-update) |

### 3.10. Approximately ₹6,369.67/month — FinancialData.net Premium monthly

Published price **USD 69.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Premium | Japan supported symbols; not all listings guaranteed | Standard history plus latest/current-week minute prices | Current-week minute data; exact live latency unverified | 30 requests/second | 300 records/page; offset pagination | Separate source/venue and display terms require check | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.11. Approximately ₹9,431.45/month — J-Quants Premium

Published price **JPY 16,500.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| J-Quants Premium | Supported TSE issue universe; daily endpoint by code or date | Daily OHLCV; up to 20 years; morning/afternoon/full-day history | Around 16:30 JST after close; timing approximate | 500/minute/account | Date query returns market issues across pages; paid CSV available | Individual plan; Japanese tax included; corporate use separate | [Plans](https://jpx-jquants.com/en) · [Account limits](https://jpx-jquants.com/en/spec/rate-limits) · [Daily endpoint](https://jpx-jquants.com/en/spec/eq-bars-daily) · [Update timing](https://jpx-jquants.com/en/spec/data-update) |

### 3.12. Approximately ₹9,993.00/month — FinancialData.net Professional annual

Published price **USD 1,299.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Professional | Japan supported stock symbols; validate universe | Premium historical/minute endpoint scope; no extra history assumed | Latest-minute route; exact venue latency unverified | 30 requests/second; other caps unverified | 300 records/page; offset pagination | Internal commercial use advertised; verify venue conditions | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.13. Approximately ₹12,575.26/month — J-Quants Premium + minute/tick add-on

Published price **JPY 22,000.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| J-Quants Premium + minute/tick | TSE on-auction cash securities; excludes regional-only, PTS, off-auction | One-minute OHLCV plus tick CSV; two-year intraday retention | Daily release around 16:30 JST; not a live feed | Base-plan 500/minute/account | Minute query by code/date, paginated; all-issue tick CSV; fixed bar cap unverified | Calculated total: base ¥16,500 + ¥5,500/month; individual plan | [Plans](https://jpx-jquants.com/en) · [Account limits](https://jpx-jquants.com/en/spec/rate-limits) · [Minute endpoint](https://jpx-jquants.com/en/spec/eq-bars-minute) · [Tick files](https://jpx-jquants.com/en/spec/eq-trades) · [Release time](https://jpx-jquants.com/en/spec/data-update) |

### 3.14. Approximately ₹13,754.80/month — FinancialData.net Professional monthly

Published price **USD 149.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Professional | Japan supported stock symbols; validate universe | Premium historical/minute endpoint scope; no extra history assumed | Latest-minute route; exact venue latency unverified | 30 requests/second; other caps unverified | 300 records/page; offset pagination | Internal commercial use advertised; verify venue conditions | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.15. Approximately ₹19,993.69/month — FinancialData.net Enterprise annual

Published price **USD 2,599.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Enterprise | Japan supported stock symbols; validate universe | Premium historical/minute endpoint scope; no extra history assumed | Latest-minute route; exact venue latency unverified | 50 requests/second; other caps unverified | 300 records/page; offset pagination | External commercial/display/redistribution advertised; exact exchange rights confirm | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.16. Approximately ₹27,601.91/month — FinancialData.net Enterprise monthly

Published price **USD 299.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Enterprise | Japan supported stock symbols; validate universe | Premium historical/minute endpoint scope; no extra history assumed | Latest-minute route; exact venue latency unverified | 50 requests/second; other caps unverified | 300 records/page; offset pagination | External commercial/display/redistribution advertised; exact exchange rights confirm | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

## 4. Quote required, unresolved price or unconfirmed access

These sources stay in the inventory, with no invented price or free-production entitlement. “Unresolved” is not unlimited access.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| J-Quants DataCube | Contracted Japanese equities | Dataset-specific historical daily/intraday files | Purchased snapshot / selected dates | Dataset-specific | Whole-universe file/backfill options; exact size quote | Separate one-off/corporate route; not individual API fee | [Evidence](https://www.jpx.co.jp/english/markets/other-data-services/j-quants-datacube/) |
| JPX direct OHLC products | Contracted TSE stock universe | Daily/adjusted stock prices by product | Published after session; product-specific | Contract-specific | Website/SFTP/FTP/API/Snowflake products differ | Corporate price and retained-use terms require quote | [Evidence](https://www.jpx.co.jp/english/markets/paid-info-equities/reference/03.html) |
| JPX direct delayed API | Licensed TSE last-sale universe | Last sales; complete interval OHLCV not established | 15-minute delay, updated each minute | Contract-specific | Stock query / test server dummy data; response cap unverified | Paid direct feed; volume and full bar construction confirm | [Evidence](https://www.jpx.co.jp/english/markets/paid-info-equities/realtime/06.html) |
| Mitsubishi UFJ eSmart / kabu STATION API | Account-permitted exchange instruments | REST/PUSH; historical OHLCV backfill not verified | Live by account/terminal entitlement | Data-symbol/request caps unresolved | Terminal and endpoint dependent | Broker account plus Professional terminal eligibility; charges unresolved | [Evidence](https://kabu.com/company/lp/lp90.html) |
| Rakuten MarketSpeed II RSS | Account/platform-supported Japanese stocks | RssChart / RssChartPast; volume by function verify | Terminal historical and current access | Excel/terminal limits; no REST quota verified | Chart functions support 1–3,000 displayed bars | Account, Windows/Excel/terminal prerequisites; eligibility fee unresolved | [Evidence](https://marketspeed.jp/ms2_rss/onlinehelp/ohm_002/ohm_002_04.html) |
| QUICK APIs / QUICK Feed | Japanese equities by contract | Historical and live market-data products | Live/delayed by agreement | Contract-specific | API/feed payload by product | Local enterprise specialist; quote required | [Evidence](https://corporate.quick.co.jp/en/apis) |
| Jiji NX-API | Japanese stock/history product candidate | REST historical chart data; OHLCV scope confirm | Historical/live product-specific | Authenticated docs / contract | Hard row cap unresolved | Request stock universe, volume and historical depth quote | [Evidence](https://doc.nxapi.jiji.com/) |
| EODHD | Eligible Tokyo catalogue; exact stock list verify | Daily history / exchange-day bulk | EOD; release and venue confirm | Paid headline 100,000 call units/day; 1,000 requests/min | Ticker history / exchange-day bulk costs 100 credits | Global price alone does not establish Tokyo coverage; quote/plan validate | [Evidence](https://eodhd.com/lp/historical-eod-api) |
| FMP Ultimate | Global chart tier; exact Tokyo list verify | One-minute and higher where entitled | Exact Japan delay unresolved | 3,000/min; 150 GB/trailing 30 days headline | Daily full endpoint ≤5,000; intraday separate | USD1,188/year published; Japan coverage not verified enough for priced ladder | [Evidence](https://site.financialmodelingprep.com/pricing-plans) |
| Twelve Data / Alpha Vantage | Domestic Tokyo symbols, not ADRs, must be verified | Daily/minute endpoint-dependent | Venue/plan-specific | Twelve outputsize ≤5,000; Alpha compact 100 | One ticker or credit-weighted batch; plan limits apply | Current cheapest eligible Japan package unresolved | [Evidence](https://twelvedata.com/pricing) |
| Stooq / EODData | Japan equity catalogue unresolved | Historical download candidates | EOD / archive date | Unverified | CSV/archive options; exact universe and row cap unverified | No confirmed free complete Japanese universe | [Evidence](https://eoddata.com/) |
| Interactive Brokers / Saxo | Broker-entitled Japanese equities; distinguish CFDs | Historical bars and streams | Subscription-dependent | IBKR 100 data-line baseline; historical pacing | Saxo chart up to 1,200 samples; IBKR window by bar size | Account, exchange subscription and storage permission | [Evidence](https://www.interactivebrokers.com/en/pricing/market-data-pricing.php?menu=B) |
| LSEG / ICE / FactSet / Bloomberg / QuoteMedia | Licensed Japan stocks by venue | Daily/minute/tick by product | Contracted real-time/delayed/history | Contract quotas | API/file/bulk product-specific | Corporate agreement and explicit TSE/regional rights | [Evidence](https://developer.factset.com/api-catalog/factset-global-prices-api) |
| dxFeed APAC | Japanese indices advertised; domestic equity scope unresolved | Index product does not establish stock OHLCV | Contract-specific | Contract-specific | Ask for instrument-level catalogue | Keep as screened lead until domestic equities confirmed | [Evidence](https://dxfeed.com/coverage/apac/) |

## 5. Payload and collection examples

- **Free official route:** J-Quants Free gives daily bars with a 12-week gap. Its daily endpoint accepts either a stock code or a date; a date can retrieve the supported market for that date across pages. This is better for broad EOD collection than assuming one call per ticker.
- **Cheapest official recent daily tier:** Light is ¥1,650/month. The documented daily release is around 16:30 JST. It provides five years of daily history, not five years of minute bars.
- **Official EOD one-minute route:** the ¥5,500/month minute/tick add-on requires at least Light, making the lowest total ¥7,150/month. It retains two years of intraday data on every base plan. Premium plus add-on increases daily history/rate but leaves that intraday retention unchanged.
- **Minute payload:** query by code/date or code/date range, follow pagination. Bulk CSV is recommended for long periods and many issues. Tick downloads contain all issues in one file; per-issue tick file downloads are not offered. Exact row/page cap is not established.
- **Yahoo:** 7203.T returned five daily bars in the public sample. That proves this listing worked at test time; total Japan coverage, intraday depth and delay need separate tests.

## 6. Evidence, caveats and selection notes

J-Quants is presented as an individual-investor service. Investor corporate deployment needs an appropriate contract even when individual subscriptions are affordable. DataCube, direct JPX products, QUICK and Jiji are corporate-source candidates.

Minute bars cover executed TSE auction-market trades, omit no-trade minutes, and contain unadjusted prices. Treat the closing auction and the midday break explicitly. Delisted issues are retrievable within the intraday retention period when their listing dates overlap. Tick corrections replace files; historical pre-correction versions are not retained by that product. [Minute specification](https://jpx-jquants.com/en/spec/eq-bars-minute) · [Tick specification](https://jpx-jquants.com/en/spec/eq-trades)

SBI, Matsui and Monex were screened as local brokerage leads; a generally accessible documented stock-OHLCV API and its quota were not verified. EDINET/TDnet disclosures, Nikkei indices and equity prices serve different data needs. No free whole-Japan multi-year one-minute archive was established by this review.

**Corporate JPX route to quote:** JPX's [17 November 2026 J-Quants Pro release](https://www.jpx.co.jp/english/corporate/news/news-releases/6020/20261117-01.html) lists daily OHLC with adjusted prices from May 2008 and one-minute OHLC for the past three years, updated daily. Pro is offered to corporate users, with dataset-specific subscription and external redistribution terms to confirm. Its price was not established, so this is an unpriced official route rather than a ranked personal-plan row.

See the [index](../ohlcv-data-sources.md) for the shared Yahoo tests, pricing conventions and source-selection checklist.
