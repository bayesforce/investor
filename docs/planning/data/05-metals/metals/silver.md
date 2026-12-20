# Silver: sources and purchasing path

## Define the observation

[LBMA Silver Price](https://www.lbma.org.uk/articles/lbma-benchmark-prices-data-tables-are-moving), [COMEX silver](https://www.cmegroup.com/markets/metals/precious/silver.html), [MCX](https://classic.mcxindia.com/market-data/bhavcopy), [SGE](https://en.sge.com.cn/h5_data_DailyReport), [SHFE](https://www.shfe.cn/eng/reports/index.html) and [JPX/OSE](https://www.jpx.co.jp/english/markets/derivatives/reference/) are separate benchmarks/contracts. Silver is used both as a monetary/investment asset and an industrial input; industrial demand, recycling, mine by-product production and fabrication premiums should not be inferred from a futures quote. Keep troy ounces versus kilograms, purity, currency, contract month and settlement terms.

## Ascending access ladder

| Cost/access | What to request | Time resolution, payload and limit |
| --- | --- | --- |
| **Free** | [World Bank monthly Silver series](../evidence/world-bank-pink-sheet-metal-coverage.csv) | USD/troy oz; 803 observed months (1960M01–2026M11) from one XLSX. No daily bars. |
| **Free public display** | CME/COMEX settlement, [MCX bhavcopy](https://classic.mcxindia.com/market-data/bhavcopy), [SHFE](https://www.shfe.cn/eng/reports/index.html), [SGE](https://en.sge.com.cn/h5_data_DailyReport), [JPX](https://www.jpx.co.jp/english/markets/derivatives/reference/) | Source-dependent daily/recent futures or bullion prices. No demonstrated free commercial bulk API. |
| **Free small API** | [MetalAPI](https://metalapi.com/pricing) / [MetalpriceAPI](https://metalpriceapi.com/pricing) | 100 calls/month and daily quotes. Confirm `XAG` definition; MetalpriceAPI Free is noncommercial. |
| **About $4.99–$5/month** | MetalAPI Lite / MetalpriceAPI Essential | 1,000 calls/month; 30-minute update/delay. |
| **About $12–$32/month** | Higher generic API tiers | 10,000–100,000 calls/month; 10-minute to 60-second updates. Source provenance and physical benchmark licence still separate. |
| **From $105/month for specified EOD package** | [CME DataMine](https://www.cmegroup.com/articles/faqs/access-to-cme-group-settlement-data-faq.html) | Official COMEX contract files; actual package/redistribution charge depends on selected use. |
| **Quote/licence** | LBMA/IBA Silver Price or live exchange feed | Named auction benchmark, full contract depth or tick history and external display require explicit terms. |

The [World Silver Survey 2026](https://www.silverinstitute.org/wp-content/uploads/2026/04/World-Silver-Survey-2026.pdf) supplies public annual supply/demand tables, including industrial uses. [USGS MCS](https://www.usgs.gov/data/mineral-commodity-summaries-2026-data-release) provides country mine output; [BGS](https://www.bgs.ac.uk/mineralsuk/statistics/world-mineral-statistics/world-mineral-statistics-data-download/) provides a separate historical production path. [CME registered/eligible stocks](https://www.cmegroup.com/clearing/operations-and-deliveries/registrar-reports.html) are exchange warehouse categories, not all silver held globally.


**Other free API candidates:** [API Ninjas Free](https://api-ninjas.com/api/metalsprice) also advertises 3,000 evaluation-only calls/month (100/hour) for this metal at the last daily close; copper and aluminium are futures-derived in its response. [MetalCharts Free](https://metalcharts.org/api-pricing) advertises 200 weighted calls/month, 30 days of daily history and all 13 listed metals in one live quote call, with attribution for commercial use. [SiftingIO Commodities Free](https://sifting.io/pricing?market=commodities) advertises 10,000 REST calls/month for internal, noncommercial evaluation; verify exact symbol coverage. Provider claims and benchmark rights require an account sample.

**Initial Investor choice:** public monthly price and annual country/industrial balances; identify LBMA versus COMEX before buying daily history. [Full prices and quotas](../price-ladder.md).
