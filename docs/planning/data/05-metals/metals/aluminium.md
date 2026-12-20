# Aluminium: sources and purchasing path

## Define the observation

Keep aluminium metal separate from bauxite ore, alumina input and recycled aluminium. [LME primary aluminium](https://www.lme.com/en/metals/non-ferrous/lme-aluminium), [SHFE aluminium](https://www.shfe.cn/eng/reports/index.html), [MCX aluminium](https://classic.mcxindia.com/market-data/bhavcopy) and [COMEX aluminium](https://www.cmegroup.com/markets/metals/base/aluminum.html) are contract markets. Physical transactions add grade, regional duty/freight and delivery premiums. Spelling varies (aluminium/aluminum); the measured World Bank and USGS files use `Aluminum`.

## Ascending access ladder

| Cost/access | What to request | Time resolution, payload and limit |
| --- | --- | --- |
| **Free** | [World Bank monthly Aluminum](../evidence/world-bank-pink-sheet-metal-coverage.csv) | USD/metric ton; 803 observed months in public XLSX. |
| **Free public report** | [LME current-year next-day](https://www.lme.com/en/market-data/accessing-market-data/historical-data), SHFE/MCX/CME EOD | Contract or prompt-specific daily data, source-dependent; personal website access does not establish commercial API rights. |
| **Free small API** | MetalAPI / MetalpriceAPI | Advertised 100 calls/month and daily industrial quote; verify metal grade and venue. |
| **About $4.99–$5/month** | Generic API basic plans | 1,000 calls/month, 30-minute update/delay; not guaranteed one-minute OHLCV. |
| **$19.99/month** | [Metals-API Copper plan](https://metals-api.com/pricing) | Up to 10 symbols and 30-day timeseries/call, 2,500 calls/month. Check aluminium symbol and named LME access. |
| **$85 per contract/year/report** | [LME standard historical file](https://www.lme.com/en/market-data/accessing-market-data/historical-data) | One official/settlement/stock report type; $470 premium OHLC file per unit. |
| **Quote/licence** | LME/SHFE/MCX/CME live feed or physical premium assessment | Venue right, history, display users and redistribution determine price. |

[International Aluminium Institute](https://international-aluminium.org/statistics-overview/) has free industry statistics, including monthly primary output; it explicitly does **not** supply metal prices. [USGS MCS](https://www.usgs.gov/data/mineral-commodity-summaries-2026-data-release) has annual country smelter output, while [BGS](https://www.bgs.ac.uk/mineralsuk/statistics/world-mineral-statistics/world-mineral-statistics-data-download/) can extend country production. Record electricity and alumina cost as separate explanatory data. LME warrant stock is only one fraction of physical inventories.


**Other free API candidates:** [API Ninjas Free](https://api-ninjas.com/api/metalsprice) also advertises 3,000 evaluation-only calls/month (100/hour) for this metal at the last daily close; copper and aluminium are futures-derived in its response. [MetalCharts Free](https://metalcharts.org/api-pricing) advertises 200 weighted calls/month, 30 days of daily history and all 13 listed metals in one live quote call, with attribution for commercial use. [SiftingIO Commodities Free](https://sifting.io/pricing?market=commodities) advertises 10,000 REST calls/month for internal, noncommercial evaluation; verify exact symbol coverage. Provider claims and benchmark rights require an account sample.

**Initial Investor choice:** World Bank monthly metal price and IAI/USGS smelter context; buy LME daily history if the product explicitly needs LME aluminium instead of a provider composite. [Full ladder](../price-ladder.md).
