# United Kingdom — commodity data route

**Research snapshot: 19 December 2026.** A FAOSTAT production row is an annual **quantity**, not a market price. The [source extract](../evidence/faostat-qcl-latest-selected-production.csv) includes 15 selected crop/fibre/livestock products; the most recent nonblank source year can be **2022, 2023 or 2024**. Flags remain visible.

## Observed FAOSTAT production

| Source product | Year | Production (tonnes) | Flag |
| --- | ---: | ---: | --- |
| Barley | 2024 | 7,091,000 | official (`A`) |
| Meat of cattle with the bone, fresh or chilled | 2024 | 934,300 | official (`A`) |
| Meat of chickens, fresh or chilled | 2024 | 1,852,000 | official (`A`) |
| Wheat | 2024 | 11,146,000 | official (`A`) |

FAOSTAT area name: **United Kingdom of Great Britain and Northern Ireland**. FAOSTAT is a country-level source and may report an official, estimated, imputed or external-organization value. Crops, processed outputs and livestock products cannot be added into one meaningful “total commodity production.”

## National and market routes

| Source | What it adds | Frequency, access and caution |
| --- | --- | --- |
| [AHDB cereals and oilseeds](https://ahdb.org.uk/cereals-oilseeds/market-data) | UK delivered wheat/barley/rapeseed and futures comparisons | Futures updated weekdays; other price series usually weekly. [Download](https://ahdb.org.uk/cereals-oilseeds/futures-prices) limited to two years per selection; CME-sourced display has restrictive terms. |
| [DEFRA agricultural statistics](https://www.gov.uk/government/collections/agriculture-in-the-united-kingdom) | UK crop production and farm statistics | Annual official releases; check harvest year and UK/devolved geography. |
| [ICE agricultural markets](https://www.ice.com/agriculture) | London coffee/cocoa/white sugar and related futures | Venue/contract-specific, not UK farm-gate prices. |

## Interpretation

AHDB delivered wheat includes transport and merchant costs; its bread/feed grades differ. Record UK regional price basis and source reuse rights before comparing with CBOT or Euronext.

[Commodities overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Country index](README.md).
