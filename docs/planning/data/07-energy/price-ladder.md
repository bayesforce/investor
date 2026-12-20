# Energy data price ladder

Research snapshot: **19 December 2026**. This is an ascending **monthly-cost comparison**, with annual products divided by 12 for sorting only. A full year may be payable upfront. Approximate INR uses the planning rates in the existing OHLCV research: USD 1 ≈ ₹92.31 and EUR 1 ≈ ₹98.81 on 18 December 2026. Prices exclude tax, connection, exchange entitlements and product redistribution. Rows state **which energy observation** is covered; API quota alone does not imply a usable refinery or electricity series.

## ₹0: official releases, bulk files and free APIs

| Source | What is available | Frequency and freshness | Quota / maximum retrieval | Rights and boundary |
| --- | --- | --- | --- | --- |
| [World Bank Pink Sheet](https://www.worldbank.org/en/research/commodity-markets) | [Nine observed oil, coal and gas prices](evidence/world-bank-pink-sheet-energy-coverage.csv) | Monthly benchmark, all nine through Nov 2026 in downloaded file | Full XLSX workbook; no public hard call cap | No electricity prices, daily bars or local refinery output. |
| [OWID energy](https://ourworldindata.org/datasets/energy/owid-energy) | Country oil/gas production and power generation/demand/fuel mix | Annual, latest **per country/metric** mostly 2024–2025 | Whole pinned CSV, 19,494 rows × 130 columns | Underlying third-party licences apply. [Measured extract](evidence/owid-energy-selected-latest.csv). |
| [Ember](https://api.ember-energy.org/v1/docs) | Electricity generation, demand, source mix and emissions | Monthly for 88 published geographies; annual broader; each country may lag | Free key; currently **no API rate restriction** published; full CSV also available | CC BY 4.0 attribution; not a power spot-price feed. [Measured monthly extract](evidence/ember-monthly-electricity-selected-latest.csv). |
| [JODI Oil](https://www.jodidata.org/oil/database/data-downloads.aspx) | Crude/NGL, refinery intake, refined output by product, trade and stocks | Monthly CSV history from Jan 2002; downloaded 2026 files end Sep for some countries, earlier for others | Whole annual primary/secondary CSV; free API account, public hard API quota not verified | National submissions with assessment codes and country gaps. [Extract](evidence/jodi-oil-2026-selected-latest.csv). |
| [JODI Gas](https://www.jodidata.org/gas/database/data-downloads.aspx) | Production, LNG/pipeline trade, demand and stocks | Monthly since Jan 2009; downloaded ZIP includes 2026 data with country lag | Whole world ZIP; free account API, hard request limit not established | `M3` is million cubic metres; stock versus flow. [Extract](evidence/jodi-gas-selected-latest.csv). |
| [EIA](https://www.eia.gov/opendata/documentation.php) | US crude/gas, refinery runs/output/utilization, fuel prices, power load/generation | Series-specific hourly, daily, weekly, monthly or annual | Free key; **5,000 JSON rows/call**, pagination | US national/PADD/plant/BA geography; reports can revise. |
| [Eurostat](https://ec.europa.eu/eurostat/en/web/user-guides/data-browser/api-data-access/api-introduction) | EU-country energy balances, oil/refinery, gas and electricity | Monthly/annual by dataset; public database checks updates twice daily | Free SDMX/REST; no single verified call cap | Current public API is not a release-vintage archive. |
| [GIE AGSI/ALSI](https://www.gie.eu/transparency-platform/GIE_API_documentation_v007.pdf) | EU gas and LNG storage inventory | Daily | Free API; published hard request cap not established | GIE attribution required; stock, not hub price. |
| [ENTSO-E](https://transparencyplatform.zendesk.com/hc/en-us/articles/12845911031188-How-to-get-security-token) | Europe bidding-zone load, generation, flows, outages and day-ahead prices | Hourly/subhourly where supplied, publication varies | Free token; [**400 requests/minute/token**](https://transparencyplatform.zendesk.com/hc/en-us/articles/12783148966036-API-Rate-Limit-Part-1) | Bidding zone and delivery time, not a single country tariff. |
| [Ember European power prices](https://ember-energy.org/data/european-wholesale-electricity-price-data/) | Cleaned European day-ahead prices | **Hourly ZIP**, daily/monthly CSV; published file updated Dec 2026 | Full file download | ENTSO-E based; preserve zone and source licence. |
| [Elexon Insights](https://developer.data.elexon.co.uk/) | GB load, balancing, system prices and historical publications | Near real-time push and archival API, by dataset | Public **keyless** REST; IRIS stream requires account; hard limit not verified | Governed by BMRS data/API terms, GB rather than all UK. |
| [India IEX DAM](https://www.iexindia.com/market-data/day-ahead-market/market-snapshot?dp=YESTERDAY&fromDate=1&interval=ONE_FOURTH_HOUR&showGraph=true&toDate=1), [Brazil CCEE PLD](https://dadosabertos.ccee.org.br/dataset/pld_horario) | Named national/submarket power prices | IEX **15-minute blocks from Apr 2022**; Brazil **hourly 2021+**, earlier aggregate history | Public page or CSV/API; exact rate limits not verified | IEX machine access/rights to confirm; CCEE dataset CC BY 4.0. |
| [PPAC](https://ppac.gov.in/production/crude-processing), [DESNZ](https://www.gov.uk/government/statistics/oil-and-oil-products-section-3-energy-trends), [ANP](https://www.gov.br/anp/pt-br/centrais-de-conteudo/dados-abertos/processamento-de-petroleo-e-producao-de-derivados) | National refinery intake and output | Monthly, publication lag by country | Downloadable files/tables; bulk API not universal | Country fiscal/calendar year and refinery/product definitions. |
| [OilPriceAPI Free](https://www.oilpriceapi.com/pricing) | WTI, Brent, Henry Hub and selected core fuel benchmarks after trial | **24-hour-delayed** core benchmark values | **50 requests/day** after seven-day 10,000-call trial; history/futures absent on free | Internal only; vendor grants no upstream source redistribution rights. Its own site has older conflicting free-tier copy; current pricing table is basis here. |
| [API Ninjas Free](https://api-ninjas.com/api/commodityprice), [SiftingIO Free](https://sifting.io/pricing?market=commodities) | Rotating eligible energy snapshots; vendor spot-reference oil/gas symbols | API Ninjas 15-minute delayed eligible names; SiftingIO vendor-advertised live/reference | API Ninjas **3,000/month, 100/hour**; SiftingIO **10,000 REST/month, 60/min** | Evaluation/internal, with no general Investor customer-display right. |

The zero-price route is already broad enough for annual global balances, monthly oil/gas/refinery flows, and selected near-real-time power markets. **No free source here supplies every country's refinery-level output or a licensed global live TTF/JKM/Brent and electricity feed.**

## $29/month (≈₹2,677): entry API plans

| Source | What is available | Frequency and freshness | Quota / maximum retrieval | Rights and boundary |
| --- | --- | --- | --- | --- |
| [OilPriceAPI Builder](https://www.oilpriceapi.com/pricing) | Core WTI/Brent/Henry Hub and US fuel benchmarks; 5-year history where available | Vendor says real-time core values | **25,000 calls/month**, up to **20 commodity codes per batched latest-price call** | Internal use; no futures and no source redistribution grant. |
| [Twelve Data Grow](https://twelvedata.com/pricing) | Commodity market-data plan; test exact oil/gas symbol and exchange basis | Symbol-specific | **55 API credits/min**, no paid daily limit | Personal/internal tier, no customer display; not a refinery output source. |

## $59/month (≈₹5,446): API Ninjas Developer

| Source | What is available | Frequency and freshness | Quota / maximum retrieval | Rights and boundary |
| --- | --- | --- | --- | --- |
| [API Ninjas Developer](https://api-ninjas.com/api/commodityprice) | Named crude, Brent, natural gas and fuel futures/reference products | Premium live quote; historical OHLCV **1m–1d** | [100,000 calls/month](https://api-ninjas.com/pricing), **1,000 bars/history call** | Commercial use listed, **caching/storage forbidden**; not refinery or electricity physical data. |

## €685/year (≈₹5,640/month equivalent): IEA single-user annual subject file

| Source | What is available | Frequency and freshness | Quota / maximum retrieval | Rights and boundary |
| --- | --- | --- | --- | --- |
| [IEA product prices, Dec 2026](https://www.iea.org/files/30be3364-b406-4409-b789-ec26ca85d923/IEAprices2026-Dec2026.pdf) | **One** of Oil Information, Natural Gas Information or Electricity Information | Annual data service with subject-specific history | 12-month **one-user** subscription, no per-call cap stated | Choose subject, user count and download rights; this is not live oil/gas/power trading data. |

## $79/month (≈₹7,293), billed annually: SiftingIO Builder

| Source | What is available | Frequency and freshness | Quota / maximum retrieval | Rights and boundary |
| --- | --- | --- | --- | --- |
| [SiftingIO Builder](https://sifting.io/pricing?market=commodities) | WTI/Brent/gas vendor spot-reference symbols and other energy series | Advertised real-time and historical bars; actual oldest date varies | **250,000 REST/month, 100/s**, 100 WebSocket symbols | Internal use; not named ICE/CME contract or customer display entitlement. |

## €995/year (≈₹8,193/month equivalent): IEA monthly gas or world balances

| Source | What is available | Frequency and freshness | Quota / maximum retrieval | Rights and boundary |
| --- | --- | --- | --- | --- |
| [IEA product prices](https://www.iea.org/files/30be3364-b406-4409-b789-ec26ca85d923/IEAprices2026-Dec2026.pdf) | **One** of Monthly Gas Data Service, World Energy Statistics or World Energy Balances | Monthly gas or annual world balance, according to product | 12-month one-user subscription; API quota not stated | Historical/statistical depth; no live feed or redistribution implied. |

## $105/month (≈₹9,693): CME DataMine EOD starting example

| Source | What is available | Frequency and freshness | Quota / maximum retrieval | Rights and boundary |
| --- | --- | --- | --- | --- |
| [CME DataMine](https://www.cmegroup.com/articles/faqs/access-to-cme-group-settlement-data-faq.html) | One EOD summary package; exact energy venue and file to quote | Basic file at midnight CT in FAQ; newer website public-display timing differs | Flat-file API/S3/SFTP/browser; package-specific file | CME quotes **$105/month, $105/month per DCM or $2,100/month** examples. This is **not** an all-energy or redistribution price. |

## $149/month (≈₹13,755): larger normalized API plans

| Source | What is available | Frequency and freshness | Quota / maximum retrieval | Rights and boundary |
| --- | --- | --- | --- | --- |
| [OilPriceAPI Commercial](https://www.oilpriceapi.com/pricing) | TTF/JKM/regional crudes, futures/curves/intraday and full history where available | Vendor-advertised real-time | **250,000 calls/month**, bulk latest-price snapshot, up to 10 futures codes/call | **Internal use on every plan**; vendor says it cannot grant public display/redistribution of upstream data. |
| [API Ninjas Business](https://api-ninjas.com/pricing) | Named energy futures and history | Premium live quote; 1m–1d bars | **1 million calls/month**, 1,000 bars/history call; eligible 30-name snapshot batch | Commercial use and caching listed; confirm source/exchange permissions for Investor users. |

## €1,745/year (≈₹14,368/month equivalent): IEA combined annual subject bundles

| Source | What is available | Frequency and freshness | Quota / maximum retrieval | Rights and boundary |
| --- | --- | --- | --- | --- |
| [IEA prices](https://www.iea.org/files/30be3364-b406-4409-b789-ec26ca85d923/IEAprices2026-Dec2026.pdf) | World Energy Statistics **and** Balances, or Energy Prices | Annual/quarterly by dataset | 12-month one-user licence; no per-call API cap stated | Statistical data, not a real-time exchange feed. |

## $239/month (≈₹22,063), billed annually: SiftingIO Pro

| Source | What is available | Frequency and freshness | Quota / maximum retrieval | Rights and boundary |
| --- | --- | --- | --- | --- |
| [SiftingIO Pro](https://sifting.io/pricing?market=commodities) | Energy reference prices and history | Advertised live/1m+ bars, confirm series | **5 million REST/month, 150/s**; 1,000 WebSocket symbols | Customer display under plan terms, but reference prices and source rights still require review. |

## €3,570/year (≈₹29,396/month equivalent): IEA Oil Market Report, one user

| Source | What is available | Frequency and freshness | Quota / maximum retrieval | Rights and boundary |
| --- | --- | --- | --- | --- |
| [IEA OMR](https://www.iea.org/data-and-statistics/data-product/oil-market-report-omr) / [price PDF](https://www.iea.org/files/30be3364-b406-4409-b789-ec26ca85d923/IEAprices2026-Dec2026.pdf) | Global oil supply/demand, stocks, refining activity, margins and outlook | Monthly PDF plus Excel tables | One-user 12-month subscription | Analysis/report, not plant-by-plant global refinery data or exchange price feed. |

## €4,500/year (≈₹37,055/month equivalent): Electricity Maps load, per country

| Source | What is available | Frequency and freshness | Quota / maximum retrieval | Rights and boundary |
| --- | --- | --- | --- | --- |
| [Electricity Maps](https://www.electricitymaps.com/pricing) | **One country** real-time total load (or another listed €4,500 signal) | Hourly standard; 15/5-minute custom quote | 14-day trial; real-time subscription includes **three trailing months**; request quota to contract | Per-country, per-signal, per-year commercial API. |

## $499/month (≈₹46,063): OilPriceAPI Platform & AI

| Source | What is available | Frequency and freshness | Quota / maximum retrieval | Rights and boundary |
| --- | --- | --- | --- | --- |
| [OilPriceAPI Platform & AI](https://www.oilpriceapi.com/pricing) | Commercial-tier energy series plus account WebSocket/webhooks | Vendor-advertised real-time, series-specific | **2 million calls/month** | Still internal use and **no upstream redistribution grant**. |

## €6,000/year (≈₹49,405/month equivalent): Electricity Maps price or mix, per country

| Source | What is available | Frequency and freshness | Quota / maximum retrieval | Rights and boundary |
| --- | --- | --- | --- | --- |
| [Electricity Maps](https://www.electricitymaps.com/pricing) | **One country** day-ahead price **or** electricity mix real-time signal | Hourly standard; 15/5-minute needs quote | Three trailing months in live subscription; longer history quoted | Per-country and per-signal, not a global unlimited feed. |

## $639/month (≈₹58,988), billed annually: SiftingIO Ultra

| Source | What is available | Frequency and freshness | Quota / maximum retrieval | Rights and boundary |
| --- | --- | --- | --- | --- |
| [SiftingIO Ultra](https://sifting.io/pricing?market=commodities) | Commodity energy reference prices | Live/historical by series | **Unlimited monthly REST calls**, sustained **250/s**, 50 WebSocket connections | Unlimited calls do not mean every energy contract, source or redistribution entitlement. |

## $1,500+/month (≈₹138,465+): OilPriceAPI custom enterprise

| Source | What is available | Frequency and freshness | Quota / maximum retrieval | Rights and boundary |
| --- | --- | --- | --- | --- |
| [OilPriceAPI enterprise](https://www.oilpriceapi.com/pricing) | Custom delivery and supported series | Contract-specific | **5 million+ calls**, negotiated | Still cannot convey upstream exchange/benchmark display rights; get permission from source. |

## €18,000/year (≈₹148,215/month equivalent): Electricity Maps all grid signals, per country

| Source | What is available | Frequency and freshness | Quota / maximum retrieval | Rights and boundary |
| --- | --- | --- | --- | --- |
| [Electricity Maps](https://www.electricitymaps.com/pricing) | One country bundle of grid signals | Hourly standard; custom resolution/history quoted | Contractual API limits | Multi-country bill scales with zone coverage and contractual discounts. |

## Quote-led direct or institutional feeds

| Source | What is available | Frequency and freshness | Quota / maximum retrieval | Rights and boundary |
| --- | --- | --- | --- | --- |
| [ICE](https://www.ice.com/market-data), [CME](https://www.cmegroup.com/market-data.html), [EEX](https://www.eex.com/en/market-data) and licensed distributors | Official named energy futures/spot settlements, tick/order book, gas and power curves | Live, delayed, EOD or historical by contract | Connection, venues, users and file/API package quoted | Exchange display, non-display, storage and redistribution are separately priced. |
| [Platts](https://www.spglobal.com/commodityinsights/en), [Argus](https://www.argusmedia.com/en), [OPIS](https://www.opis.com/) | Physical crude grade, LNG, regional fuels, bunker and refinery assessments | Product-specific intraday/daily | API/terminal/bulk contract | Site and assessed benchmark rights determine use. |
| [IEA Monthly Oil Data Service](https://www.iea.org/files/30be3364-b406-4409-b789-ec26ca85d923/IEAprices2026-Dec2026.pdf) | Global oil balances, trade, field data and product demand | Monthly | One-user/enterprise prices **on request** in Dec 2026 PDF; global full-service listed **€95,200/year** | Institutional statistics licence, not live price feed. |

**Purchase test:** specify country, field, product or bidding zone, reference/delivery period, earliest history, release delay, rows/call, correction rules and rights to store/show values. A broad “real-time energy API” claim is too vague for the missing refinery or grid observation.
