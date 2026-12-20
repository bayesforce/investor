# Brazil — commodity data route

**Research snapshot: 19 December 2026.** A FAOSTAT production row is an annual **quantity**, not a market price. The [source extract](../evidence/faostat-qcl-latest-selected-production.csv) includes 15 selected crop/fibre/livestock products; the most recent nonblank source year can be **2022, 2023 or 2024**. Flags remain visible.

## Observed FAOSTAT production

| Source product | Year | Production (tonnes) | Flag |
| --- | ---: | ---: | --- |
| Barley | 2024 | 427,956 | official (`A`) |
| Cocoa beans | 2024 | 297,509 | official (`A`) |
| Coffee, green | 2024 | 3,387,724 | official (`A`) |
| Cotton lint, ginned | 2023 | 2,923,677 | official (`A`) |
| Maize (corn) | 2024 | 114,953,303 | official (`A`) |
| Meat of cattle with the bone, fresh or chilled | 2024 | 10,237,584 | official (`A`) |
| Meat of chickens, fresh or chilled | 2024 | 13,714,702 | official (`A`) |
| Natural rubber in primary forms | 2024 | 263,672 | official (`A`) |
| Palm oil | 2023 | 637,353 | official (`A`) |
| Rice | 2024 | 10,671,490 | official (`A`) |
| Seed cotton, unginned | 2024 | 8,523,606 | official (`A`) |
| Soya beans | 2024 | 144,473,768 | official (`A`) |
| Sugar cane | 2024 | 759,662,482 | official (`A`) |
| Tea leaves | 2024 | 2,011 | official (`A`) |
| Wheat | 2024 | 7,633,178 | official (`A`) |

FAOSTAT area name: **Brazil**. FAOSTAT is a country-level source and may report an official, estimated, imputed or external-organization value. Crops, processed outputs and livestock products cannot be added into one meaningful “total commodity production.”

## National and market routes

| Source | What it adds | Frequency, access and caution |
| --- | --- | --- |
| [CONAB information portal](https://portaldeinformacoes.conab.gov.br/) | Grain crop-area, production/yield forecasts and weekly/monthly agricultural prices | The grain-safra series and market-price series are public; keep forecast issue date and crop year. |
| [B3 public data hub](https://b3.com.br/en_us/data/public-data-hub/), [UP2DATA commodities](https://www.b3.com.br/main.jsp?doui_processActionId=setLocaleProcessAction&locale=en_US&lumA=1&lumII=2C9FBE6363B13B3A0163B28EE6C0267F&lumPageId=8A6A922D600EFE0901600F1239093F20) | Corn, soy, Arabica coffee, live cattle and ethanol futures | Public daily bulletin versus paid delivery; retain B3 contract code/expiry and Brazilian FOB basis. |
| [Comex Stat](https://comexstat.mdic.gov.br/en/home), [UN Comtrade](https://uncomtrade.org/docs/subscriptions/) | Soy, maize, coffee, sugar and cotton exports | FOB value divided by tonnes is a unit value, not a B3 or ICE spot quote. |

## Interpretation

CONAB safra forecasts are revised monthly and differ from FAOSTAT settled annual history. Brazilian second-crop maize and Santos FOB soy need their own season/location fields.

[Commodities overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Country index](README.md).
