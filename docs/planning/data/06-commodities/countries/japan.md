# Japan — commodity data route

**Research snapshot: 19 December 2026.** A FAOSTAT production row is an annual **quantity**, not a market price. The [source extract](../evidence/faostat-qcl-latest-selected-production.csv) includes 15 selected crop/fibre/livestock products; the most recent nonblank source year can be **2022, 2023 or 2024**. Flags remain visible.

## Observed FAOSTAT production

| Source product | Year | Production (tonnes) | Flag |
| --- | ---: | ---: | --- |
| Barley | 2024 | 185,600 | official (`A`) |
| Maize (corn) | 2024 | 169 | estimated (`E`) |
| Meat of cattle with the bone, fresh or chilled | 2024 | 461,905 | imputed (`I`) |
| Meat of chickens, fresh or chilled | 2024 | 2,466,967 | imputed (`I`) |
| Palm oil | 2023 | 0 | official (`A`) |
| Rice | 2024 | 10,142,000 | official (`A`) |
| Soya beans | 2024 | 252,400 | official (`A`) |
| Sugar cane | 2024 | 1,157,310 | imputed (`I`) |
| Tea leaves | 2024 | 319,300 | official (`A`) |
| Wheat | 2024 | 1,029,000 | official (`A`) |

FAOSTAT area name: **Japan**. FAOSTAT is a country-level source and may report an official, estimated, imputed or external-organization value. Crops, processed outputs and livestock products cannot be added into one meaningful “total commodity production.”

## National and market routes

| Source | What it adds | Frequency, access and caution |
| --- | --- | --- |
| [MAFF agricultural statistics](https://www.maff.go.jp/j/tokei/sihyo/data/06.html) | Rice, wheat, livestock and other national crop quantities | Annual/seasonal official data; paddy versus milled rice and crop year are essential. |
| [Japan Customs trade statistics](https://www.customs.go.jp/toukei/info/index_e.htm) | Imports of wheat, soy, rice, cotton and energy by product | HS product, quantity and value are trade flows, not spot quotes. |
| [World Bank Pink Sheet](https://www.worldbank.org/en/research/commodity-markets), [USDA PSD](https://apps.fas.usda.gov/opendataweb/home) | International benchmark prices and Japanese supply/use estimates | International price translated at FX is derived, not a domestic Japanese transaction. |

## Interpretation

Prioritize MAFF rice and imported feed-grain balances. Japanese procurement, grade and retail prices need an explicitly local source; a U.S. grain future is only a global reference.

[Commodities overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Country index](README.md).
