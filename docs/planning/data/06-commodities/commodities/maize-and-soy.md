# Maize and the soybean complex

The commodity chain includes **maize/corn** and **soybeans → soybean meal + soybean oil**. Crush yields and basis vary; soybean oil and meal prices cannot be treated as extra soybean production. Keep US bushels separate from tonnes until commodity-specific conversions are applied.

| Cost rung | Source and attainable data | Frequency / scope | What to verify |
| --- | --- | --- | --- |
| Free | [World Bank Pink Sheet](https://www.worldbank.org/en/research/commodity-markets): maize, soybeans, soy oil, soymeal; plus rapeseed/sunflower oil | Monthly international benchmark values through Nov 2026; maize/soy trio since Jan 1960 | Quote basis and underlying benchmark. |
| Free | [FAOSTAT QCL](https://www.fao.org/faostat/en/#data/QCL), [USDA PSD](https://apps.fas.usda.gov/opendataweb/home), [AMIS](https://www.amis-outlook.org/home) | Annual output and marketing-year supply/use/stock estimates | Forecast vintage, crop year and processing stage. |
| Free | [Brazil CONAB](https://portaldeinformacoes.conab.gov.br/), [USDA AMS](https://mymarketnews.ams.usda.gov/mymarketnews-api), [IGC public index](https://igc.int/en/public-site/markets/marketinfo-goi.aspx) | National crop/physical markets, often weekly/monthly; IGC index daily | Origin, port, grade and FOB/inland basis. |
| Free view / paid feed | [CME/CBOT](https://www.cmegroup.com/markets/agriculture.html), [DCE](https://www.dce.com.cn/), [B3](https://b3.com.br/en_us/data/public-data-hub/) | Expiring maize/soy complex contracts, EOD or live under entitlement | Product code, contract, venue, unit, rights. |
| £830/year | [IGC weekly export quotes](https://www.igc.int/en/public-site/publications.aspx) | Origin-specific FOB grain/oilseed quotes | Whether subscription includes downloadable history. |
| $59/month | [API Ninjas Developer](https://api-ninjas.com/api/commodityprice) `corn`, `soybean`, `soybean_oil`, `soybean_meal` | Live futures and 1m–1d OHLCV; 1,000 points/call | Developer storage prohibition and continuous-contract logic. |

**Collection order:** use World Bank/FAOSTAT for history; USDA/CONAB/AMIS for crop balances; national cash routes and contract EOD only after instrument/rights checks. Model Brazilian first and second maize crops separately where CONAB reports them.
