# Cotton

## Three different physical products

**Seed cotton/kapas**, **ginned lint** and **cottonseed** have different production quantities and prices. For lint, keep staple length, micronaire/quality, origin, bale definition, shipment basis and crop season. The World Bank's **Cotton A Index** is a monthly international reference, while [ICE Cotton No. 2](https://www.ice.com/agriculture) is an expiring exchange futures contract; neither is an Indian farm-gate quote.

| Cost rung | Source and attainable data | Freshness / depth / payload | Limitation |
| --- | --- | --- | --- |
| Free | [World Bank Pink Sheet](https://www.worldbank.org/en/research/commodity-markets), Cotton A Index | Monthly **1960M01–2026M11**, USD/kg, whole workbook | No exchange contract OHLCV. |
| Free | [FAOSTAT QCL](https://www.fao.org/faostat/en/#data/QCL), selected seed cotton and ginned lint | Country annual production; seed cotton generally through 2024; ginned lint selected latest 2023 | Never sum seed cotton and lint. Preserve flags and different latest years. |
| Free | [ICAC statistics](https://icac.org/publications/statistics), USDA PSD | Country cotton balances and outlook, periodic | Bulk API and licence need verification. |
| Free | [AGMARKNET/OGD](https://data.gov.in/catalog/current-daily-price-various-commodities-various-markets-mandi), [NCDEX spot](https://www.ncdex.com/index.php/markets/livespot) | Indian market/grade/local physical quotes, usually daily when posted | Mandi grade, variety and unit differ; a resource may lack an API. |
| Free evaluation | [SiftingIO cotton reference](https://sifting.io/symbols/commodities/COTTON) | Advertised live spot reference and historical bars; 10,000 REST calls/month | Internal/noncommercial tier; verify actual history, price basis and symbol spelling; not ICE No. 2 contract. |
| Free view / paid feed | [ICE US](https://www.ice.com/agriculture), [MCX cotton](https://www.mcxindia.com/products/agri-commodities/cotton), [NCDEX bhavcopy](https://ncdex.com/index.php/markets/bhavcopy) | Expiring futures contract prices/settlements | Instrument specs and redistribution rights. NCDEX [29 mm contract changed in Dec 2026](https://ncdex.com/public/uploads/circulars/Circular%20for%20Modification%20in%20Contract%20Specifications%20of%2029%20mm%20Cotton01122026_1796126705.pdf). |
| $59/month | [API Ninjas Developer](https://api-ninjas.com/api/commodityprice) `cotton` | Live futures price; 1m–1d OHLCV, 1,000 points/call | Storage forbidden on Developer; verify the continuous-contract methodology and licence. |

**Collection order:** A Index and production first; add quality-specific local spot and official futures contract EOD next. Cotton lint is not interchangeable with seed cotton or an unspecified “bale.”
