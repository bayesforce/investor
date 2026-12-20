# Free-first consumption collection plan

## 1. Create the series and taxonomy registries

Start with six measure families: **national accounts**, **household survey**, **retail**, **food supply**, **payment**, and **intent**. Use the [data model](data-model.md) to identify each source row. Version COICOP 1999 and 2018 separately; map selected national product codes only after a documented concordance. Record source currency, unit, seasonality, household/NPISH boundary, date and release vintage.

## 2. Ingest the free international baseline

1. Query the six [WDI household+NPISH indicators](evidence/wdi-household-consumption-latest.csv) for the 199-country roster, saving complete response and metadata. Use annual **nominal, real and PPP** measures for distinct purposes. Alert when a country's latest year trails the rest.
2. Download [FAOSTAT Food Balances](https://www.fao.org/faostat/en/#data/FBS) once per new bulk release. Store item, element, unit, year, value and `Flag`. Separately ingest [household apparent-intake](evidence/faostat-household-food-apparent-intake-latest.csv) and [individual dietary-intake](evidence/faostat-individual-food-intake-latest.csv) survey waves, with survey, geography, age and sex. Their coverage is much narrower than balances; keep all three definitions separate.
3. Query [Eurostat COICOP 2018](https://ec.europa.eu/eurostat/databrowser/product/view/nama_10_cp18) household shares by country/year. Keep [COICOP 1999](https://ec.europa.eu/eurostat/databrowser/product/view/tec00134) for its longer older history; identify the changeover rather than splicing codes. Add the [OECD purpose dataset](https://data-explorer.oecd.org/) after a sample SDMX query and budget downloads below 60/hour.
4. Load the [GEM retail index](evidence/world-bank-gem-retail-latest.csv) as a convenience baseline for the 28 measured countries; move to national releases for freshness. Do not compare raw index levels between different base years.
5. Register [ICP 2021](https://www.worldbank.org/en/programs/icp/data) as the cross-country category and PPP benchmark. Test its DataBank export before scheduling it; no ICP category payload was included in this folder's measured evidence.

Retain file hashes, row counts, original labels and *every* release vintage. The compact [evidence CSVs](evidence/) are audit samples, not full production archives.

## 3. Add the six priority markets

| Market | First category/distribution pull | First current-demand pull | Acceptance check |
| --- | --- | --- | --- |
| US | [BEA PCE product type](https://www.bea.gov/data/consumer-spending/main), [BLS CE tables](https://www.bls.gov/cex/) | [Census monthly retail](https://www.census.gov/retail/sales.html) | Show one goods and one service PCE series, one CE income-decile table and one retail-vintage revision. |
| India | [HCES 2023–24](https://esankhyiki.mospi.gov.in/catalogue-main/catalogue?product=HCES) state/rural-urban category share | MoSPI PFCE release; [NPCI UPI](https://www.npci.org.in/product/upi/product-statistics?financialYear=2026-27) as payment proxy | Compare survey MPCE with national-accounts PFCE only after unit, period and denominator alignment. |
| China | [NBS household consumption](https://www.stats.gov.cn/english/) by purpose and rural/urban | [NBS monthly retail and online](https://www.stats.gov.cn/sj/zxfbhjd/202612/t20261215_1966080.html) | Keep total retail, online subchannel and above-designated-size subset separate. |
| UK | [ONS Family Spending](https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/expenditure/datasets/familyspendingworkbook1detailedexpenditureandtrends) | [ONS GB retail value/volume](https://www.ons.gov.uk/businessindustryandtrade/retailindustry/datasets/retailsales/current) | Record UK-versus-GB geography and the corrected 2023/2024 survey error estimates. |
| Japan | [FIES monthly tables](https://www.stat.go.jp/english/data/kakei/) | [METI retail](https://www.meti.go.jp/english/statistics/) | Preserve all-households versus two-or-more-person population and household size. |
| Brazil | [POF 2024–25 first results](https://www.ibge.gov.br/estatisticas/sociais/populacao/48756-pof-pesquisa-de-orcamentos-familiares-2024-2025.html) | [PMC monthly retail](https://www.ibge.gov.br/en/statistics/economic/trade/18159-monthly-survey-of-trade.html), [Pix](https://dadosabertos.bcb.gov.br/dataset/pix) | Check which 2024–25 tables are released; do not relabel Pix transfers as household consumption. |

## 4. Validate and make a purchase decision

Compare one month/quarter of each official retail/PCE release to its later revision, and compare one country/year category-share total to roughly 100%. Add source-break alerts when base years, COICOP definitions or survey methods change. Treat payment/search signals as candidate **nowcast features** and evaluate them using the release vintage available before the official target month.

When free data leave a specific gap, request a paid sample for the **country, cohort, product category, channel, historical span, latency and display right** required. The [price ladder](price-ladder.md) shows that published API plans buy normalization and capacity; scanner, card and household-purchase panels are quote-led and may cover only a subset of retailers or payment methods. Establish sample projection and redistribution rights before contracting.
