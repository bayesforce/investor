# Coverage and method

Research/download snapshot: **19 December 2026**. The country roster matches folders 01–08: 193 UN members, Holy See and Palestine, plus Hong Kong SAR, Macao SAR, Kosovo and Taiwan as statistical geographies. This is a research inventory, not a production availability guarantee.

## Measured files

| File | Exact selection | Measured result | What it does not prove |
| --- | --- | --- | --- |
| [WDI extract](evidence/wdi-trade-external-tariffs-latest.csv) | Nine annual World Bank WDI indicators requested for all source-2 countries, 1900–2026; retain **latest nonblank** row and first/last year/count for each roster economy–indicator | **1,690** nonblank country–indicator rows across **196** of 199 geographies. Merchandise export/import rows: **192 each**; goods/services exports/imports: **181 each**; current account: **191**; FDI inflow: **196**; remittances: **189**; weighted/simple applied tariff: **184 each**. WDI source update field returned **2026-12-16**. | Latest *observation* is often older. All six selected tariff means ended in **2022**. The data provide no national tariff-line rate or product/partner exposure. |
| [UN Comtrade preview extract](evidence/comtrade-six-market-hs2-2024.csv) | Public keyless API, classification `HS`, annual `2024`, world partner `0`, `cmdCode=AG2` (HS2 aggregate), flows X/M; current reporter codes India `699`, US `842`, China `156`, UK `826`, Japan `392`, Brazil `76` | **1,162 rows**: 97 export and 97 import HS2 rows for each of India, US, China, UK and Japan; 96 each for Brazil. Each row retains source URL, trade value, quantity and net weight if returned. | Not bilateral, HS6, monthly or all modes of transit. Preview maximum is 500 records/query. A 96-row country sample is not evidence that the missing chapter has zero trade. |

The Comtrade extract was obtained with **12 separate API calls** and a pause between requests to stay below observed throttling. Query results were parsed from `data`; metadata references are in the source URL column. No API key or premium subscription was used. The WDI extract was downloaded from its public JSON API and filtered by the established roster. Blank data do not create CSV rows; country pages explicitly show a gap instead. The original full WDI API responses and the collection scripts were temporary local research aids, not production ingestion code.

## Freshness and comparison rules

Source `lastupdated` means the dataset was updated, not that every country has a new value. Show the **latest observation year** and release timestamp separately. National monthly customs and BoP reports may be far more current than harmonized annual files. Source latency varies by reporter; no universal “monthly by the tenth” promise is made.

Do not compare WDI merchandise exports directly with WDI goods/services exports or BoP goods as though they share coverage. Do not use the 2022 WDI applied-tariff mean as a 2026 legal rate. Comtrade's world partner aggregate is not a list of bilateral dependencies. DIP/PIP and BIS positions should remain separate from BoP transactions. For an applied tariff, country and product mapping must include the importer, origin, HS revision, national line and effective date.

## Still unverified

Authenticated national download and API quotas for India, China and Japan; latest all-reporter HS6 Comtrade completeness; every country's official customs portal; legal reuse of each source in a commercial Investor interface; paid-vendor sample payloads and contracts. These are explicit next checks rather than inferred coverage. The [country pages](countries/README.md) show measured WDI rows for every roster entry and national paths for the six initial markets.
