# India — commodity data route

**Research snapshot: 19 December 2026.** A FAOSTAT production row is an annual **quantity**, not a market price. The [source extract](../evidence/faostat-qcl-latest-selected-production.csv) includes 15 selected crop/fibre/livestock products; the most recent nonblank source year can be **2022, 2023 or 2024**. Flags remain visible.

## Observed FAOSTAT production

| Source product | Year | Production (tonnes) | Flag |
| --- | ---: | ---: | --- |
| Barley | 2024 | 1,699,235 | official (`A`) |
| Cocoa beans | 2024 | 30,388 | official (`A`) |
| Coffee, green | 2024 | 363,000 | official (`A`) |
| Cotton lint, ginned | 2023 | 5,528,744 | official (`A`) |
| Maize (corn) | 2024 | 40,230,573 | official (`A`) |
| Meat of chickens, fresh or chilled | 2024 | 5,019,410 | official (`A`) |
| Natural rubber in primary forms | 2024 | 876,000 | external source (`X`) |
| Rice | 2024 | 217,867,864 | official (`A`) |
| Seed cotton, unginned | 2024 | 15,000,000 | estimated (`E`) |
| Soya beans | 2024 | 15,132,082 | official (`A`) |
| Sugar cane | 2024 | 453,158,494 | official (`A`) |
| Tea leaves | 2024 | 6,156,031 | imputed (`I`) |
| Wheat | 2024 | 113,292,368 | official (`A`) |

FAOSTAT area name: **India**. FAOSTAT is a country-level source and may report an official, estimated, imputed or external-organization value. Crops, processed outputs and livestock products cannot be added into one meaningful “total commodity production.”

## National and market routes

| Source | What it adds | Frequency, access and caution |
| --- | --- | --- |
| [India OGD/AGMARKNET](https://data.gov.in/catalog/current-daily-price-various-commodities-various-markets-mandi) | Mandi market, crop/variety, daily min/max/modal wholesale price | [One resource API page](https://data.gov.in/apis/9ef84268-d588-465a-a308-a864a43d0070) says the API does not exist; verify CSV/API availability per resource. |
| [NCDEX bhavcopy](https://ncdex.com/index.php/markets/bhavcopy) and [spot polling](https://www.ncdex.com/index.php/markets/livespot) | Contract EOD and indicative city/grade spot polls | The [NCDEX wheat contract](https://ncdex.com/products/WHEATFAQ) says futures/options are suspended until 31 March 2027; spot wheat quotations are a separate series. |
| [MCX cotton](https://www.mcxindia.com/products/agri-commodities/cotton), [NCDEX 29 mm cotton circular](https://ncdex.com/public/uploads/circulars/Circular%20for%20Modification%20in%20Contract%20Specifications%20of%2029%20mm%20Cotton01122026_1796126705.pdf) | Indian cotton futures by grade/contract | Record venue and specification changes; do not merge bales, kapas/seed cotton and lint. |

## Interpretation

National production estimates and procurement/MSP announcements need their own dated sources. Mandi quotes carry variety and location; a converted CBOT wheat or ICE cotton price is not an Indian mandi price.

[Commodities overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Country index](README.md).
