# Sectoral decomposition: from country economy to industries and firms

Research snapshot: **19 December 2026**. This is folder 10 of the [Investor country-data plan](../README.md). It asks **what a country produces, who works in each activity, which markets are growing, what drives demand and supply, and which firms participate**. It connects country macro data from folders 01–09 to a future company-level layer.

## Read in this order

1. [Classification and sector map](sector-map.md) translates the user's primary, secondary, tertiary and quaternary language into comparable economic activities. Quaternary themes are an **overlay** across official industries, not a fourth additive slice of GDP.
2. [Sizing and triangulation method](sizing-and-triangulation.md) explains how to reconcile value added with GDP, then bring in employment, business sales, physical production and faster proxies without double counting.
3. [Source catalogue](source-catalogue.md) ranks official cross-country data, national releases and nonofficial research by what each actually measures. [Specialist sources](specialist-sources.md) cover industries from farms to robotics; [faster sector signals](fast-sector-signals.md) compare India, US, China, UK, Japan and Brazil workarounds, including payment and retail data. [Price ladder](price-ladder.md) distinguishes free data from quoted/commercial products.
4. Guides cover [primary](sectors/primary.md), [secondary](sectors/secondary.md), [tertiary](sectors/tertiary.md) and [quaternary/cross-cutting technology](sectors/quaternary.md) activities.
5. [Country index](countries/README.md) links **199 country/economy pages** with the measured broad-industry baseline. India, the US, China, the UK, Japan and Brazil have more detailed national routes.
6. [Company discovery](company-discovery.md), [data model](data-model.md), [free-first collection plan](free-first-collection-plan.md) and [coverage and method](coverage-and-method.md) describe implementation and remaining checks.

## What the downloaded baseline establishes

The [WDI extract](evidence/wdi-sector-baseline-latest.csv) has **2,275 latest nonblank country–indicator rows** across **197** of the 199 roster geographies. Twelve annual series were queried over **2000–2026**: GDP, agriculture/industry/services/manufacturing value-added levels and shares, and modelled agriculture/industry/services employment shares. Its `source_last_updated` is **16 December 2026**; each country page shows the *actual latest observation year*, which can be older. Manufacturing is **inside industry**, and the three broad value-added shares can leave a residual against GDP because GDP includes taxes less subsidies on products and because source definitions/revisions can differ. That residual is **not “quaternary” GDP**.

| Data layer | First useful question | Why another layer is needed |
| --- | --- | --- |
| Annual industry value added | How large is agriculture, manufacturing or services in the production account? | Broad totals do not reveal food processing, insurance, software, hospitals or EVs. |
| Detailed structural surveys and employment | How many firms/workers, what output, wages, capital and productivity? | Survey coverage, informal activity and industry classifications vary. |
| Physical and administrative series | Are farms, mines, factories, banks, schools, hospitals and networks expanding? | Tonnes, enrolments and account counts are not value added or revenue. |
| Monthly/quarterly proxies | Is demand or supply turning before annual accounts arrive? | Payment, web, shipping or registration data cover only their channel and can be reclassified. |
| Company layer | Which firms capture the sector's activity and how concentrated is it? | Public-company revenue, domestic sales and a nation's value added use different denominators. |

The first country analysis should be **official value added by activity plus employment**, followed by a sector-specific activity measure and a source-backed list of firms. Where a market total must be estimated, show the inputs, benchmark, range and uncertainty rather than a single unexplained “market size.”

## Six-market orientation from the measured baseline

These are the latest **broad WDI value-added shares of GDP** in the [downloaded extract](evidence/wdi-sector-baseline-latest.csv), rounded to one decimal place. The year is shown per country; manufacturing is **already inside industry**, so do not add that column to the others. Agriculture excludes mining, while industry includes manufacturing, mining, utilities and construction. The columns need not sum to 100% of GDP.

| Country | Year | Agriculture/forestry/fishing | Industry incl. construction | Services | Manufacturing (within industry) |
| --- | ---: | ---: | ---: | ---: | ---: |
| [US](countries/united-states.md) | 2024 | 0.9% | 17.3% | 78.3% | 9.9% |
| [India](countries/india.md) | 2025 | 16.5% | 25.2% | 49.1% | 13.5% |
| [China](countries/china.md) | 2025 | 6.7% | 35.6% | 57.7% | 24.7% |
| [UK](countries/united-kingdom.md) | 2025 | 0.6% | 16.5% | 73.0% | 7.7% |
| [Japan](countries/japan.md) | 2024 | 1.0% | 26.8% | 71.4% | 18.8% |
| [Brazil](countries/brazil.md) | 2025 | 6.1% | 20.1% | 59.7% | 11.8% |

These broad shares cannot answer how large semiconductors, fisheries, software or hospitality are; the [sector guides](sectors/primary.md) and [national routes](source-catalogue.md#the-six-national-anchors) identify the next tables needed.

Folder [01](../01-real-economy-and-demographics/README.md) already samples broad value-added shares; this folder expands into industry detail, specialist sources and the bridge to companies. [Commodity production](../06-commodities/README.md), [energy](../07-energy/README.md), [consumption](../08-consumption-and-patterns/README.md) and [trade](../09-trade-and-external-flows/README.md) supply complementary signals. Collection and scheduling scripts belong in **Investor**; database migrations and infrastructure belong in **bayesforce-data**.
