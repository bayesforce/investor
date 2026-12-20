# Free-first energy collection plan

The first useful Investor energy dataset can be built from downloadable public releases. Keep the acquisition and normalization scripts in **Investor**; put database schema and migrations in **bayesforce-data**. The [source catalogue](source-catalogue.md), [price ladder](price-ladder.md) and [measured coverage](coverage-and-method.md) define what each route supplies.

## 1. Register the observations before collecting them

Create a series registry with publisher, dataset and source code, country or market zone, fuel/product, physical flow, unit, frequency, reference period, release time, retrieval time and licence. Treat these as different series:

| Name | Meaning | Unit and time |
| --- | --- | --- |
| Brent reference price | International oil benchmark, not a country's crude production | USD/bbl, monthly Pink Sheet observation |
| Crude produced | Oil extracted in a country | TWh/year in OWID or thousand bbl/day for a JODI month |
| Crude processed | Refinery feedstock intake | Thousand bbl/day in JODI; tonnes or barrels in national files |
| Gasoline output | Finished refinery product | Thousand bbl/day in JODI; plant/product units in national files |
| Gas in storage | End-period inventory | Million m³ in JODI; daily working-gas volume in GIE |
| Electricity generation | Physical output from a fuel or all sources | TWh/year in OWID; TWh/month in Ember |
| Electricity price | Price for a bidding-zone delivery block | INR/kWh, BRL/MWh or EUR/MWh, market-specific |

The [data model](data-model.md) gives the full identity and revision fields. Do not sum LNG imports into total gas imports; they are a subset. Keep oil inputs, refinery outputs, grid generation, demand and market prices in separate tables or typed observations.

## 2. Download a reproducible global baseline

1. Retrieve the [Pink Sheet monthly workbook](https://www.worldbank.org/en/research/commodity-markets) and capture all nine energy price series, including unit and source workbook date. Compare old cells with the previous download; revisions are possible.
2. Pin an [OWID energy release](https://ourworldindata.org/datasets/energy/owid-energy). Load annual oil/gas and electricity variables with the original third-party provenance. Its latest year varies by metric and country.
3. Retrieve the [Ember monthly release](https://ember-energy.org/data/monthly-electricity-data/) or use its free-key API. Keep its `Series`/`Source` labels: demand and net imports are present beside generation in one numeric CSV column.
4. Download both [JODI Oil primary and secondary](https://www.jodidata.org/oil/database/data-downloads.aspx) annual CSVs. Map `INDPROD`, `REFINOBS` and `REFGROUT` by product. Preserve assessment code and month; do not accept an inconsistent total merely because it is nonblank.
5. Download the [JODI Gas world ZIP](https://www.jodidata.org/gas/database/data-downloads.aspx). Keep production, total trade, LNG components, deliveries and stocks with their units. The `M3` code denotes **million** cubic metres.

Keep the raw response, source URL, retrieval timestamp, file hash, parsed row count and parser version. Re-ingest revisions as new vintages. The five [evidence files](evidence/) are small audited extracts for planning, not the complete historical production database.

## 3. Add the six priority markets through national releases

| Market | Oil, gas and refining route | Electricity and price route | First acceptance test |
| --- | --- | --- | --- |
| United States | [EIA API](https://www.eia.gov/opendata/documentation.php) and [weekly petroleum report](https://www.eia.gov/petroleum/supply/weekly/) | EIA grid data; choose a specific ISO/RTO for market price | Retrieve one weekly refinery-input and one product-output series, then one named power zone/period. Paginate EIA at 5,000 rows/call. |
| India | [PPAC crude processing](https://ppac.gov.in/production/crude-processing), [petroleum products](https://ppac.gov.in/production/petroleum-products) and indigenous crude | [CEA/NPP](https://www.cea.nic.in/divisionPage/530?lang=en); [IEX day-ahead blocks](https://www.iexindia.com/market-data/day-ahead-market/market-snapshot?dp=YESTERDAY&fromDate=1&interval=ONE_FOURTH_HOUR&showGraph=true&toDate=1) | Compare a recent PPAC refinery total with JODI's India total; record the mismatch and provisional status. |
| China | [NBS monthly industrial energy](https://www.stats.gov.cn/english/PressRelease/202609/t20260916_1965338.html) | NBS/NEA power output; province or exchange for price | Preserve NBS **above-designated-size** scope; test exact Chinese source table before promising power-price coverage. |
| United Kingdom | [DESNZ Oil and Oil Products ET 3.12](https://www.gov.uk/government/statistics/oil-and-oil-products-section-3-energy-trends) | [Elexon Insights](https://developer.data.elexon.co.uk/) and ENTSO-E for named GB zones | Pull a monthly refinery throughput/product table and a daily GB market/system value, retaining their different dates. |
| Japan | [METI petroleum statistics](https://www.meti.go.jp/statistics/tyo/sekiyuka/) | [JEPX spot](https://www.jepx.jp/electricpower/market-data/spot/) and OCCTO | Resolve Japanese product names, the JEPX area/system price, and each delivery block. |
| Brazil | [ANP refinery open files](https://www.gov.br/anp/pt-br/centrais-de-conteudo/dados-abertos/processamento-de-petroleo-e-producao-de-derivados) | [ONS](https://www.ons.org.br/Paginas/topo/arquitetura-aberta.aspx) and [CCEE PLD](https://dadosabertos.ccee.org.br/dataset/pld_horario) | Download one refinery-month and one hourly PLD submarket. ANP fills the missing selected JODI Brazil refinery rows. |

The [199 country pages](countries/README.md) give the observed baseline and gaps for extending this order. For Europe, add [Eurostat](https://ec.europa.eu/eurostat/en/web/energy/information-data), [ENTSO-E](https://transparency.entsoe.eu/) and [GIE](https://www.gie.eu/transparency-platform/GIE_API_documentation_v007.pdf) by dataset and bidding zone, not by one generic “Europe” series.

## 4. Validate before scheduling

- Compare the original release to a parsed row for each source, including units, period, geography and status. Check that energy-equivalent TWh was not silently converted to petroleum barrels or gas m³.
- Alert when a source has stopped updating, arrives late, changes headers, removes history, or revises an old month. The extracted JODI country-months already show uneven lag.
- Flag balance failures. For India, selected JODI March 2026 `TOTCRUDE/INDPROD` and `TOTCRUDE/REFINOBS` are zero despite positive crude production and product output; retain raw rows but prefer current PPAC for operational figures.
- Distinguish an absent record from a published zero. An old LNG row is not a current LNG observation.
- Check source terms before displaying data to Investor users. An API key, broker login, or paid internal-use plan does not automatically authorize redistribution.

## 5. Buy only for a named gap

Specify the market, grade/product, region or bidding zone, exact field, earliest needed history, maximum tolerated delay, payload volume and user-display rights. Run a sample pull against the official source and the proposed vendor. The [price ladder](price-ladder.md) shows that subscriptions scale from inexpensive reference-price APIs to per-country grid feeds and direct exchange/assessor contracts. None of these prices is a substitute for verifying the exact series and contractual use.
