# Bangladesh — commodity data route

**Research snapshot: 19 December 2026.** A FAOSTAT production row is an annual **quantity**, not a market price. The [source extract](../evidence/faostat-qcl-latest-selected-production.csv) includes 15 selected crop/fibre/livestock products; the most recent nonblank source year can be **2022, 2023 or 2024**. Flags remain visible.

## Observed FAOSTAT production

| Source product | Year | Production (tonnes) | Flag |
| --- | ---: | ---: | --- |
| Barley | 2024 | 195 | official (`A`) |
| Cotton lint, ginned | 2023 | 21,100 | official (`A`) |
| Maize (corn) | 2024 | 4,592,508 | official (`A`) |
| Meat of cattle with the bone, fresh or chilled | 2024 | 204,685 | imputed (`I`) |
| Meat of chickens, fresh or chilled | 2024 | 232,508 | imputed (`I`) |
| Natural rubber in primary forms | 2024 | 23,000 | external source (`X`) |
| Rice | 2024 | 60,570,453 | official (`A`) |
| Seed cotton, unginned | 2024 | 63,000 | estimated (`E`) |
| Soya beans | 2024 | 106,833 | official (`A`) |
| Sugar cane | 2024 | 2,933,694 | official (`A`) |
| Tea leaves | 2024 | 437,652 | estimated (`E`) |
| Wheat | 2024 | 1,172,242 | official (`A`) |

FAOSTAT area name: **Bangladesh**. FAOSTAT is a country-level source and may report an official, estimated, imputed or external-organization value. Crops, processed outputs and livestock products cannot be added into one meaningful “total commodity production.”

## Next source checks

1. Check the [FAOSTAT crops/livestock domain](https://www.fao.org/faostat/en/#data/QCL) for more commodities, area harvested, yield, exact item code and revised years.
2. Use [USDA PSD](https://apps.fas.usda.gov/opendataweb/home) for commodity-specific market-year supply/use forecasts where applicable; preserve the forecast release date.
3. Use [UN Comtrade](https://uncomtrade.org/docs/subscriptions/) for bilateral product trade and the national agriculture/market agency for farm-gate or wholesale prices. Trade values are not exchange quotations.
4. For any futures price, identify exchange, grade, contract month, unit, delivery place, settlement type and licence. [World Bank monthly prices](../evidence/world-bank-pink-sheet-nonmetal-coverage.csv) are international references, not a local price.

[Commodities overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Country index](README.md).
