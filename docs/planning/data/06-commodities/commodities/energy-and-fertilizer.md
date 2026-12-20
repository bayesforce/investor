# Energy and fertilizer commodities

The metals folder covers metal products; this page covers crude oil, gas, coal and fertilizer inputs. These often drive crop costs and inflation, but they need their own hub, grade, freight and unit definitions.

| Product | Free price/quantity route | Resolution and source depth | Higher-cost route |
| --- | --- | --- | --- |
| Crude oil | World Bank average, Brent, Dubai since Jan 1960; WTI since Jan 1982; [EIA API](https://www.eia.gov/opendata/documentation.php) | Pink Sheet **monthly** through Nov 2026; EIA series-dependent daily/weekly/monthly | [CME/ICE](https://www.cmegroup.com/markets/energy.html) contract EOD/live, Platts/Argus physical assessments. |
| Natural gas / LNG | World Bank US, Europe, Japan LNG and gas index; EIA hub/storage data | Pink Sheet monthly; EIA varies by series, JSON max 5,000 rows/call | Venue and hub-specific futures, LNG physical assessments. |
| Coal | World Bank Australian and South African monthly benchmarks | Australian from Jan 1970, South African from Jan 1984, both through Nov 2026 | Physical freight/grade-specific assessments and derivative markets. |
| Fertilizer | World Bank phosphate rock, DAP, TSP, urea, potassium chloride | Monthly benchmark series through Nov 2026; [measured inventory](../evidence/world-bank-pink-sheet-nonmetal-coverage.csv) | Regional fertilizer assessments and direct supplier quotes. |

Record oil grade and barrel basis, gas hub/MMBtu, coal calorific value, fertilizer nutrient formulation, FOB/CFR/delivered terms and currency. The [EIA API](https://www.eia.gov/opendata/documentation.php) is a strong free US energy route, but a `daily` endpoint does not make all series daily. A futures contract and an assessed physical price answer different questions.
