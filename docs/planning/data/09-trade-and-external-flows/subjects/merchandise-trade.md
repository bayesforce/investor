# Merchandise imports and exports

## Questions and minimum fields

For each country, ask **which HS product**, **which counterparty**, **which direction**, **what value and physical quantity**, **which month/year**, and **which declaration or estimate**. The base key is `(reporter customs territory, partner, flow, HS version, HS code, reference period, source, trade system)`. Store domestic exports separately from re-exports when published, and general imports separately from imports for consumption where available. Annual totals can be revised after monthly releases.

## Free collection routes

1. [UN Comtrade](https://comtrade.un.org/en/api-docs) provides a global reported matrix. A registered free key supports **100,000 records/call, 500 calls/day and 1/sec**. The keyless preview returns **at most 500 records**, so a successful preview does not prove a full HS6 download. Query source availability, then fetch by reporter, period, flow and product group with pagination/row-count checks. The [six-market sample](../evidence/comtrade-six-market-hs2-2024.csv) uses annual world-partner HS2 groups; it cannot answer bilateral exposure by itself.
2. [CEPII BACI](https://www.economie-internationale.fr/CEPII/fr/bdd_modele/bdd_modele_item.asp?id=37) provides a free, reconciled **annual HS6 bilateral** panel. It is better for long-run network and concentration analysis, but publication lags official monthly national releases and the values are adjusted to FOB.
3. [WITS Trade Stats](https://wits.worldbank.org/witsapiintro.aspx) provides aggregate exports/imports, partner and product-group indicators. It is efficient for a country summary, not a replacement for the full raw customs matrix.
4. Use **national official data for the six initial markets**: [India DGCI&S](https://www.commerce.gov.in/ministryofcommerce/node/893) monthly HS8 since 2007; [USITC DataWeb](https://www.usitc.gov/applications/dataweb/about) monthly HTS10/Schedule B10 and [Census API](https://www.census.gov/foreign-trade/reference/guides/Guide_to_the_International_Trade_API_Query_Builder_Tool.pdf); [China GACC public query](https://online.customs.gov.cn/static/pages/mySearch.html); [UK HMRC API](https://www.uktradeinfo.com/api-documentation/) monthly CN8; [Japan MOF downloads](https://www.customs.go.jp/toukei/info/tsdl_e.htm); [Brazil MDIC open CSV](https://www.gov.br/mdic/pt-br/assuntos/comercio-exterior/estatisticas/base-de-dados-bruta) monthly NCM8.

## Analyses that become possible

- **Import dependence:** import share by HS line and supplier, with diversification and concentration. Use physical quantities when the product is relatively homogeneous; value alone confounds price and volume.
- **Export specialization:** value/volume growth and world-market share by product. Re-exports should not be counted as domestic manufacturing.
- **Shock map:** for a product or input, link exporters, importers and downstream sectors; record whether customs data represent the eventual consuming country.
- **Trade balance:** calculate like-for-like goods exports minus imports for the *same source, period and valuation*. Never subtract an FOB export from a differently scoped BoP import without marking the definition.

## Validation and limits

Country and customs-territory codes need a versioned crosswalk: UN Comtrade's present India reporter is `699` and US is `842` ([UN help](https://comtradewiki.azurewebsites.net/docs/reporter-country-codes-and-their-custom-areas/)). Compare exporter-reported and importer-reported mirror flows, but expect differences from freight/insurance, origin versus consignment, transit, timing, confidentiality and thresholds. Flag zero, missing, suppressed and not-yet-reported separately. Do not treat the selected 2024 sample as a statement of current 2026 trade.
