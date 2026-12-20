# Thailand — commodity data route

**Research snapshot: 19 December 2026.** A FAOSTAT production row is an annual **quantity**, not a market price. The [source extract](../evidence/faostat-qcl-latest-selected-production.csv) includes 15 selected crop/fibre/livestock products; the most recent nonblank source year can be **2022, 2023 or 2024**. Flags remain visible.

## Observed FAOSTAT production

| Source product | Year | Production (tonnes) | Flag |
| --- | ---: | ---: | --- |
| Barley | 2024 | 190,988 | imputed (`I`) |
| Cocoa beans | 2024 | 123 | estimated (`E`) |
| Coffee, green | 2024 | 16,623 | official (`A`) |
| Cotton lint, ginned | 2023 | 1,510 | external source (`X`) |
| Maize (corn) | 2024 | 4,558,192 | official (`A`) |
| Meat of cattle with the bone, fresh or chilled | 2024 | 112,425 | estimated (`E`) |
| Meat of chickens, fresh or chilled | 2024 | 1,917,977 | imputed (`I`) |
| Natural rubber in primary forms | 2024 | 4,789,042 | official (`A`) |
| Palm oil | 2023 | 3,323,200 | external source (`X`) |
| Rice | 2024 | 33,551,337 | official (`A`) |
| Seed cotton, unginned | 2024 | 3,387 | imputed (`I`) |
| Soya beans | 2024 | 16,347 | official (`A`) |
| Sugar cane | 2024 | 82,435,400 | official (`A`) |
| Tea leaves | 2024 | 106,643 | official (`A`) |
| Wheat | 2024 | 1,320 | estimated (`E`) |

FAOSTAT area name: **Thailand**. FAOSTAT is a country-level source and may report an official, estimated, imputed or external-organization value. Crops, processed outputs and livestock products cannot be added into one meaningful “total commodity production.”

## Next source checks

1. Check the [FAOSTAT crops/livestock domain](https://www.fao.org/faostat/en/#data/QCL) for more commodities, area harvested, yield, exact item code and revised years.
2. Use [USDA PSD](https://apps.fas.usda.gov/opendataweb/home) for commodity-specific market-year supply/use forecasts where applicable; preserve the forecast release date.
3. Use [UN Comtrade](https://uncomtrade.org/docs/subscriptions/) for bilateral product trade and the national agriculture/market agency for farm-gate or wholesale prices. Trade values are not exchange quotations.
4. For any futures price, identify exchange, grade, contract month, unit, delivery place, settlement type and licence. [World Bank monthly prices](../evidence/world-bank-pink-sheet-nonmetal-coverage.csv) are international references, not a local price.

[Commodities overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Country index](README.md).
