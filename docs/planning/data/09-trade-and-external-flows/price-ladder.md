# Price ladder: trade and external-flow data

**Checked 19 December 2026; USD list prices, taxes excluded.** Values divided by 12 below are *monthly equivalents of annual prepayment*, not monthly cancellation prices. Each row describes the particular data product, not a guarantee of all six markets, all products or commercial redistribution. If a vendor does not publish a number, it remains **quote** rather than being assigned an invented bracket.

## $0: the first collection tier

| Provider | Data, coverage and reference interval | Freshness and per-call or file payload | Quota / access | What remains missing |
| --- | --- | --- | --- | --- |
| [UN Comtrade keyless](https://comtrade.un.org/en/api-docs) | Reporter × partner × product goods, annual/monthly where reported | Latest reporter submission; preview at most **500 rows** | No key; preview only | Cannot assume 500-row preview is the complete HS6 bilateral matrix. |
| [UN Comtrade free registered](https://comtrade.un.org/en/subscriptions) | Same reported goods detail | **100,000 rows/call** | **500 calls/day**, **1/sec** | Bulk/async unavailable; rights need review. |
| [CEPII BACI](https://www.economie-internationale.fr/CEPII/fr/bdd_modele/bdd_modele_item.asp?id=37) | Reconciled bilateral HS6 **annual** goods through 2024 in checked version | Whole compressed annual history; released after reporters' submissions | Public bulk download; no per-call API quota | Monthly monitoring, tariff schedules and immediate trade shocks. |
| [World Bank WDI](https://api.worldbank.org/v2/) | Annual merchandise totals, current account, FDI, remittances, applied tariff means | Full country/indicator years per paged API query | Public API/bulk; page rather than a fixed 200-call plan | No detailed product/partner matrix. |
| [WITS / UNCTAD TRAINS](https://wits.worldbank.org/witsapiintro.aspx) | Aggregate trade/tariff indicators and HS6 tariff schedules, annual | Query all products for one reporter–partner–year; historical availability varies | Free; max two `ALL` dimensions, no all-reporters/all-partners query; no published timed cap | Specific shipment duty and current legal changes. |
| [WTO TTD STANDARD](https://ttd.wto.org/en/api-docs/ttd-standard) | Tariff actions with effective dates, HS6, bound schedule, inventories | CSV may be large: published US 2025 action example is ~513,000 rows / >60 MB | Free key, **15/min, 150/hour, 2,500/month** | WTO PLUS IDB import/tariff API is restricted to authorized users. |
| [IMF BOP, DIP and PIP](https://data.imf.org/Datasets/BOP) | Quarterly/annual BoP; bilateral FDI/portfolio positions annual/half-yearly | Public dataset/API downloads; release lag and vintage vary | Public; numeric API quota not verified | Transaction-level bilateral flows and immediate event data. |
| [OECD–WTO BaTIS](https://www.wto.org/english/res_e/statis_e/gstdh_batis_e.htm) | Annual bilateral services trade by 26 EBOPS sectors, 2005–2025 in current release | Public bulk download | Public; file size/endpoint cap to verify | Balanced/imputed values must be flagged, not presented as directly reported customs data. |
| [OECD TiVA](https://data-explorer.oecd.org/vis?df%5Bag%5D=OECD.STI.PIE&df%5Bds%5D=StiDisseminateFinalDMZ&df%5Bid%5D=DSD_TIVA_MAINLV%40DF_MAINLV&df%5Bvs%5D=1.1&lc=en) | Modelled value-added trade, 80 economies and 50 industries through 2022 | Public Data Explorer | Public | Annual structural exposure, not recent transaction or shipment activity. |
| [BIS LBS](https://www.bis.org/statistics/locbankstatsguide/by_country.pdf) | Quarterly bank positions and adjusted changes | Public portal/SDMX | Public; quota not verified | Nonbank capital flows and borrower-level movement. |
| [IMF PortWatch](https://portwatch.imf.org/) | Daily port/maritime activity, monthly nowcasts | Public downloads/API; modelled near-current proxy | Public; endpoint limits vary | Official all-mode goods totals. |
| **National portals** | India DGCI&S monthly HS8, US Census/USITC monthly HTS10, China GACC public queries, UK HMRC monthly CN8, Japan MOF monthly detailed, Brazil MDIC monthly NCM8; central-bank BoP and national tariffs | Usually current national monthly release; Brazil open CSV on Comex Stat update day | UK goods API **40,000/page, 60/min**; Brazil interactive query **150,000-row** warning; other national quotas need checking | Uniform formats, harmonization and continuous cross-country delivery. |

## Published paid steps, ascending effective cost

| Price | Product | Increment above free | Payload/usage and freshness | Limitation for Investor |
| --- | --- | --- | --- | --- |
| **$166.67/month equivalent; $2,000/year billed** | [UN Comtrade Premium Individual](https://shop.un.org/databases) | Bulk files, async jobs, 250,000 rows/call | **5,000 calls/day, 5/sec**, async up to **2.5m rows**; source reporting lag unchanged | One user, listed **internal use**; not a product redistribution license. |
| **$183/month equivalent; $2,198/year billed** | [ImportGenius US Essentials Annual](https://w3.importgenius.com/pricing) | US maritime bill-of-lading/company searches | Published page: **25 searches/day** and up to **30,000 download rows/month** on annual plan; annual plan includes up to 3 seats | Shipment records, not all-mode official customs totals; API rights unverified. |
| **$229/month, cancel anytime** | [ImportGenius US Essentials Flex](https://w3.importgenius.com/pricing) | Same US maritime dataset | **25 searches/day**, **1,000 download rows/month**, most recent 12 months of US import data | Lower export allowance and only recent imports on this tier. |
| **$359/month equivalent; $4,310/year billed** | [ImportGenius US Pro Annual](https://w3.importgenius.com/pricing) | Longer US import history and US export records | **50 searches/day**, up to **150,000 download rows/month** on annual plan; US imports from 2006 and exports from 2014 | Not a public tariff/BoP API. |
| **$449/month, cancel anytime** | [ImportGenius US Pro Flex](https://w3.importgenius.com/pricing) | Pro dataset without annual commitment | **50 searches/day**, **1,000 download rows/month** | Confirm exports and reuse rights before purchasing. |
| **$500/month equivalent; $6,000/year billed** | [UN Comtrade Premium Institutional Pro 1](https://shop.un.org/databases) | Institution-wide bulk/async and unlimited daily API calls | **250,000 rows/call**, **5/sec**, async **2.5m** | **Academic/nonprofit only**; not an Investor for-profit price. |
| **$1,000/month equivalent; $12,000/year billed** | [UN Comtrade Premium Institutional Pro 2](https://shop.un.org/databases) | For-profit institution access, unlimited daily API calls | **250,000 rows/call**, **5/sec**, async **2.5m** | Shop lists **internal use**; [redistribution rules](https://shop.un.org/databases) add conditions and often a separate fee. |
| **From $1,999/month** | [ImportGenius Global Enterprise](https://w3.importgenius.com/pricing) | Multi-country shipment intelligence | Custom downloads, countries and terms | Quote determines actual markets/API/rights; not an all-country official trade feed. |

### Quote or eligibility-dependent products

| Provider | Why it may be worth paying | Commercial detail still required |
| --- | --- | --- |
| [ITC Trade Map](https://www.intracen.org/uploadedFiles/intracenorg/Content/Exporters/Market_Data_and_Information/Market_Analysis_Tools/TradeMap-userguide-SP.pdf) | Analytical interface and finer trade views; full access can be free for eligible developing-country users | Current eligible account, price and API/export rights. |
| [Trade Data Monitor](https://tradedatamonitor.com/features/) | Harmonized monthly official-release monitoring across 130+ countries | Actual price, latency and data-delivery/redistribution terms. |
| [Descartes Datamyne](https://www.datamyne.com/our-product/datamyne-pricing/) and [S&P Panjiva](https://www.spglobal.com/market-intelligence/en/solutions/panjiva-supply-chain-intelligence) | Company/shipment-level intelligence | Country/mode coverage, historical window, update lag, API, seats and rights. |
| WTO TTD PLUS | Detailed IDB tariff/import API | [Eligibility is restricted](https://ttd.wto.org/en/news-blog/accessing-ttd-data-through-the-new-ttd-api), not an open paid upgrade. |

**Buying rule:** use official free flows and schedules for macro/product exposure first. Buy Comtrade Premium if the bottleneck is query volume or bulk extraction; buy shipment intelligence only if named counterparties or vessel-level movement actually changes the investment decision. Ask every vendor for a six-market sample, revision history, API/data limits and written commercial display/redistribution terms.
