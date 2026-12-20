# Nicaragua — commodity data route

**Research snapshot: 19 December 2026.** A FAOSTAT production row is an annual **quantity**, not a market price. The [source extract](../evidence/faostat-qcl-latest-selected-production.csv) includes 15 selected crop/fibre/livestock products; the most recent nonblank source year can be **2022, 2023 or 2024**. Flags remain visible.

## Observed FAOSTAT production

| Source product | Year | Production (tonnes) | Flag |
| --- | ---: | ---: | --- |
| Cocoa beans | 2023 | 9,317 | official (`A`) |
| Coffee, green | 2023 | 143,337 | official (`A`) |
| Cotton lint, ginned | 2023 | 2,299 | imputed (`I`) |
| Maize (corn) | 2023 | 355,856 | official (`A`) |
| Meat of cattle with the bone, fresh or chilled | 2023 | 152,223 | official (`A`) |
| Meat of chickens, fresh or chilled | 2023 | 163,310 | official (`A`) |
| Palm oil | 2023 | 148,622 | official (`A`) |
| Rice | 2023 | 498,969 | official (`A`) |
| Seed cotton, unginned | 2023 | 7,252 | imputed (`I`) |
| Soya beans | 2023 | 10,000 | external source (`X`) |
| Sugar cane | 2023 | 6,964,837 | official (`A`) |

FAOSTAT area name: **Nicaragua**. FAOSTAT is a country-level source and may report an official, estimated, imputed or external-organization value. Crops, processed outputs and livestock products cannot be added into one meaningful “total commodity production.”

## Next source checks

1. Check the [FAOSTAT crops/livestock domain](https://www.fao.org/faostat/en/#data/QCL) for more commodities, area harvested, yield, exact item code and revised years.
2. Use [USDA PSD](https://apps.fas.usda.gov/opendataweb/home) for commodity-specific market-year supply/use forecasts where applicable; preserve the forecast release date.
3. Use [UN Comtrade](https://uncomtrade.org/docs/subscriptions/) for bilateral product trade and the national agriculture/market agency for farm-gate or wholesale prices. Trade values are not exchange quotations.
4. For any futures price, identify exchange, grade, contract month, unit, delivery place, settlement type and licence. [World Bank monthly prices](../evidence/world-bank-pink-sheet-nonmetal-coverage.csv) are international references, not a local price.

[Commodities overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Country index](README.md).
