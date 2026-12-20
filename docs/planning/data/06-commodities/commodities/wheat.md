# Wheat

## What must be identified

Wheat is a family of grades. Record **hard/soft, red/white, winter/spring, protein, milling/feed quality, origin, FOB or delivered basis, moisture and crop year**. The World Bank's US hard red winter (HRW) and soft red winter (SRW) reference prices are separate monthly series. A CBOT contract is a different instrument, and an Indian mandi modal price is a local physical quote.

| Cost rung | Source and attainable data | Freshness / depth / payload | Limitation |
| --- | --- | --- | --- |
| Free | [World Bank Pink Sheet](https://www.worldbank.org/en/research/commodity-markets): US HRW **1960M01–2026M11**, US SRW **1979M01–2026M11**, both USD/tonne | One monthly value per benchmark; whole workbook | No daily/intraday bar, no every-country coverage. |
| Free | [FAOSTAT QCL](https://www.fao.org/faostat/en/#data/QCL) wheat production; [USDA PSD](https://apps.fas.usda.gov/opendataweb/home) production/use/trade/stock forecasts | Annual/crop-year, country specific; bulk/API | Quantities and outlook, not traded wheat prices. |
| Free | [USDA AMS](https://mymarketnews.ams.usda.gov/mymarketnews-api), [India AGMARKNET](https://data.gov.in/catalog/current-daily-price-various-commodities-various-markets-mandi), [UK AHDB](https://ahdb.org.uk/cereals-oilseeds/uk-delivered-prices), [IGC GOI](https://igc.int/en/public-site/markets/marketinfo-goi.aspx) | Local physical reports daily/weekly; IGC index daily | Location, grade and basis must be retained; source-specific export rights. |
| Free evaluation | [SiftingIO wheat reference](https://sifting.io/symbols/commodities/WHEAT) | Advertised live spot reference and historical bars; 10,000 REST calls/month | Personal/internal only; verify returned symbol, history and methodology; not CBOT wheat contract. |
| Free view / paid bulk | [CME](https://www.cmegroup.com/articles/2026/update-to-our-market-data-online-access-policy.hideRightRail.hideHeader.hideSubnav.hideFooter.hideAddThisExt.html) wheat contracts | Public logged-out hourly snapshot and next-business-day EOD; DataMine/history quote | Public page not a bulk/reuse licence. |
| £830/year | [IGC Grain Market Indicators](https://www.igc.int/en/public-site/publications.aspx) | Weekly FOB origin prices | Physical export quote, not all local cash markets. |
| £900/year | [IGC Grain Market Report](https://www.igc.int/en/public-site/publications.aspx) | Monthly balance database, 100+ countries | Forecast/statistics rather than minute prices. |
| $59/month | [API Ninjas Developer](https://api-ninjas.com/api/commodityprice) `wheat` futures | Live price; 1m–1d OHLCV, max 1,000 bars/call | Plan forbids caching/storage; exchange rights need checking. |

**India-specific check:** [NCDEX says wheat futures and options remain suspended through 31 March 2027](https://ncdex.com/products/WHEATFAQ). Its [spot polls](https://www.ncdex.com/index.php/markets/livespot) can still provide a wheat physical-price route. Do not present a suspended contract as a live Indian futures market.

**Collection order:** monthly World Bank; FAOSTAT/USDA crop balance; national physical prices with grade/location; official contract settlement only after a rights review. Store marketing-year vintages and policy events separately.
