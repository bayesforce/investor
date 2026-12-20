# United Kingdom OHLCV price ladder

Reviewed 19 December 2026. LSE Main Market, AIM and international listings need explicit universe definitions.

## 1. Reading this comparison

Every price-point table uses the same eight columns. **Daily** means one bar for a trading session. **One-minute** means separate bars within that session. Publication after the close does not change a daily file into intraday history. “Not established” identifies a field this research has not verified.

Prices are sorted by approximate **INR monthly equivalent**, with the vendor's original currency and payment schedule shown. Annual subscriptions require the full annual payment. Tax, exchange fees, account costs and payment FX can increase the invoice. The comparison uses [ECB rates dated 18 December 2026](https://www.ecb.europa.eu/stats/shared/pdf/eurofxref.pdf), as recorded in the [index](../ohlcv-data-sources.md#price-conversion). Account-holder free APIs mean zero additional API subscription charge; check account eligibility and other costs. Public downloads, trials and community copies have their access conditions stated in the table.

Coverage is per venue/security/series. A full-market claim still requires checking delisted listings, suspended securities, security types and missing bars. Broker/individual prices do not establish external display or redistribution rights.

## 2. Zero data-subscription cost

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Yahoo / yfinance | Available .L listings; AZN.L sampled; total universe unverified | Daily history by explicit dates; recent 1/2/5/15/30/60/90-minute bars, instrument-dependent | During-session data; exact venue delay not established by sample | No published stable unofficial request quota | One ticker per underlying chart request; multi-ticker library calls fan out; see payload tests | No data API charge; source terms and personal-use context apply | [Source and behavior](https://github.com/ranaroussi/yfinance/blob/main/yfinance/scrapers/history.py) |
| Stooq historical downloads | Selected UK listings; full LSE universe not verified | Daily CSV/history; exact earliest dates vary | Historical/EOD; release SLA unresolved | No stable published API quota verified | Ticker or archive downloads; hard cap unresolved | Public/research source; validate current symbol coverage and terms | [Overview](https://www.quantstart.com/articles/an-introduction-to-stooq-pricing-data/) |
| Marketstack Free | Eligible LSE/global EOD catalogue; free UK-symbol entitlement must be tested | Daily; one year | EOD; exact LSE release time unresolved | 100 symbol-request units/month | Symbol/date query; batching costs per symbol; row max unresolved | Free API key; no free UK minute archive established | [Pricing / US intraday scope](https://marketstack.com/pricing) · [Per-symbol billing](https://marketstack.com/faq) |
| Yahoo downloader: global-eod-market-data | User-provided LSE symbol list; no maintained whole-market guarantee | Daily OHLCV downloaded from Yahoo | Runs when user schedules it | Underlying Yahoo throttling; GitHub code adds no new quota | CSV exports; same underlying per-ticker retrieval | Free code, not an independent historical archive/licence | [Repository](https://github.com/JaiswalGunjan/global-eod-market-data) |
| EODHD / Twelve Data / Alpha Vantage trials | Target-country free OHLCV entitlement unverified | Endpoint/plan-dependent; no full-market free claim | Not established | 20/day / 800 credits/day / 25/day respectively | Bar/symbol cap requires endpoint verification | UK symbol and endpoint free entitlement must be demonstrated | [Provider](https://eodhd.com/pricing/) |

## 3. Paid price points, ascending

Only evidenced prices are assigned a bracket. Vendors with unresolved fees appear in section 4. Prices are compared within their stated entitlements; a larger plan can buy history or capacity without improving freshness.

### 3.1. Approximately ₹118.13/month — IBKR LSE UK or International separately

Published price **GBP 1.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| IBKR LSE UK L1 | LSE UK entitled stocks | Historical minute/daily bars where entitled; exact earliest date and interval window verify | Live subscribed quotes; historical bars separate | 100 market-data-line baseline; history pacing applies | Single-contract historical request; bar-size/window limits; no all-market bulk promise | GBP1/month, nonprofessional; funded broker account, API eligibility and use restrictions apply | [Subscription prices](https://investors.interactivebrokers.com/en/pricing/market-data-pricing.php) · [Historical pacing](https://www.interactivebrokers.com/campus/?p=260244) |
| IBKR LSE International L1 | LSE International entitled stocks | Historical minute/daily bars where entitled; exact earliest date and interval window verify | Live subscribed quotes; historical bars separate | 100 market-data-line baseline; history pacing applies | Single-contract historical request; bar-size/window limits; no all-market bulk promise | GBP1/month, nonprofessional; funded broker account, API eligibility and use restrictions apply | [Subscription prices](https://investors.interactivebrokers.com/en/pricing/market-data-pricing.php) · [Historical pacing](https://www.interactivebrokers.com/campus/?p=260244) |

### 3.2. Approximately ₹236.26/month — IBKR LSE UK + International

Published price **GBP 2.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| IBKR LSE combined | LSE UK plus International | Historical minute/daily bars where entitled; exact earliest date and interval window verify | Live subscribed quotes; historical bars separate | 100 market-data-line baseline; history pacing applies | Single-contract historical request; bar-size/window limits; no all-market bulk promise | Calculated GBP1+GBP1; nonprofessional; funded broker account, API eligibility and use restrictions apply | [Subscription prices](https://investors.interactivebrokers.com/en/pricing/market-data-pricing.php) · [Historical pacing](https://www.interactivebrokers.com/campus/?p=260244) |

### 3.3. Approximately ₹922.22/month — Marketstack Basic

Published price **USD 9.99/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Marketstack Basic | Supported London EOD listings | Daily; 10-year history tier; do not infer UK minute data from US intraday feature | EOD; exact after-close delay unverified | 10,000 symbol-request units/month | Batch costs per symbol; page max unverified | Monthly subscription; validate exact LSE symbols | [Pricing / US intraday scope](https://marketstack.com/pricing) · [Per-symbol billing](https://marketstack.com/faq) |

### 3.4. Approximately ₹1,530.88/month — EODHD EOD annual

Published price **USD 199.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EODHD EOD | LSE catalogue; verify active/delisted stock universe | Daily OHLCV; history per listing | EOD and delayed quote products; no guaranteed live UK bars | 100,000 call units/day; 1,000 requests/min | Ticker history costs 1 call; exchange-day bulk costs 100 | Personal package; product display/commercial contract separate | [Pricing](https://eodhd.com/pricing/) · [Limits](https://eodhd.com/financial-apis/api-limits) · [LSE support](https://eodhd.com/financial-apis/exchanges-api-list-of-tickers-and-trading-hours) |

### 3.5. Approximately ₹1,845.36/month — EODHD EOD monthly

Published price **USD 19.99/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EODHD EOD | LSE catalogue; verify active/delisted stock universe | Daily OHLCV; history per listing | EOD and delayed quote products; no guaranteed live UK bars | 100,000 call units/day; 1,000 requests/min | Ticker history costs 1 call; exchange-day bulk costs 100 | Personal package; product display/commercial contract separate | [Pricing](https://eodhd.com/pricing/) · [Limits](https://eodhd.com/financial-apis/api-limits) · [LSE support](https://eodhd.com/financial-apis/exchanges-api-list-of-tickers-and-trading-hours) |

### 3.6. Approximately ₹1,915.52/month — FinancialData.net Standard annual

Published price **USD 249.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Standard | United Kingdom symbols listed in supported market catalogue | 20+ years daily; 10+ years minute for eligible symbols | Historical; current-week minute endpoint requires Premium | 10 requests/second; other caps unverified | 300 bars/page; offset; minute query specifies ticker and date | Exact universe/retention and product rights require validation | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.7. Approximately ₹2,677.11/month — FinancialData.net Standard monthly

Published price **USD 29.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Standard | United Kingdom symbols listed in supported market catalogue | 20+ years daily; 10+ years minute for eligible symbols | Historical; current-week minute endpoint requires Premium | 10 requests/second; other caps unverified | 300 bars/page; offset; minute query specifies ticker and date | Exact universe/retention and product rights require validation | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.8. Approximately ₹4,523.39/month — FMP Premium annual

Published price **USD 588.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FMP Premium | Current price endpoint matrix includes UK | Daily and entitled higher intervals; 30+ year headline history | Exact market-data delay verify | 750/min; 50 GB/trailing 30 days | Daily full endpoint ≤5,000 records | Annual payment; 1-minute API entitlement confirm | [Tier coverage](https://site.financialmodelingprep.com/pricing-plans) · [EOD response cap](https://site.financialmodelingprep.com/developer/docs/stable/historical-price-eod-full) |

### 3.9. Approximately ₹4,608.01/month — FinancialData.net Premium annual

Published price **USD 599.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Premium | United Kingdom supported symbols; not all listings guaranteed | Standard history plus latest/current-week minute prices | Current-week minute data; exact live latency unverified | 30 requests/second | 300 records/page; offset pagination | Separate source/venue and display terms require check | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.10. Approximately ₹4,614.78/month — Marketstack Professional

Published price **USD 49.99/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Marketstack Professional | Supported London EOD listings | Daily; 15+ years; do not infer UK minute data from US intraday feature | EOD; exact after-close delay unverified | 100,000 symbol-request units/month | Batch costs per symbol; page max unverified | Monthly subscription; validate exact LSE symbols | [Pricing / US intraday scope](https://marketstack.com/pricing) · [Per-symbol billing](https://marketstack.com/faq) |

### 3.11. Approximately ₹6,369.67/month — FinancialData.net Premium monthly

Published price **USD 69.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Premium | United Kingdom supported symbols; not all listings guaranteed | Standard history plus latest/current-week minute prices | Current-week minute data; exact live latency unverified | 30 requests/second | 300 records/page; offset pagination | Separate source/venue and display terms require check | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.12. Approximately ₹9,139.09/month — FMP Ultimate annual

Published price **USD 1,188.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FMP Ultimate | Global chart matrix includes UK | One-minute and higher entitled charts; 30+ year headline | Exact LSE freshness verify | 3,000/min; 150 GB/trailing 30 days | Daily endpoint ≤5,000; intraday cap separate | Annual payment; display agreement separate | [Tier coverage](https://site.financialmodelingprep.com/pricing-plans) · [EOD response cap](https://site.financialmodelingprep.com/developer/docs/stable/historical-price-eod-full) |

### 3.13. Approximately ₹9,993.00/month — FinancialData.net Professional annual

Published price **USD 1,299.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Professional | United Kingdom supported stock symbols; validate universe | Premium historical/minute endpoint scope; no extra history assumed | Latest-minute route; exact venue latency unverified | 30 requests/second; other caps unverified | 300 records/page; offset pagination | Internal commercial use advertised; verify venue conditions | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.14. Approximately ₹13,754.80/month — FinancialData.net Professional monthly

Published price **USD 149.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Professional | United Kingdom supported stock symbols; validate universe | Premium historical/minute endpoint scope; no extra history assumed | Latest-minute route; exact venue latency unverified | 30 requests/second; other caps unverified | 300 records/page; offset pagination | Internal commercial use advertised; verify venue conditions | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.15. Approximately ₹13,846.19/month — Marketstack Business

Published price **USD 149.99/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Marketstack Business | Supported London EOD listings | Daily; 15+ years; do not infer UK minute data from US intraday feature | EOD; exact after-close delay unverified | 500,000 symbol-request units/month | Batch costs per symbol; page max unverified | Monthly subscription; validate exact LSE symbols | [Pricing / US intraday scope](https://marketstack.com/pricing) · [Per-symbol billing](https://marketstack.com/faq) |

### 3.16. Approximately ₹19,993.69/month — FinancialData.net Enterprise annual

Published price **USD 2,599.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Enterprise | United Kingdom supported stock symbols; validate universe | Premium historical/minute endpoint scope; no extra history assumed | Latest-minute route; exact venue latency unverified | 50 requests/second; other caps unverified | 300 records/page; offset pagination | External commercial/display/redistribution advertised; exact exchange rights confirm | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.17. Approximately ₹27,601.91/month — FinancialData.net Enterprise monthly

Published price **USD 299.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Enterprise | United Kingdom supported stock symbols; validate universe | Premium historical/minute endpoint scope; no extra history assumed | Latest-minute route; exact venue latency unverified | 50 requests/second; other caps unverified | 300 records/page; offset pagination | External commercial/display/redistribution advertised; exact exchange rights confirm | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.18. Approximately ₹46,064.73/month — EODHD commercial internal

Published price **USD 499.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EODHD commercial internal | Contracted LSE/global symbols | Historical/EOD and included datasets; higher price does not ensure UK live feed | EOD/delayed unless explicitly licensed otherwise | 100,000 call units/day | Bulk retrieval by exchange; endpoint limits remain | Corporate server download listed as optional +$200/month | [Commercial plans](https://eodhd.com/commercial-pricing) |

### 3.19. Approximately ₹64,527.55/month — EODHD internal + server download

Published price **USD 699.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EODHD internal + server download | Contracted LSE/global symbols | Historical/EOD and included datasets; higher price does not ensure UK live feed | EOD/delayed unless explicitly licensed otherwise | 100,000 call units/day | Bulk retrieval by exchange; endpoint limits remain | Calculated $499+$200/month; internal-server use, confirm scope | [Commercial plans](https://eodhd.com/commercial-pricing) |

### 3.20. Approximately ₹230,692.91/month — EODHD commercial enterprise

Published price **USD 2,499.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EODHD commercial enterprise | Contracted LSE/global symbols | Historical/EOD and included datasets; higher price does not ensure UK live feed | EOD/delayed unless explicitly licensed otherwise | Advertised unlimited calls; contract technical limits remain | Bulk retrieval by exchange; endpoint limits remain | Server delivery included; exact external distribution rights confirm | [Commercial plans](https://eodhd.com/commercial-pricing) |

## 4. Quote required, unresolved price or unconfirmed access

These sources stay in the inventory, with no invented price or free-production entitlement. “Unresolved” is not unlimited access.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| London Stock Exchange direct | Licensed LSE universe/segments | EOD daily summary; tick/order-book separately purchased | After-close files or subscribed feed | Contract-specific | Single-date / historical period files | Quote required; Main Market/AIM/international universe specify | [Evidence](https://www.londonstockexchange.com/en/markets-products/market-data/historical-analytics-data-products) |
| EODData | Explicit LSE product | Daily history files; yearly archives | EOD | Subscription-dependent | Yearly ZIP/history package; dates by selected purchase | One-off columns quote different history lengths; exact package price unresolved | [Evidence](https://www.eoddata.com/products/historicaldata.aspx) |
| Leeway | London LSE explicitly supported | Historical OHLCV endpoint and intraday offering | Endpoint-specific | Current UK free/paid quota unresolved | historicalquotes API; hard cap unresolved | Free product existence does not prove free UK OHLCV | [Evidence](https://leeway.tech/en/api-doc/intraday) |
| QuoteMedia | LSE Level 1 | EOD/historical from 2003 advertised | REST/WebSocket by package | Contract-specific | Symbol/date/feed-specific | Commercial quote | [Evidence](https://www.quotemedia.com/data-coverage/exchange-support/london-stock-exchange-lse-level-1) |
| Finnhub LSE delayed Level 1 | Explicit LSE product | Candles/quotes per entitlement | Delayed product; exact agreement | Plan-specific | Historical symbol/range; cap confirm | Free US quota does not unlock this product | [Evidence](https://api.finnhub.io/pricing) |
| Twelve Data | Eligible UK exchange package | Daily/minute where entitled; ≤5,000 outputsize | UK feed/venue-specific | Plan credits; batching charged per symbol | 5,000 outputsize plus date windows | Exact cheapest UK package and add-ons unresolved | [Evidence](https://twelvedata.com/pricing) |
| Saxo OpenAPI | Account-permitted equities / CFDs must be distinguished | Chart bars and streaming | By exchange entitlement | Default 120/min per service group/session | Up to 1,200 chart samples/request | Account/subscriptions; volume/source definition check | [Evidence](https://www.developer.saxo/openapi/referencedocs/chart/v3/charts/get__chart) |
| Interactive Brokers | Account-entitled UK equities | Historical bars and streams | Delayed/live by paid entitlement | 100 data-line baseline; history pacing applies | Small-bar history limits; no whole-market free snapshot promise | Broker account and LSE subscription conditions | [Evidence](https://www.interactivebrokers.com/en/pricing/market-data-pricing.php?menu=B) |
| IG | Broker instruments, often CFD/spread-bet | Historical bid/ask and stream | Broker market quote | Account API quota | Timeframe-dependent history; cap unresolved | Price/volume may differ from traded exchange shares | [Evidence](https://www.ig.com/uk/trading-platforms/trading-apis) |
| Dukascopy | Stock/CFD products; select correct instrument | History and JForex feeds | By feed/entitlement | Unresolved; some S3 costs requester-pays | Files/API/terminal routes differ | Do not treat CFD tick volume as exchange traded volume | [Evidence](https://wiki.dukascopy.com/en/development/data-export) |
| Finage | UK venue offering must be confirmed | Stock aggregate APIs advertised globally | Feed-dependent | Quote required | Hard payload cap unresolved | Verify direct LSE coverage and data origin | [Evidence](https://finage.co.uk/product/stocks) |
| LSEG / ICE / FactSet / Bloomberg / Xignite | Licensed UK venues | Daily/minute/tick and corporate actions by package | Contracted live/delayed/history | Contract quotas | API/file/bulk delivery | Enterprise/display licences and user count affect price | [Evidence](https://developer.ice.com/fixed-income-data-services/catalog/london-stock-exchange-lse) |

## 5. Payload and collection examples

- **Zero-cost daily research:** Yahoo returned five daily bars for AZN.L in a test. This verifies one working listing, not every London security or a durable quota. Stooq and global trial endpoints need actual UK sample validation.
- **One-ticker history versus whole-market files:** global EOD APIs may return a listing's history in one or more pages. EODData annual ZIPs and LSE date/period purchases can avoid thousands of symbol calls.
- **FinancialData.net pagination:** the paid international daily endpoint lists London support and 300 bars/page; a 20-year history at 252 sessions/year needs about 17 calls per ticker, assuming complete data. Its free international symbol list is not free international price history.
- **Currency:** UK security prices may be in GBX while reporting currency is GBP. Preserve quotation units before combining sources or converting values.
- **Paid next step:** Marketstack's published Basic monthly fee is lower than the listed all-world historical options, but its free/paid London symbol eligibility and EOD quality still need account checks. Buying its US intraday feature does not establish minute bars for London.

## 6. Evidence, caveats and selection notes

Companies House is a company/filing source, not an OHLCV feed. UK index quotes, CFDs, exchange-listed stocks and consolidated traded volume are distinct datasets. Keep those definitions consistent between backfill and live updates.

FinancialData.net lists London in its Standard international-price endpoint; its API product is different from Financial Datasets AI. Its current-week minute endpoint is Premium. Paid global packages are listed here when their UK route is evidenced; rows still identify the universe and latency that need verification.

Longer-history and enterprise providers include LSEG equity OHLCV, ICE Consolidated History, FactSet Global Prices, Bloomberg Data License and Xignite GlobalHistorical. [LSEG](https://www.lseg.com/en/data-catalogue/equities/pricing/equities-equities-unit-eod-historical-data) · [FactSet](https://developer.factset.com/api-catalog/factset-global-prices-api) · [Bloomberg](https://professional.bloomberg.com/products/data/data-license) · [Xignite](https://www.xignite.com/product/historical-stock-prices/)

See the [index](../ohlcv-data-sources.md) for the shared Yahoo tests, pricing conventions and source-selection checklist.
