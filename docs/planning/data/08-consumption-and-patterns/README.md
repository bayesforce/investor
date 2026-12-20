# Consumption and consumption patterns

Research snapshot: **19 December 2026**. This is folder 08 of the [Investor country-data plan](../README.md). It asks **how much households consume, what they spend on, who spends, where demand occurs and how quickly a change can be seen**. Food availability, retail turnover, payment volume, survey spending and national-accounts consumption answer different parts of that question.

## Read in this order

1. [Consumption primer](consumption-primer.md) defines the measures and the gaps between them.
2. [Source catalogue](source-catalogue.md) maps global, regional and national sources, including the six initial markets.
3. [Price ladder](price-ladder.md) starts with free bulk data and official APIs, then lists published subscriptions and quote-led transaction panels.
4. [Household spending](subjects/household-spending.md), [retail and digital demand](subjects/retail-and-digital.md), [food and essentials](subjects/food-and-essentials.md), and [payments and intent](subjects/payments-and-intent.md) give specific collection routes.
5. [Country index](countries/README.md) links **199 country/economy pages** with measured rows or explicit gaps. India, the US, China, the UK, Japan and Brazil have deeper official routes.
6. [Coverage and method](coverage-and-method.md), [data model](data-model.md) and [free-first collection plan](free-first-collection-plan.md) make the evidence usable for implementation.

## What the downloaded free files establish

| Measured source | Selected evidence | What it represents |
| --- | --- | --- |
| [World Bank WDI](evidence/wdi-household-consumption-latest.csv) | **1,037** latest nonblank country–indicator rows across **178** roster geographies and six annual household/NPISH measures | Aggregate spending level, real level, real per-person level, GDP share, growth and PPP amount. It does not show product mix. |
| [FAOSTAT Food Balances](evidence/faostat-food-supply-selected-latest.csv) | **3,439** selected country–food-group–measure rows across **181** roster geographies | Annual *estimated food available for human use* per person, usually through 2024; all selected rows have source flag `E`, and they are not a household purchase diary or actual intake. |
| [FAOSTAT household apparent intake](evidence/faostat-household-food-apparent-intake-latest.csv) | **468** food-group energy rows across **36** roster geographies | Survey-based apparent intake in kcal/person/day; survey years vary, and India’s mapped FAO wave is 2012 despite newer national HCES. |
| [FAOSTAT individual dietary intake](evidence/faostat-individual-food-intake-latest.csv) | **65** food-group energy rows across **five** roster geographies | Individual survey intake, rather than a supply balance; coverage is narrow and survey years vary. |
| [Eurostat COICOP 2018 shares](evidence/eurostat-consumption-shares-coicop2018-latest.csv) | **442** country–purpose rows across **34** roster geographies | Latest nonblank annual household spending shares in 13 purpose divisions, with 2023–2025 selected years. |
| [Eurostat COICOP 1999 shares](evidence/eurostat-consumption-shares-coicop1999-latest.csv) | **432** rows across **36** roster geographies | Older 12-division definition; retained for longer histories and countries not yet in the 2018 selection. |
| [World Bank GEM retail](evidence/world-bank-gem-retail-latest.csv) | **28** country monthly retail-volume-index rows | The downloaded archive's latest nonblank month, mostly 2026; it is a sales *index*, not currency spending or all services. |

These extracts are small samples of larger upstream datasets. The [method](coverage-and-method.md) records the exact selection and dates. National sources can be much more current or detailed, especially the [US BEA](https://www.bea.gov/data/consumer-spending/main), [India HCES](https://esankhyiki.mospi.gov.in/catalogue-main/catalogue?product=HCES), [China NBS retail releases](https://www.stats.gov.cn/english/), [UK ONS family spending](https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/expenditure/datasets/familyspendingworkbook1detailedexpenditureandtrends), [Japan FIES](https://www.stat.go.jp/english/data/kakei/) and [Brazil POF 2024–25](https://www.ibge.gov.br/estatisticas/sociais/populacao/48756-pof-pesquisa-de-orcamentos-familiares-2024-2025.html).

Folder [01 real economy](../01-real-economy-and-demographics/README.md) already includes household consumption's role in GDP. This folder follows the **composition, household distribution and faster demand signals**. Folder [06 commodities](../06-commodities/README.md) covers physical product production and prices; folder [07 energy](../07-energy/README.md) covers fuel and electricity supply. Collection and scheduling code belongs in **Investor**; database schema and migrations belong in **bayesforce-data**.
