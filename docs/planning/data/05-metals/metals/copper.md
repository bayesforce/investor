# Copper: sources and purchasing path

## Define the observation

[LME copper](https://www.lme.com/en/metals/non-ferrous/lme-copper), [COMEX copper](https://www.cmegroup.com/markets/metals/base/copper.html), [SHFE copper](https://www.shfe.cn/eng/reports/index.html) and [MCX copper](https://classic.mcxindia.com/market-data/bhavcopy) are different markets. The price can mean LME cash, 3-month, an expiry-specific future, physical cathode delivered to a named place, or concentrate. Concentrate treatment/refining charges and regional cathode premia are extra economic variables. Convert COMEX cents/lb to USD/t only after retaining original unit and contract; do not assume parity with LME.

## Ascending access ladder

| Cost/access | What to request | Time resolution, payload and limit |
| --- | --- | --- |
| **Free** | [World Bank monthly Copper](../evidence/world-bank-pink-sheet-metal-coverage.csv) | USD/metric ton; 803 observed months in one workbook. |
| **Free public report** | [LME current-year](https://www.lme.com/en/market-data/accessing-market-data/historical-data), [CME EOD](https://www.cmegroup.com/articles/faqs/access-to-cme-group-settlement-data-faq.html), MCX bhavcopy, SHFE reports | LME next-day current-year reports; CME after midnight CT. Different contract/prompts and usage rights. |
| **Free small API** | MetalAPI / MetalpriceAPI | 100 calls/month, daily provider quote; validate industrial symbol against a named venue. |
| **About $4.99–$5/month** | Generic API Lite/Essential | 1,000 calls/month, 30-minute update/delay. A quote endpoint may not return contract OHLCV. |
| **$19.99/month** | [Metals-API Copper tier](https://metals-api.com/pricing) | 2,500 calls/month, 60/min, up to 10 symbols or 30 days per timeseries call; 10-minute update. Verify LME symbol entitlement. |
| **$85 per contract/year/report** | [LME standard historical file](https://www.lme.com/en/market-data/accessing-market-data/historical-data) | Named LME copper daily report type. A second report/year/contract is another unit; premium OHLC is $470/unit. |
| **From $105/month EOD** | CME DataMine | Official COMEX settlement data in the selected package; confirm venue and external rights. |
| **Quote/licence** | LME/CME/SHFE/MCX live data, physical cathode/concentrate assessment | Tick/depth, grades, location and redistributable screen rights priced by contract. |

[USGS MCS](https://www.usgs.gov/data/mineral-commodity-summaries-2026-data-release) reports mine and refinery output separately; the [ICSG Factbook](https://icsg.org/copper-factbook/) covers mine, refined production, use and recycling. [LME warehouse stocks](https://www.lme.com/en/market-data/reports-and-data/warehouse-and-stocks-reports) and [CME registrar reports](https://www.cmegroup.com/clearing/operations-and-deliveries/registrar-reports.html) represent their own warehouse networks. Trade in ore/concentrate, refined copper and scrap needs separate HS codes.


**Other free API candidates:** [API Ninjas Free](https://api-ninjas.com/api/metalsprice) also advertises 3,000 evaluation-only calls/month (100/hour) for this metal at the last daily close; copper and aluminium are futures-derived in its response. [MetalCharts Free](https://metalcharts.org/api-pricing) advertises 200 weighted calls/month, 30 days of daily history and all 13 listed metals in one live quote call, with attribution for commercial use. [SiftingIO Commodities Free](https://sifting.io/pricing?market=commodities) advertises 10,000 REST calls/month for internal, noncommercial evaluation; verify exact symbol coverage. Provider claims and benchmark rights require an account sample.

**Initial Investor choice:** monthly global price plus mine/refinery/stock/trade context; purchase one specified LME report or COMEX package only after choosing the market and user-facing use. [Full ladder](../price-ladder.md).
