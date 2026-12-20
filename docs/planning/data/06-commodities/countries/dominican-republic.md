# Dominican Republic — commodity data route

**Research snapshot: 19 December 2026.** A FAOSTAT production row is an annual **quantity**, not a market price. The [source extract](../evidence/faostat-qcl-latest-selected-production.csv) includes 15 selected crop/fibre/livestock products; the most recent nonblank source year can be **2022, 2023 or 2024**. Flags remain visible.

## Observed FAOSTAT production

| Source product | Year | Production (tonnes) | Flag |
| --- | ---: | ---: | --- |
| Cocoa beans | 2024 | 57,461 | official (`A`) |
| Coffee, green | 2024 | 24,838 | official (`A`) |
| Maize (corn) | 2024 | 91,449 | official (`A`) |
| Meat of cattle with the bone, fresh or chilled | 2024 | 67,693 | official (`A`) |
| Meat of chickens, fresh or chilled | 2024 | 421,615 | official (`A`) |
| Natural rubber in primary forms | 2024 | 57 | estimated (`E`) |
| Palm oil | 2023 | 48,000 | external source (`X`) |
| Rice | 2024 | 958,000 | estimated (`E`) |
| Sugar cane | 2024 | 4,948,100 | official (`A`) |

FAOSTAT area name: **Dominican Republic**. FAOSTAT is a country-level source and may report an official, estimated, imputed or external-organization value. Crops, processed outputs and livestock products cannot be added into one meaningful “total commodity production.”

## Next source checks

1. Check the [FAOSTAT crops/livestock domain](https://www.fao.org/faostat/en/#data/QCL) for more commodities, area harvested, yield, exact item code and revised years.
2. Use [USDA PSD](https://apps.fas.usda.gov/opendataweb/home) for commodity-specific market-year supply/use forecasts where applicable; preserve the forecast release date.
3. Use [UN Comtrade](https://uncomtrade.org/docs/subscriptions/) for bilateral product trade and the national agriculture/market agency for farm-gate or wholesale prices. Trade values are not exchange quotations.
4. For any futures price, identify exchange, grade, contract month, unit, delivery place, settlement type and licence. [World Bank monthly prices](../evidence/world-bank-pink-sheet-nonmetal-coverage.csv) are international references, not a local price.

[Commodities overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Country index](README.md).
