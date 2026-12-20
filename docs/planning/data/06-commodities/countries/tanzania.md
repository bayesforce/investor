# Tanzania — commodity data route

**Research snapshot: 19 December 2026.** A FAOSTAT production row is an annual **quantity**, not a market price. The [source extract](../evidence/faostat-qcl-latest-selected-production.csv) includes 15 selected crop/fibre/livestock products; the most recent nonblank source year can be **2022, 2023 or 2024**. Flags remain visible.

## Observed FAOSTAT production

| Source product | Year | Production (tonnes) | Flag |
| --- | ---: | ---: | --- |
| Barley | 2024 | 7,544 | imputed (`I`) |
| Cocoa beans | 2024 | 15,000 | external source (`X`) |
| Coffee, green | 2024 | 77,417 | official (`A`) |
| Cotton lint, ginned | 2023 | 54,000 | estimated (`E`) |
| Maize (corn) | 2024 | 10,084,000 | official (`A`) |
| Meat of cattle with the bone, fresh or chilled | 2024 | 666,227 | official (`A`) |
| Meat of chickens, fresh or chilled | 2024 | 147,450 | official (`A`) |
| Palm oil | 2023 | 5,616 | imputed (`I`) |
| Rice | 2024 | 4,052,141 | imputed (`I`) |
| Seed cotton, unginned | 2024 | 282,510 | official (`A`) |
| Soya beans | 2024 | 42,738 | imputed (`I`) |
| Sugar cane | 2024 | 3,343,955 | estimated (`E`) |
| Tea leaves | 2024 | 128,783 | imputed (`I`) |
| Wheat | 2024 | 119,000 | official (`A`) |

FAOSTAT area name: **United Republic of Tanzania**. FAOSTAT is a country-level source and may report an official, estimated, imputed or external-organization value. Crops, processed outputs and livestock products cannot be added into one meaningful “total commodity production.”

## Next source checks

1. Check the [FAOSTAT crops/livestock domain](https://www.fao.org/faostat/en/#data/QCL) for more commodities, area harvested, yield, exact item code and revised years.
2. Use [USDA PSD](https://apps.fas.usda.gov/opendataweb/home) for commodity-specific market-year supply/use forecasts where applicable; preserve the forecast release date.
3. Use [UN Comtrade](https://uncomtrade.org/docs/subscriptions/) for bilateral product trade and the national agriculture/market agency for farm-gate or wholesale prices. Trade values are not exchange quotations.
4. For any futures price, identify exchange, grade, contract month, unit, delivery place, settlement type and licence. [World Bank monthly prices](../evidence/world-bank-pink-sheet-nonmetal-coverage.csv) are international references, not a local price.

[Commodities overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Country index](README.md).
