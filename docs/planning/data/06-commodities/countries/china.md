# China — commodity data route

**Research snapshot: 19 December 2026.** A FAOSTAT production row is an annual **quantity**, not a market price. The [source extract](../evidence/faostat-qcl-latest-selected-production.csv) includes 15 selected crop/fibre/livestock products; the most recent nonblank source year can be **2022, 2023 or 2024**. Flags remain visible.

## Observed FAOSTAT production

| Source product | Year | Production (tonnes) | Flag |
| --- | ---: | ---: | --- |
| Barley | 2024 | 985,986 | estimated (`E`) |
| Coffee, green | 2024 | 114,951 | estimated (`E`) |
| Cotton lint, ginned | 2023 | 5,617,900 | official (`A`) |
| Maize (corn) | 2024 | 295,140,070 | official (`A`) |
| Meat of cattle with the bone, fresh or chilled | 2024 | 7,026,373 | estimated (`E`) |
| Meat of chickens, fresh or chilled | 2024 | 16,066,790 | estimated (`E`) |
| Natural rubber in primary forms | 2024 | 877,600 | external source (`X`) |
| Palm oil | 2023 | 112,877 | estimated (`E`) |
| Rice | 2024 | 209,173,000 | official (`A`) |
| Seed cotton, unginned | 2024 | 18,700,000 | estimated (`E`) |
| Soya beans | 2024 | 20,655,000 | official (`A`) |
| Sugar cane | 2024 | 102,568,937 | official (`A`) |
| Tea leaves | 2024 | 16,298,900 | estimated (`E`) |
| Wheat | 2024 | 140,105,000 | official (`A`) |

FAOSTAT area name: **China**. FAOSTAT is a country-level source and may report an official, estimated, imputed or external-organization value. Crops, processed outputs and livestock products cannot be added into one meaningful “total commodity production.”

## National and market routes

| Source | What it adds | Frequency, access and caution |
| --- | --- | --- |
| [NBS grain production bulletin](https://www.stats.gov.cn/english/PressRelease/202612/t20261214_1966065.html) | Official wheat, rice, maize area/output/yield and province tables | Annual release with revisions; data are not exchange settlement prices. |
| [Dalian Commodity Exchange](https://www.dce.com.cn/), [Zhengzhou Commodity Exchange](https://www.czce.com.cn/) | Corn/soybean/oils and cotton/sugar/other China futures | Product specifications and public daily reports need instrument/date sampling; licensed live delivery priced separately. |
| [UN Comtrade](https://uncomtrade.org/docs/subscriptions/) and [USDA PSD](https://apps.fas.usda.gov/opendataweb/home) | Imports, exports, stock/use forecasts | Trade classifications and USDA market year differ from NBS calendar-year output. |

## Interpretation

Wheat, paddy rice, milled rice, imported soybeans and cotton lint are separate physical products. Do not treat a China futures close as a national farm-gate price.

[Commodities overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Country index](README.md).
