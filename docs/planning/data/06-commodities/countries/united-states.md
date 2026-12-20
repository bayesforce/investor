# United States — commodity data route

**Research snapshot: 19 December 2026.** A FAOSTAT production row is an annual **quantity**, not a market price. The [source extract](../evidence/faostat-qcl-latest-selected-production.csv) includes 15 selected crop/fibre/livestock products; the most recent nonblank source year can be **2022, 2023 or 2024**. Flags remain visible.

## Observed FAOSTAT production

| Source product | Year | Production (tonnes) | Flag |
| --- | ---: | ---: | --- |
| Barley | 2024 | 3,131,660 | official (`A`) |
| Coffee, green | 2024 | 3,817 | official (`A`) |
| Cotton lint, ginned | 2023 | 2,627,060 | official (`A`) |
| Maize (corn) | 2024 | 377,632,690 | official (`A`) |
| Meat of cattle with the bone, fresh or chilled | 2024 | 12,289,768 | official (`A`) |
| Meat of chickens, fresh or chilled | 2024 | 20,176,637 | official (`A`) |
| Rice | 2024 | 10,075,780 | official (`A`) |
| Seed cotton, unginned | 2024 | 9,573,295 | imputed (`I`) |
| Soya beans | 2024 | 118,836,440 | official (`A`) |
| Sugar cane | 2024 | 31,609,950 | official (`A`) |
| Wheat | 2024 | 53,650,020 | official (`A`) |

FAOSTAT area name: **United States of America**. FAOSTAT is a country-level source and may report an official, estimated, imputed or external-organization value. Crops, processed outputs and livestock products cannot be added into one meaningful “total commodity production.”

## National and market routes

| Source | What it adds | Frequency, access and caution |
| --- | --- | --- |
| [USDA NASS Quick Stats](https://quickstats.nass.usda.gov/api) | State/county crop acreage, production, yield, stocks | Free key; [50,000-row response cap](https://quickstats.nass.usda.gov/api) and filters. Preserve survey/census source and release vintage. |
| [USDA PSD](https://apps.fas.usda.gov/opendataweb/home), [WASDE](https://www.usda.gov/oce/commodity/wasde) | Country/world crop balances, market-year forecasts, ending stocks | PSD has downloadable commodity files and a key-based API; WASDE is monthly; forecasts revise. |
| [USDA AMS My Market News](https://mymarketnews.ams.usda.gov/mymarketnews-api) | Physical grade/location agricultural market reports | Free account key; 5,000 rows/request anonymous or 100,000 registered. |
| [CME/CBOT](https://www.cmegroup.com/markets/agriculture.html), [ICE U.S.](https://www.ice.com/agriculture) | Wheat, corn, soy, livestock and soft-commodity futures | Daily public display; named contract EOD/live history and product rights differ. |

## Interpretation

CBOT wheat/corn/soy and ICE cotton/coffee/cocoa/sugar are trading benchmarks. County crop data, USDA physical reports and futures settlements must remain distinct. Preserve wheat class and crop marketing year.

[Commodities overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Country index](README.md).
