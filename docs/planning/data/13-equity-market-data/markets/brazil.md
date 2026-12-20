# Brazil OHLCV price ladder

Reviewed 19 December 2026. B3 cash-equity prices, share classes, units, ETFs and BDRs must be identified separately.

## 1. Reading this comparison

Every price-point table uses the same eight columns. **Daily** means one bar for a trading session. **One-minute** means separate bars within that session. Publication after the close does not change a daily file into intraday history. “Not established” identifies a field this research has not verified.

Prices are sorted by approximate **INR monthly equivalent**, with the vendor's original currency and payment schedule shown. Annual subscriptions require the full annual payment. Tax, exchange fees, account costs and payment FX can increase the invoice. The comparison uses [ECB rates dated 18 December 2026](https://www.ecb.europa.eu/stats/shared/pdf/eurofxref.pdf), as recorded in the [index](../ohlcv-data-sources.md#price-conversion). Account-holder free APIs mean zero additional API subscription charge; check account eligibility and other costs. Public downloads, trials and community copies have their access conditions stated in the table.

Coverage is per venue/security/series. A full-market claim still requires checking delisted listings, suspended securities, security types and missing bars. Broker/individual prices do not establish external display or redistribution rights.

## 2. Zero data-subscription cost

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B3 COTAHIST | Market-wide historical records; filter common/preferred stocks vs other securities | Daily OHLCV; archives from 1986 | Historical/post-close files; exact daily publication time unresolved | Public downloads; no documented universal quota established | Annual ZIP contains full year of market records; fixed-width text | Unadjusted historical currency/quotation; public download rights checked separately | [Official downloads](https://www.b3.com.br/pt_br/market-data-e-indices/servicos-de-dados/market-data/historico/mercado-a-vista/cotacoes-historicas/) · [File layout](https://www.b3.com.br/data/files/65/50/AD/26/29C8B51095EE46B5790D8AA8/HistoricalQuotations_B3.pdf) |
| brapi Free | Supported B3 equity symbols; eligible universe verify | Daily, up to three months; no free minute entitlement established | Approximate 30-minute quote delay; bar latency verify | 1,000 requests/month | One asset/request; maximum bars/response unresolved | Free API key; no card | [Current annual prices](https://brapi.dev/pricing) · [Delay by plan](https://brapi.dev/faq/qual-a-diferenca-real-no-atraso-delay-dos-dados-entre-os-planos) |
| brapi tokenless demonstration | PETR4, MGLU3, VALE3, ITUB4 only | Sample quote/history access; not whole B3 | Demo/feed-specific | 20 requests/minute/IP for demo symbols | Sample-symbol endpoint; exact history entitlement test | Tokenless demo, separate from general 1,000/month plan | [FAQ](https://brapi.dev/faq/) |
| HG Brasil Free | B3 shares/funds/BDRs/ETFs in supported catalogue | One-minute history, 30 days; higher sampled intervals | Quotes refresh 15–45 minutes; history finalization lag unresolved | 30 requests/day; one simultaneous security | Ticker + date/date range; hard bar limit unresolved | Free key; plan eligibility for chosen symbol verify | [Current pricing](https://hgbrasil.com/pricing/?origin=finance) · [OHLCV endpoint](https://hgbrasil.com/docs/finance/history/) · [Quote timing](https://hgbrasil.com/docs/finance/) |
| Dados de Mercado public dumps | Adjusted B3 price-data archive; full equity universe verify | Five-year snapshots; full OHLCV field set unconfirmed | Updated weekly | Public files; reliable download quota unresolved | Weekly ZIP; fields/completeness must be inspected | Price research candidate; not yet confirmed complete OHLCV | [Dumps](https://api.dadosdemercado.com.br/dumps) |
| Yahoo / yfinance | Available .SA listings; PETR4.SA sampled; total universe unverified | Daily history by explicit dates; recent 1/2/5/15/30/60/90-minute bars, instrument-dependent | During-session data; exact venue delay not established by sample | No published stable unofficial request quota | One ticker per underlying chart request; multi-ticker library calls fan out; see payload tests | No data API charge; source terms and personal-use context apply | [Source and behavior](https://github.com/ranaroussi/yfinance/blob/main/yfinance/scrapers/history.py) |
| Community B3 historical JSON | Repackaged B3 public records; symbol completeness verify | Daily; archive depth depends on repository | Maintainer snapshot, no current-feed SLA | GitHub hosting; no provider quota | JSON/static files; inspect latest trading date | Derivative community copy; validate original B3 source | [Repository](https://github.com/cvscarlos/b3-api-dados-historicos) |
| b3quant / brasa tooling | Downloaded official B3 files selected by user | COTAHIST parser/downloader and research tooling | As fresh as underlying published files and collector | Upstream file limits; no independent data service | Local download/cache; complete file rather than symbol API | Free code; does not add minute history to daily source | [b3quant](https://github.com/renves/b3quant) · [brasa](https://github.com/wilsonfreitas/brasa/blob/main/docs/USER_GUIDE.md) |
| EODHD / Twelve Data / Alpha Vantage / FMP / Marketstack trials | Target-country free OHLCV entitlement unverified | Endpoint/plan-dependent; no full-market free claim | Not established | 20/day / 800 credits/day / 25/day / 250/day / 100/month | Bar/symbol cap requires endpoint verification | B3 stock-price free entitlement must be tested; FMP Basic sample-symbol restrictions apply | [Provider](https://eodhd.com/pricing/) |

## 3. Paid price points, ascending

Only evidenced prices are assigned a bracket. Vendors with unresolved fees appear in section 4. Prices are compared within their stated entitlements; a larger plan can buy history or capacity without improving freshness.

### 3.1. Approximately ₹649.24/month — HG Brasil Member

Published price **BRL 479.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| HG Brasil Member | Supported B3 securities; exact stock list verify | One-minute history: 90 days; sampled intervals to monthly | Quote refresh 15–45 minutes; history delay verify | 1,000/day; 5 simultaneous securities | Multi-ticker + date filters; hard bar cap not documented | Annual prepayment; simultaneous count is not a verified history batch size | [Current pricing](https://hgbrasil.com/pricing/?origin=finance) · [OHLCV endpoint](https://hgbrasil.com/docs/finance/history/) |

### 3.2. Approximately ₹1,137.19/month — HG Brasil Pro

Published price **BRL 839.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| HG Brasil Pro | Supported B3 securities; exact stock list verify | One-minute history: one year; sampled intervals to monthly | Quote refresh 15–45 minutes; history delay verify | 7,500/day; 10 simultaneous securities | Multi-ticker + date filters; hard bar cap not documented | Annual prepayment; simultaneous count is not a verified history batch size | [Current pricing](https://hgbrasil.com/pricing/?origin=finance) · [OHLCV endpoint](https://hgbrasil.com/docs/finance/history/) |

### 3.3. Approximately ₹1,626.36/month — brapi Startup

Published price **BRL 1,199.90/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| brapi Startup | Supported B3 universe; validate security types | Daily: one year; 1-minute: seven days | Quote delay 15-minute; history update lag separate | 150,000 requests/month | 10 assets/request; hard bar cap unresolved | Annual prepayment; archive files on Pro/Business; current offer verify | [Current annual prices](https://brapi.dev/pricing) · [Delay by plan](https://brapi.dev/faq/qual-a-diferenca-real-no-atraso-delay-dos-dados-entre-os-planos) |

### 3.4. Approximately ₹1,897.45/month — brapi Pro

Published price **BRL 1,399.90/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| brapi Pro | Supported B3 universe; validate security types | Daily: 10+ years; 1-minute: seven days | Quote delay five-minute; history update lag separate | 500,000 requests/month | 20 assets/request; hard bar cap unresolved | Annual prepayment; archive files on Pro/Business; current offer verify | [Current annual prices](https://brapi.dev/pricing) · [Delay by plan](https://brapi.dev/faq/qual-a-diferenca-real-no-atraso-delay-dos-dados-entre-os-planos) |

### 3.5. Approximately ₹1,915.52/month — FinancialData.net Standard annual

Published price **USD 249.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Standard | Brazil symbols listed in supported market catalogue | 20+ years daily; 10+ years minute for eligible symbols | Historical; current-week minute endpoint requires Premium | 10 requests/second; other caps unverified | 300 bars/page; offset; minute query specifies ticker and date | Exact universe/retention and product rights require validation | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.6. Approximately ₹2,438.39/month — HG Brasil Startup

Published price **BRL 1,799.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| HG Brasil Startup | Supported B3 securities; exact stock list verify | One-minute history: three years; sampled intervals to monthly | Quote refresh 15–45 minutes; history delay verify | 25,000/day; 25 simultaneous securities | Multi-ticker + date filters; hard bar cap not documented | Annual prepayment; simultaneous count is not a verified history batch size | [Current pricing](https://hgbrasil.com/pricing/?origin=finance) · [OHLCV endpoint](https://hgbrasil.com/docs/finance/history/) |

### 3.7. Approximately ₹2,677.11/month — FinancialData.net Standard monthly

Published price **USD 29.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Standard | Brazil symbols listed in supported market catalogue | 20+ years daily; 10+ years minute for eligible symbols | Historical; current-week minute endpoint requires Premium | 10 requests/second; other caps unverified | 300 bars/page; offset; minute query specifies ticker and date | Exact universe/retention and product rights require validation | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.8. Approximately ₹4,608.01/month — FinancialData.net Premium annual

Published price **USD 599.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Premium | Brazil supported symbols; not all listings guaranteed | Standard history plus latest/current-week minute prices | Current-week minute data; exact live latency unverified | 30 requests/second | 300 records/page; offset pagination | Separate source/venue and display terms require check | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.9. Approximately ₹6,369.67/month — FinancialData.net Premium monthly

Published price **USD 69.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Premium | Brazil supported symbols; not all listings guaranteed | Standard history plus latest/current-week minute prices | Current-week minute data; exact live latency unverified | 30 requests/second | 300 records/page; offset pagination | Separate source/venue and display terms require check | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.10. Approximately ₹8,131.13/month — HG Brasil Enterprise I

Published price **BRL 5,999.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| HG Brasil Enterprise I | Supported B3 securities; exact stock list verify | One-minute history: ten years; sampled intervals to monthly | Quote refresh 15–45 minutes; history delay verify | 100,000/day; 50 simultaneous securities | Multi-ticker + date filters; hard bar cap not documented | Annual prepayment; simultaneous count is not a verified history batch size | [Current pricing](https://hgbrasil.com/pricing/?origin=finance) · [OHLCV endpoint](https://hgbrasil.com/docs/finance/history/) |

### 3.11. Approximately ₹9,993.00/month — FinancialData.net Professional annual

Published price **USD 1,299.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Professional | Brazil supported stock symbols; validate universe | Premium historical/minute endpoint scope; no extra history assumed | Latest-minute route; exact venue latency unverified | 30 requests/second; other caps unverified | 300 records/page; offset pagination | Internal commercial use advertised; verify venue conditions | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.12. Approximately ₹13,754.80/month — FinancialData.net Professional monthly

Published price **USD 149.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Professional | Brazil supported stock symbols; validate universe | Premium historical/minute endpoint scope; no extra history assumed | Latest-minute route; exact venue latency unverified | 30 requests/second; other caps unverified | 300 records/page; offset pagination | Internal commercial use advertised; verify venue conditions | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.13. Approximately ₹16,263.62/month — HG Brasil Enterprise II

Published price **BRL 11,999.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| HG Brasil Enterprise II | Supported B3 securities; exact stock list verify | One-minute history: ten years; sampled intervals to monthly | Quote refresh 15–45 minutes; history delay verify | 200,000/day; 75 simultaneous securities | Multi-ticker + date filters; hard bar cap not documented | Annual prepayment; simultaneous count is not a verified history batch size | [Current pricing](https://hgbrasil.com/pricing/?origin=finance) · [OHLCV endpoint](https://hgbrasil.com/docs/finance/history/) |

### 3.14. Approximately ₹18,975.67/month — brapi Business

Published price **BRL 13,999.90/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| brapi Business | Supported B3 universe; validate security types | Daily: 10+ years; 1-minute: one month | Quote delay unverified; history update lag separate | 10 million requests/month | 100 assets/request; hard bar cap unresolved | Annual prepayment; archive files on Pro/Business; current offer verify | [Current annual prices](https://brapi.dev/pricing) · [Delay by plan](https://brapi.dev/faq/qual-a-diferenca-real-no-atraso-delay-dos-dados-entre-os-planos) |

### 3.15. Approximately ₹19,993.69/month — FinancialData.net Enterprise annual

Published price **USD 2,599.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Enterprise | Brazil supported stock symbols; validate universe | Premium historical/minute endpoint scope; no extra history assumed | Latest-minute route; exact venue latency unverified | 50 requests/second; other caps unverified | 300 records/page; offset pagination | External commercial/display/redistribution advertised; exact exchange rights confirm | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.16. Approximately ₹27,601.91/month — FinancialData.net Enterprise monthly

Published price **USD 299.00/month**.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FinancialData.net Enterprise | Brazil supported stock symbols; validate universe | Premium historical/minute endpoint scope; no extra history assumed | Latest-minute route; exact venue latency unverified | 50 requests/second; other caps unverified | 300 records/page; offset pagination | External commercial/display/redistribution advertised; exact exchange rights confirm | [Endpoint entitlements](https://financialdata.net/documentation) · [Pricing](https://financialdata.net/pricing) |

### 3.17. Approximately ₹40,661.09/month — HG Brasil Enterprise III

Published price **BRL 29,999.00/year** (full annual prepayment).

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| HG Brasil Enterprise III | Supported B3 securities; exact stock list verify | One-minute history: ten years; sampled intervals to monthly | Quote refresh 15–45 minutes; history delay verify | 500,000/day; 100 simultaneous securities | Multi-ticker + date filters; hard bar cap not documented | Annual prepayment; simultaneous count is not a verified history batch size | [Current pricing](https://hgbrasil.com/pricing/?origin=finance) · [OHLCV endpoint](https://hgbrasil.com/docs/finance/history/) |

## 4. Quote required, unresolved price or unconfirmed access

These sources stay in the inventory, with no invented price or free-production entitlement. “Unresolved” is not unlimited access.

| Vendor / plan | Stock coverage | Bar interval and history | Freshness / publication | Quota / concurrent symbols | Maximum per request or file | Access and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B3 UP2DATA / OnDemand | Contracted B3 datasets | Reference/history dataset-specific; granularity quote | Contracted schedule / historical purchase | Contract-specific | Files/downloads; exact equity dataset specify | Corporate contract vs individual OnDemand purchase differ | [Evidence](https://b3.com.br/en_us/market-data-and-indices/data-services/up2data/faq/contracting-and-prices.htm) |
| Dados de Mercado API | Authenticated ticker-price coverage | Quotes/history endpoint; full OHLCV confirm | API schedule by product | Account arrangement; public cap unresolved | /v1/tickers/{ticker}/quotes; hard cap unresolved | Public dumps differ from paid/authenticated endpoint | [Evidence](https://api.dadosdemercado.com.br/api/docs/bolsa/cotacoes) |
| Cedro / Market Data Cloud | Licensed B3 price feed | Historical/live/delayed; REST/stream/files | Contracted live/delayed | Quote required | Candle window, history depth and bulk quote | Authorized-provider terms; commercial display specify | [Evidence](https://cedrotech.com/apis-market-data-cedro/) |
| Nelogica Data Solution / ProfitDLL | Broker/contract-supported B3 stocks | Historical trades/live callbacks; historical database separate | Live/history product-specific | DLL/session contract | Local runtime; exact historical payload quote | Paid commercial contract; not a verified free REST service | [Evidence](https://use.nelogica.com.br/pr-lead-lp-data-solution-aon-enterprise) |
| Economatica | Brazil stocks, including delisted; history from 1986 | EOD and price/fundamental API products | EOD / contracted delivery | Quote required | Dataset/export/API cap quote | Corporate/B2B arrangements; verify full OHLCV fields | [Evidence](https://www.economatica.com/en/faq) |
| Comdinheiro | Licensed Brazilian financial data | Programmatic financial-data product; OHLCV scope confirm | Contract-specific | Quote required | API/export cap unresolved | UP2DATA references do not establish a free data licence | [Evidence](https://www.comdinheiro.com.br/Download/20231110_TERMOS%20DE%20USO%20-%20COMDINHEIRO%20-%20VF.pdf) |
| Broker-provided MetaTrader 5 | Exchange-traded B3 stocks only where broker feed supports them | Python copy_rates_range reads terminal bars | Account/feed-specific | Terminal Max bars in chart limits history | Terminal bar request; endpoint returns tick_volume and real_volume separately | Broker login/runtime; feed costs and exchange rights unresolved | [Evidence](https://www.mql5.com/en/docs/python_metatrader5/mt5copyratesrange_py) |
| XP / Rico / Clear | Broker/platform-permitted instruments | Terminal routes; reusable public OHLCV REST API unverified | Platform subscription-specific | Current quota unresolved | Supported platform API and cap must be confirmed | Free chart display alone does not establish programmatic access | [Evidence](https://corretora.clear.com.br/documentos/procedimentos-plataformas-clear/) |
| EODHD / Twelve Data / Alpha Vantage / FMP / Marketstack | Exact B3 listings/venue and plan must be validated | Global EOD/intraday claims vary by venue | No guaranteed B3 live tier established | Provider limits in index | Ticker/date windows; weighted quota/pagination apply | No exact B3 entitlement inferred from global marketing | [Evidence](https://twelvedata.com/pricing) |
| LSEG / ICE / FactSet / Bloomberg | Contracted B3 equities | Daily/minute/tick and corporate actions by product | Contracted live/delayed/history | Contract quotas | API/files/bulk by product | Ask for B3 stock universe, external display and delisted coverage | [Evidence](https://www.lseg.com/en/data-catalogue/equities/pricing/equities-equities-unit-eod-historical-data) |

## 5. Payload and collection examples

- **Maximum official free daily backfill:** B3 COTAHIST provides annual market-wide daily-record files reaching 1986. It does not provide one-minute history. Downloading one annual ZIP can replace thousands of per-stock daily-history calls.
- **Free minute candidate:** HG Brasil currently advertises 30 days of one-minute history at 30 requests/day and one simultaneous security. That is a history entitlement, not a proof that a whole 30-day series fits one response or a promise of live updates.
- **HG request shape:** `/v2/finance/history?tickers=B3:PETR4&days_ago=30&sample_by=1m` requests recent minute data; use only one date filter form. Its docs also offer 5/15/30-minute, 1/2-hour, daily and monthly sampling. Maximum returned bars and plan-specific history batching remain to be tested.
- **brapi capacity:** Free can make at most 1,000 single-symbol requests/month. A hypothetical 1,000-stock one-pass scan exhausts that quota; it cannot refresh the entire scan daily. Startup allows ten assets/request and Pro twenty, but requests containing history still need bar-size and credit tests.
- **Annual pricing:** the currently rendered brapi and HG Brasil pages use annual billing. Tables show the exact annual invoice and its INR monthly equivalent. The displayed monthly equivalent is not a verified monthly-cancelable payment.
- **Yahoo:** PETR4.SA returned five daily bars in the public test. Other listings and required intraday windows need testing.

## 6. Evidence, caveats and selection notes

The B3 file is documented rather than downloaded in this research pass. Confirm the latest archive and daily-file release schedule before treating it as an operational source. Long history includes currency/quotation changes and unadjusted prices. Preserve volume quantity separately from currency turnover; check the layout rather than assuming every volume-like field is shares.

brapi quote delay and OHLCV history ingestion lag are different measurements. Its documentation discusses commercial applications within plan terms; confirm the particular Investor storage/display use. [Commercial-use FAQ](https://brapi.dev/faq/posso-usar-a-brapi-para-construir-um-app-comercial-ou-para-minha-empresa)

HG Brasil's current rendered free tier is 30 requests/day, not older search summaries advertising 400. The plan's simultaneous-security allowance is listed separately from the unresolved history payload cap. Current plan/checkout terms control. ProfitDLL and MT5 require local runtime considerations. CVM filings remain a separate fundamentals source.

See the [index](../ohlcv-data-sources.md) for the shared Yahoo tests, pricing conventions and source-selection checklist.
