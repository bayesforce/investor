# Gold: sources and purchasing path

## Define the observation

Choose among [LBMA Gold Price](https://www.lbma.org.uk/articles/lbma-benchmark-prices-data-tables-are-moving) (London auction benchmark), [COMEX](https://www.cmegroup.com/markets/metals/precious/gold.html) futures, [MCX](https://classic.mcxindia.com/market-data/bhavcopy) INR futures, [SGE](https://en.sge.com.cn/h5_data_DailyReport) physical bullion, [SHFE](https://www.shfe.cn/eng/reports/index.html) futures, and [JPX/OSE](https://www.jpx.co.jp/english/derivatives/products/precious-metals/gold-standard-futures/01.html) futures. They differ in trading hours, weight, currency, delivery, purity and settlement. Dealer retail gold includes local fabrication/tax/premium. A generic `XAU` feed is a provider composite unless its method identifies a specific benchmark. WGC official reserves are tonnes of reported central-bank holdings, not tradable warehouse stock.

## Ascending access ladder

| Cost/access | What to request | Time resolution, payload and limit |
| --- | --- | --- |
| **Free** | [World Bank monthly Gold series](../evidence/world-bank-pink-sheet-metal-coverage.csv) | USD/troy oz; 803 observed months (1960M01–2026M11) in one public workbook; no daily OHLCV. |
| **Free public display** | [CME settlements](https://www.cmegroup.com/articles/faqs/access-to-cme-group-settlement-data-faq.html), [SGE reports](https://en.sge.com.cn/h5_data_DailyReport), [MCX bhavcopy](https://classic.mcxindia.com/market-data/bhavcopy), [SHFE reports](https://www.shfe.cn/eng/reports/index.html), [JPX reference](https://www.jpx.co.jp/english/markets/derivatives/reference/) | Daily/recent contract data, source dependent; CME settlements after midnight CT. Website display, not an unlimited product API. |
| **Free small API** | [MetalAPI](https://metalapi.com/pricing) or [MetalpriceAPI](https://metalpriceapi.com/pricing) | Each advertises 100 calls/month and daily updates; verify XAU source, as-of and commercial terms. MetalpriceAPI Free is noncommercial with attribution. |
| **About $4.99–$5/month** | MetalAPI Lite or MetalpriceAPI Essential | 1,000 calls/month, 30-minute refresh/delay; check provider quote vs desired fixing. Annual billing for MetalpriceAPI. |
| **About $12–$32/month** | Mid-tier generic APIs in the [main ladder](../price-ladder.md) | 10,000–100,000 calls/month; 10-minute to 60-second refresh. A high update rate does not supply tick history or LBMA rights. |
| **From $105/month for specified EOD package** | [CME DataMine](https://www.cmegroup.com/articles/faqs/access-to-cme-group-settlement-data-faq.html) | Official contract settlement/volume/OI files, package dependent; confirm selected COMEX instruments and external display rights. |
| **Quote/licence** | [IBA/LBMA benchmark](https://www.theice.com/publicdocs/IBA_LBMA_Gold_Price_Licensing_FAQ.pdf), direct exchange live history/depth | Benchmark or futures tick/stream rights and redistribution priced by use; no universal public unlimited plan. |

The [WGC demand and supply data](https://www.gold.org/goldhub/data/gold-demand-by-country) are quarterly/annual from 2010; its [official reserves](https://www.gold.org/goldhub/data/gold-reserves-by-country) carry roughly a two-month reporting lag. [USGS MCS](https://www.usgs.gov/data/mineral-commodity-summaries-2026-data-release) and [BGS](https://www.bgs.ac.uk/mineralsuk/statistics/world-mineral-statistics/world-mineral-statistics-data-download/) provide annual country mine output. [CME depositories](https://www.cmegroup.com/clearing/operations-and-deliveries/registrar-reports.html) cover only approved warehouses. Join the datasets by country/period and keep stock, flow and price types distinct.


**Other free API candidates:** [API Ninjas Free](https://api-ninjas.com/api/metalsprice) also advertises 3,000 evaluation-only calls/month (100/hour) for this metal at the last daily close; copper and aluminium are futures-derived in its response. [MetalCharts Free](https://metalcharts.org/api-pricing) advertises 200 weighted calls/month, 30 days of daily history and all 13 listed metals in one live quote call, with attribution for commercial use. [SiftingIO Commodities Free](https://sifting.io/pricing?market=commodities) advertises 10,000 REST calls/month for internal, noncommercial evaluation; verify exact symbol coverage. Provider claims and benchmark rights require an account sample.

**Initial Investor choice:** World Bank monthly for macro backtests; official country mine/reserve series for fundamentals. Choose COMEX futures or LBMA fixing explicitly before paying for a daily/live screen, and test the licence against that screen. [Price and quota details](../price-ladder.md).
