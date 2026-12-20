# Livestock and dairy

Livestock data may measure a **live animal, carcass, chilled meat, wholesale cut or dairy product**. Per-kg meat reference prices do not map directly to cattle futures or farm-gate prices. Feed costs, slaughter weights and cold-chain location matter.

| Cost rung | Source and data | Frequency / scope | Limit |
| --- | --- | --- | --- |
| Free | [World Bank Pink Sheet](https://www.worldbank.org/en/research/commodity-markets): beef, chicken, lamb | Monthly reference prices; beef/chicken since Jan 1960, lamb since Jan 1971, through Nov 2026 | Named benchmark, not all meat cuts or live animals. |
| Free | [FAOSTAT QCL](https://www.fao.org/faostat/en/#data/QCL) cattle/chicken meat; [USDA NASS](https://quickstats.nass.usda.gov/api) | Annual country output / US herd and production series | Keep production element/unit, live-weight versus carcass basis. |
| Free | [USDA AMS My Market News](https://mymarketnews.ams.usda.gov/mymarketnews-api) | US livestock/meat physical reports, report-specific daily/weekly | 5,000 anonymous or 100,000 registered rows/request; report licence to check. |
| Free view / paid feed | [CME livestock/dairy](https://www.cmegroup.com/markets/agriculture.html), [B3 cattle](https://b3.com.br/en_us/data/public-data-hub/) | Named expiring contracts, venue-dependent EOD/live | Volume/open interest, grade and cash-settlement rule; product rights. |
| $59/month | [API Ninjas Developer](https://api-ninjas.com/api/commodityprice) live/feeder cattle, hogs, class III milk | Paid futures snapshot and history 1m–1d, max 1,000 bars/call | Storage forbidden on Developer. |

Add dairy-specific national production and wholesale data when it becomes a priority; this 15-item FAOSTAT evidence extract does not include milk.
