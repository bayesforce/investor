# Mainland China OHLCV price ladder

Reviewed 19 December 2026. Shanghai/Shenzhen A-shares are the core scope; Beijing needs separate coverage confirmation. Hong Kong listings and US ADRs are distinct.

## 1. Reading this comparison

Every price-point table uses the same eight columns. **Daily** means one bar for a trading session. **One-minute** means separate bars within that session. Publication after the close does not change a daily file into intraday history. “Not established” identifies a field this research has not verified.

Prices are sorted by approximate **INR monthly equivalent**, with the vendor's original currency and payment schedule shown. Annual subscriptions require the full annual payment. Tax, exchange fees, account costs and payment FX can increase the invoice. The comparison uses [ECB rates dated 18 December 2026](https://www.ecb.europa.eu/stats/shared/pdf/eurofxref.pdf), as recorded in the [index](../ohlcv-data-sources.md#price-conversion). Account-holder free APIs mean zero additional API subscription charge; check account eligibility and other costs. Public downloads, trials and community copies have their access conditions stated in the table.

Coverage is per venue/security/series. A full-market claim still requires checking delisted listings, suspended securities, security types and missing bars. Broker/individual prices do not establish external display or redistribution rights.

## 2. Zero data-subscription cost

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tushare 120-point tier | Supported mainland A-shares; symbol/date filters | Unadjusted daily OHLCV; instrument history varies | Trading-day daily data loaded about 15:00–16:00 China time | 50 calls/min; tier table lists 8,000/day | Daily endpoint lists up to 6,000 rows/call; validate free-account entitlement | Token and minimum points/eligibility required | [Entitlements and prices](https://tushare.pro/document/1?doc_id=290) · [Daily endpoint](https://tushare.pro/document/2?doc_id=27) |
| BaoStock | Supported Shanghai/Shenzhen A-shares | Daily/week/month; 5/15/30/60-minute historical bars | Post-close/research history; exact latest release time unverified | No universal current quota verified | Single symbol/date range; iterable results; hard cap unverified | Free-oriented service; history and overseas availability validate | [API docs](https://github.com/zxygithub/baostock/blob/master/docs/pythonAPI.md) |
| AKShare — Eastmoney / Sina / Tencent adapters | Source-dependent mainland listings | Daily and some minute history; each adapter has separate retention | Some snapshots update during session; complete-bar publication depends upstream | No documented stable quota across upstream sites | Symbol/date range or source snapshots; limits per adapter | Free software; upstream rights, throttling and changes apply | [Current project](https://github.com/akfamily/akshare) |
| Pytdx / Tongdaxin protocol | Supported mainland symbols/server | Historical K-line categories; depth server-dependent | History/snapshots; no latency SLA established | No universal current quota verified | Maximum 800 bars/request; offset pagination | Community protocol access, not an independent exchange licence | [API reference](https://pytdx-docs.readthedocs.io/zh-cn/latest/pytdx_hq/) |
| Yahoo / yfinance | Available .SS / .SZ listings; 600519.SS sampled; total universe unverified | Daily history by explicit dates; recent 1/2/5/15/30/60/90-minute bars, instrument-dependent | During-session data; exact venue delay not established by sample | No published stable unofficial request quota | One ticker per underlying chart request; multi-ticker library calls fan out; see payload tests | No data API charge; source terms and personal-use context apply | [Source and behavior](https://github.com/ranaroussi/yfinance/blob/main/yfinance/scrapers/history.py) |
| Community: TraderHarness dataset | Maintainer claims full-market A-share release; audit actual symbols | Five years of daily and five-minute data claimed | Static/backtest release; update cadence unverified | Repository/download-host limits | Dataset packages; size and completeness unverified independently | Check publication, provenance and original data terms | [Dataset notes](https://github.com/HephaestLab/TraderHarness/blob/main/docs/data.md) |

## 3. Paid price points, ascending

Only evidenced prices are assigned a bracket. Vendors with unresolved fees appear in section 4. Prices are compared within their stated entitlements; a larger plan can buy history or capacity without improving freshness.

### 3.1. Approximately ₹92.31/month — IBKR Shanghai snapshot, IBKR Shenzhen snapshot

Published price **USD 1.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| IBKR Shanghai snapshot | Eligible Shanghai via HKEx, five-second snapshots | Periodic quote snapshots; not a verified complete interval-OHLCV archive | During-session snapshot cadence; not every trade | 100 market-data-line baseline; history pacing applies | Quote subscription; minute OHLCV/volume history entitlement unverified | Base display subscription; API/alternative display may require USD5 product; Resident, account and alternative-display/API permissions must be checked; funded broker account, API eligibility and use restrictions apply | [Subscription prices](https://investors.interactivebrokers.com/en/pricing/market-data-pricing.php) · [Historical pacing](https://www.interactivebrokers.com/campus/?p=260244) |
| IBKR Shenzhen snapshot | Eligible Shenzhen via HKEx, three-second snapshots | Periodic quote snapshots; not a verified complete interval-OHLCV archive | During-session snapshot cadence; not every trade | 100 market-data-line baseline; history pacing applies | Quote subscription; minute OHLCV/volume history entitlement unverified | Base display subscription; API/alternative display may require USD5 product; Resident, account and alternative-display/API permissions must be checked; funded broker account, API eligibility and use restrictions apply | [Subscription prices](https://investors.interactivebrokers.com/en/pricing/market-data-pricing.php) · [Historical pacing](https://www.interactivebrokers.com/campus/?p=260244) |

### 3.2. Approximately ₹229.51/month — Tushare 2,000-point annual

Published price **CNY 200.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tushare 2,000+ points | Mainland endpoint-supported universe | Daily and endpoint-specific datasets; points do not include minute permissions | Daily after local close | 200/min; 100,000/day per API | Daily endpoint ≤6,000 rows; date/symbol filters | Personal yearly payment; corporate charges differ | [Entitlements and prices](https://tushare.pro/document/1?doc_id=290) · [Daily endpoint](https://tushare.pro/document/2?doc_id=27) |

### 3.3. Approximately ₹461.57/month — IBKR Shanghai alternative display snapshot, IBKR Shenzhen alternative display snapshot

Published price **USD 5.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| IBKR Shanghai alternative display snapshot | Eligible Shanghai via HKEx, alternative display | Periodic quote snapshots; not a verified complete interval-OHLCV archive | During-session snapshot cadence; not every trade | 100 market-data-line baseline; history pacing applies | Quote subscription; minute OHLCV/volume history entitlement unverified | Resident, account and alternative-display/API permissions must be checked; funded broker account, API eligibility and use restrictions apply | [Subscription prices](https://investors.interactivebrokers.com/en/pricing/market-data-pricing.php) · [Historical pacing](https://www.interactivebrokers.com/campus/?p=260244) |
| IBKR Shenzhen alternative display snapshot | Eligible Shenzhen via HKEx, alternative display | Periodic quote snapshots; not a verified complete interval-OHLCV archive | During-session snapshot cadence; not every trade | 100 market-data-line baseline; history pacing applies | Quote subscription; minute OHLCV/volume history entitlement unverified | Resident, account and alternative-display/API permissions must be checked; funded broker account, API eligibility and use restrictions apply | [Subscription prices](https://investors.interactivebrokers.com/en/pricing/market-data-pricing.php) · [Historical pacing](https://www.interactivebrokers.com/campus/?p=260244) |

### 3.4. Approximately ₹573.77/month — Tushare 5,000-point annual

Published price **CNY 500.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tushare 5,000+ points | Mainland endpoint-supported universe | Daily and endpoint-specific datasets; points do not include minute permissions | Daily after local close | 500/min; routine data no daily total listed | Daily endpoint ≤6,000 rows; date/symbol filters | Personal yearly payment; corporate charges differ | [Entitlements and prices](https://tushare.pro/document/1?doc_id=290) · [Daily endpoint](https://tushare.pro/document/2?doc_id=27) |

### 3.5. Approximately ₹1,147.54/month — Tushare 10,000-point annual

Published price **CNY 1,000.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tushare 10,000+ points | Mainland endpoint-supported universe | Daily and endpoint-specific datasets; points do not include minute permissions | Daily after local close | 500/min routine; special data 300/min | Daily endpoint ≤6,000 rows; date/symbol filters | Personal yearly payment; corporate charges differ | [Entitlements and prices](https://tushare.pro/document/1?doc_id=290) · [Daily endpoint](https://tushare.pro/document/2?doc_id=27) |

### 3.6. Approximately ₹1,721.31/month — Tushare 15,000-point annual

Published price **CNY 1,500.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tushare 15,000+ points | Mainland endpoint-supported universe | Daily and endpoint-specific datasets; points do not include minute permissions | Daily after local close | 500/min; special-data allowance expands | Daily endpoint ≤6,000 rows; date/symbol filters | Personal yearly payment; corporate charges differ | [Entitlements and prices](https://tushare.pro/document/1?doc_id=290) · [Daily endpoint](https://tushare.pro/document/2?doc_id=27) |

### 3.7. Approximately ₹1,845.36/month — EODHD EOD

Published price **USD 19.99/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EODHD EOD | Shanghai SHG / Shenzhen SHE catalogue; current exact universe validate | Daily OHLCV; depth per listing | After close; market-specific release lag unresolved | 100,000 call units/day; 1,000 requests/min | One-ticker history costs 1; exchange-day bulk costs 100 | Personal package; API history sample required | [SHG catalogue](https://eodhd.com/exchange/SHG) · [Price](https://eodhd.com/pricing/) |

### 3.8. Approximately ₹2,295.08/month — Tushare historical minute bars

Published price **CNY 2,000.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tushare historical-minute entitlement | Mainland equity endpoint universe; validate coverage | 1/5/15/30/60-minute history from 2009 | Historical; exact current-day release lag not established | 500 requests/min | 8,000 rows/request | Separate permission; CNY2,000/year personal | [Entitlements and prices](https://tushare.pro/document/1?doc_id=290) |

### 3.9. Approximately ₹2,400.17/month — IBKR Shenzhen L1, non-mainland resident

Published price **USD 26.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| IBKR Shenzhen L1, non-mainland resident | Eligible Shenzhen stocks, not all China guaranteed | Historical minute/daily bars where entitled; exact earliest date and interval window verify | Live subscribed quotes; historical bars separate | 100 market-data-line baseline; history pacing applies | Single-contract historical request; bar-size/window limits; no all-market bulk promise | Resident, account and alternative-display/API permissions must be checked; funded broker account, API eligibility and use restrictions apply | [Subscription prices](https://investors.interactivebrokers.com/en/pricing/market-data-pricing.php) · [Historical pacing](https://www.interactivebrokers.com/campus/?p=260244) |

### 3.10. Approximately ₹2,446.32/month — IBKR Shanghai L1, non-mainland resident

Published price **USD 26.50/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| IBKR Shanghai L1, non-mainland resident | Eligible Shanghai stocks, not all China guaranteed | Historical minute/daily bars where entitled; exact earliest date and interval window verify | Live subscribed quotes; historical bars separate | 100 market-data-line baseline; history pacing applies | Single-contract historical request; bar-size/window limits; no all-market bulk promise | Resident, account and alternative-display/API permissions must be checked; funded broker account, API eligibility and use restrictions apply | [Subscription prices](https://investors.interactivebrokers.com/en/pricing/market-data-pricing.php) · [Historical pacing](https://www.interactivebrokers.com/campus/?p=260244) |

### 3.11. Approximately ₹2,754.10/month — Tushare live daily bars

Published price **CNY 200.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tushare real-time daily entitlement | Provider says whole mainland market | One evolving daily OHLCV bar per security; not minute-bar history | During session, from 09:30 China time | 50 requests/min | Whole-market response advertised; verify row completeness | Personal CNY200/month; separate permission | [Entitlements and prices](https://tushare.pro/document/1?doc_id=290) |

### 3.12. Approximately ₹13,770.50/month — Tushare live minute bars

Published price **CNY 1,000.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tushare real-time-minute entitlement | Provider-supported mainland universe | 1/5/15/30/60-minute bars | Real time advertised; latency/SLA validate | 500 requests/min | Up to 300 companies per request | Personal CNY1,000/month; separate permission | [Entitlements and prices](https://tushare.pro/document/1?doc_id=290) |

### 3.13. Approximately ₹22,950.84/month — Tushare corporate historical-minute reference

Published price **CNY 20,000.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tushare corporate historical-minute reference | Mainland equity endpoint universe; validate coverage | 1/5/15/30/60-minute history from 2009 | Historical; exact current-day release lag not established | 500 requests/min | 8,000 rows/request | Calculated 10× personal tariff; confirm corporate storage/display contract | [Entitlements and prices](https://tushare.pro/document/1?doc_id=290) |

### 3.14. Approximately ₹137,705.03/month — Tushare corporate live-minute reference

Published price **CNY 10,000.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tushare corporate real-time-minute reference | Provider-supported mainland universe | 1/5/15/30/60-minute bars | Real time advertised; latency/SLA validate | 500 requests/min | Up to 300 companies per request | Calculated 10× personal tariff; confirm rights and capacity | [Entitlements and prices](https://tushare.pro/document/1?doc_id=290) |

## 4. Quote required, unresolved price or unconfirmed access

These sources stay in the inventory, with no invented price or free-production entitlement. “Unresolved” is not unlimited access.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SSE / CIIS | Shanghai A/B shares and indices | Daily EOD and tick/intraday historical products; history from 1990 | Daily files / subscribed feed | Yearly subscription; technical delivery limits by contract | CSV/history products, selected universe | Overseas subscribers through CIIS | [Source](https://english.sse.com.cn/markets/dataservice/products/) |
| Shenzhen / SSIC | Shenzhen instruments | Live, 15-minute-delayed and EOD services | By subscribed service | Quote required | Level 1/2 feed specification | Contracted rights | [Source](https://www.sse.org.cn/www/English/services/dataServices/index.html) |
| Ricequant RQData | A-shares and other entitled assets | Daily/minute/tick history plus live data | Daily updates / live by entitlement | Account transfer/quota limits | get_price supports batched instruments; exact cap unresolved | Trial/paid/overseas account check | [Source](https://www.ricequant.com/doc/rqdata/python/) |
| JoinQuant JQData | Mainland datasets | SDK and platform history | Trial window differs from paid | Account quota | Endpoint-specific | Provider-hosted copy says overseas IP access stopped Aug 2026; confirm directly | [Source](https://test.demo.joinquant.com/help/api/doc?id=10273&name=JQDatadoc) |
| XtQuant / MiniQMT | Broker-permitted mainland instruments | Local cached history, tick/minute/daily and subscriptions | Broker server / terminal feed | Account/server dependent | Download history, then local get_market_data_ex | Broker eligibility and local runtime required | [Source](https://dict.thinktrader.net/nativeApi/xtdata.html) |
| Futu / OpenD | Account/region-entitled A-share quotes; not assumed from HK access | Historical candles and live subscriptions | By quote entitlement | 60 historical requests/30 s; unique-stock quota account-based | 1,000 bars/page plus continuation key | Broker assets/activity/region restrictions | [Source](https://openapi.futunn.com/futu-api-doc/en/quote/request-history-kline.html) |
| Wind | Licensed mainland/global universe | Historical daily/minute/tick; live Level 2 | Paid live or historical service | Contract-specific | Client/enterprise API and feed | Institutional quote | [Source](https://www.wind.com.cn/mobile/ClientApi/en.html) |
| Eastmoney Choice / EMQuantAPI | Licensed mainland/global datasets | Historical and market-data SDK | Contracted service | Quota/price require quote | SDK method-specific | Different from public AKShare Eastmoney adapter | [Source](https://quantapi.eastmoney.com/Upload/EMQuantAPI_Java.pdf) |
| Eastmoney 掘金 / emquant platform | Account-entitled mainland symbols | History and live tick/bar SDK | FAQ describes approximately 3-second exchange pushes | FAQ describes 50 free subscriptions; current plan confirm | History endpoint cap unresolved | Different product from Choice licence | [Source](https://emquant.18.cn/help/doc/faq/book.pdf) |
| Tonghuashun iFinD | Licensed mainland datasets | Historical quote API/SDK | By contract | Unresolved | Symbol/indicator/range methods | Trial/paid application | [Source](https://quant.10jqka.com.cn/view/dataplatform/detail/419) |
| Tiingo | Published catalogue includes Chinese stocks | EOD history | EOD | Starter free 500 unique symbols/month; actual China entitlement unclear | Ticker/date range | Specific mainland venue/coverage unresolved | [Source](https://www.tiingo.com/about/pricing) |
| CNINFO | Public company chart pages | Historical / delayed charts | Website-specific | No verified reusable API quota | No verified licensed ingestion API | Viewing is not a bulk API entitlement | [Source](https://webapi.cninfo.com.cn/hq/klineAll-en.html?code=sz002415&hidePrice=true) |
| mootdx / Tiger / Longport | Technical/broker follow-up leads | Exact eligible mainland OHLCV offering not verified | Unresolved | Unresolved | Unresolved | Do not assume HK/US access includes mainland bars | [Source](https://support.longportapp.com/topics/base/stock-fields) |
| LSEG / ICE / FactSet / Bloomberg / Xignite | Contract-specific mainland universe | Historical/live institutional services | Service-dependent | Quote required | Feed/API/file contract | Overseas and distribution licence confirmation | [Source](https://www.ice.com/fixed-income-data-services/access-and-delivery/connectivity-and-feeds/ice-consolidated-history) |

## 5. Payload and collection examples

- **Free after-close daily universe:** Tushare's daily endpoint supports a trading-date filter and a 6,000-row cap. If the eligible universe exceeds that cap, split by symbols/date as supported. Do not equate 6,000 rows with 6,000 unique companies.
- **Long daily history:** 6,000 daily records are about 23.8 years at 252 sessions/year for one symbol, if the source and entitlement actually contain them.
- **Paid minute backfill:** an 8,000-row historical request can hold many trading days for one symbol, but the provider's date-range and eligibility rules also apply. The quoted CNY2,000 annual minute permission is separate from the CNY200 annual points tier.
- **Fresh daily versus intraday history:** the CNY200/month live-daily feed describes one evolving daily bar per security. Paying for it does not create a historical grid of minute bars. The separate CNY1,000/month minute product has a 300-company request limit.
- **Upgrade boundary:** cheap points tiers primarily increase throughput/dataset access. Confirm minute, live, corporate and overseas permissions explicitly before adding their capacities together.

## 6. Evidence, caveats and selection notes

Tushare's current tariff explicitly says corporate/institutional charges are ten times personal charges. The corporate rows show that published arithmetic as a reference, with commercial/redistribution terms still requiring confirmation. Extra point tiers can add non-OHLCV datasets with no improvement to the basic bar interval.

AKShare's current project renamed `stock_zh_a_hist` to `stock_zh_a_hist_em`; old recipes can call outdated interfaces. BaoStock/AKShare/Pytdx do not publish a single reliable request quota across all their upstream routes. Confirm volume units, suspension behavior, adjustment flags and original timestamps. Community samples are research leads, with no presumed ongoing update SLA.

FinancialData.net's published international list includes Hong Kong but did not establish mainland Shanghai/Shenzhen access in this review, so its inexpensive international plan is not claimed as a mainland solution.

See the [index](../ohlcv-data-sources.md) for the shared Yahoo tests, pricing conventions and source-selection checklist.
