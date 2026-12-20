# Zinc: sources and purchasing path

## Define the observation

[LME zinc](https://www.lme.com/en/metals/non-ferrous/lme-zinc), [SHFE zinc](https://www.shfe.cn/eng/reports/index.html), [MCX zinc](https://classic.mcxindia.com/market-data/bhavcopy) and [COMEX zinc](https://www.cmegroup.com/markets/metals/base/zinc.html) contracts are distinct. Zinc ore/concentrate, refined metal and galvanised-steel demand belong to different stages. A regional physical premium and concentrate treatment charge cannot be reconstructed from a generic zinc price. Keep cash, three-month and dated-futures curves separately.

## Ascending access ladder

| Cost/access | What to request | Time resolution, payload and limit |
| --- | --- | --- |
| **Free** | [World Bank monthly Zinc](../evidence/world-bank-pink-sheet-metal-coverage.csv) | USD/metric ton, 803 observed months from the full public workbook. |
| **Free public report** | [LME current-year next-day](https://www.lme.com/en/market-data/accessing-market-data/historical-data), SHFE/MCX/CME daily reports | Named contract/prompts, daily, no demonstrated unlimited free commercial API. |
| **Free small API** | MetalAPI / MetalpriceAPI | Advertised 100 calls/month and daily composite quote; compare date, unit and source with LME. |
| **About $4.99–$5/month** | Generic API basic plans | 1,000 calls/month, 30-minute update/delay; API history does not guarantee LME settlement equivalence. |
| **$19.99/month** | [Metals-API Copper plan](https://metals-api.com/pricing) | 2,500 calls/month, 60/min, 10 symbols/30 days per call; check zinc availability and feed rights. |
| **$85 per contract/year/report** | [LME standard historical file](https://www.lme.com/en/market-data/accessing-market-data/historical-data) | One LME zinc contract/year/report; $470 premium OHLC. |
| **Quote/licence** | Direct LME/SHFE/MCX/CME or physical assessment | Live bars/depth/warehouse details and external display priced by use. |

[USGS MCS](https://www.usgs.gov/data/mineral-commodity-summaries-2026-data-release) provides annual country mine output; it is not identical to refined zinc. [BGS](https://www.bgs.ac.uk/mineralsuk/statistics/world-mineral-statistics/world-mineral-statistics-data-download/) can fill historical country production. [LME warehouse reports](https://www.lme.com/en/market-data/reports-and-data/warehouse-and-stocks-reports) show exchange-system stocks, not global inventory. HS trade paths must separate zinc ore/concentrate, unwrought metal and scrap.


**Other free API candidates:** [MetalCharts Free](https://metalcharts.org/api-pricing) advertises 200 weighted calls/month, 30 days of daily history and a zinc symbol, with attribution for commercial use. [SiftingIO Commodities Free](https://sifting.io/pricing?market=commodities) advertises 10,000 REST calls/month for internal, noncommercial evaluation; verify exact symbol coverage. Provider claims and benchmark rights require an account sample.

**Initial Investor choice:** monthly global price, country mine output, LME stock and trade context; pay for an explicitly named LME zinc daily series when needed. [Full ladder](../price-ladder.md).
