# Cities, people, health and culture

The most useful unit is often **a place with multiple definitions**: a city hall's administrative boundary, a contiguous built-up settlement, a commuting metro, and a point on a gazetteer are different geometries. Their population, GDP and growth figures cannot be joined by name alone. For every chart, state *which* geography and year it covers.

## A place hierarchy that survives local differences

| Entity | Source route | Key issue |
| --- | --- | --- |
| Country and ADM1/ADM2/ADM3 | [geoBoundaries](https://www.geoboundaries.org/api), [UN SALB](https://www.un.org/geospatial/en/salb), official national boundary/census codes | ADM2 may be a district, county, prefecture or municipality; levels have different vintages and changing legal borders. |
| Populated-place **point** | [GeoNames daily bulk](https://www.geonames.org/export), [Overture places](https://docs.overturemaps.org/getting-data/cloud-sources/), OSM/Wikidata aliases | A point helps search and labelling; it says nothing about the full city's extent. GeoNames population is not a universal official census series. |
| Built-up city **polygon** | [GHSL GHS-SMOD/UCDB](https://human-settlement.emergency.copernicus.eu/download.php) | Comparable settlement/urban-centre definition; may cross municipal borders and differs from a named city's legal limit. |
| Functional/commuting area | GHSL-OECD functional urban areas, national metro/commuting-region definitions | More economically meaningful for labor/housing, but not globally available at equal quality. |
| Statistical grid | [WorldPop](https://api.worldpop.org/v3/documentation), GHSL population grids | Modelled population per cell, useful for spatial allocation, not a literal count at every pixel. |

## What to measure for a growing city

Start with **official census and intercensal population**, then compare to [UN World Urbanization Prospects](https://population.un.org/wup/) and the built-up/population time series in [GHSL](https://human-settlement.emergency.copernicus.eu/download.php). Separate changes in population from a boundary redraw. Add housing permits, household electrification, schools, hospitals, jobs/firm registrations, property transactions, transport accessibility and service use when nationally available. [NASA Black Marble](https://viirsland.gsfc.nasa.gov/Products/NASA/BlackMarble.html) nighttime lights can flag activity or power change, but radiance is influenced by lighting technology, outages and satellite observation; it is **not a city GDP series**. A single growing proxy should trigger investigation, not a claim that the whole local economy is expanding.

| User question | Best first source | Possible spatial resolution | Missing-link test |
| --- | --- | --- | --- |
| Where do people live? | Census blocks/tracts where public, [WorldPop](https://api.worldpop.org/v3/documentation) or GHSL | Small national statistical area or 100m/1km **modelled grid** | Does the raster sum to the same country/district population estimate and boundary year? |
| Is the city young or old? | Census age/sex, registration statistics; [UN WPP](https://population.un.org/wpp/) for national baseline | Census tract/district in some countries, only national elsewhere | WPP national life expectancy/age cannot be copied to every district. |
| Are health/longevity improving locally? | Civil registration, health ministry, census/survey life tables | Varies; often state/province before city | Death registration completeness, age structure and small-area volatility. |
| Is education/skill supply changing? | Census/education ministry, [UNESCO UIS](https://databrowser.uis.unesco.org/) national comparisons | School and district, sometimes campus point | Enrollment is not educational attainment or labor-market skill. |
| Which districts consume what? | Household surveys, retail/payment data where published, [Investor consumption plan](../08-consumption-and-patterns/README.md) | National or sampled state/city | Survey weights, income, price levels and payment-channel coverage. |
| Which economic sectors concentrate locally? | National business census/establishment registers, payroll, satellite/industrial sites, [sector plan](../10-sectoral-decomposition/README.md) | District/city/industrial zone where released | A registered address is not always the place of production; firm revenues can span regions. |

## Culture as sourced evidence, not a country stereotype

For **language, religion, family form, migration and local identity**, use an official census where those questions are asked and legally published, with date, question wording, response categories and geographic coverage. [Pew's global religious composition dataset](https://www.pewresearch.org/dataset/dataset-of-global-religious-composition-estimates-for-2010-and-2020/) offers cross-country estimates, not neighborhood behavior. [UNESCO World Heritage](https://data.unesco.org/explore/dataset/whc001/?flg=en-us) gives georeferenced heritage places, not the beliefs of residents.

For what people **eat**, distinguish [FAOSTAT food availability](https://faostat.fao.org/) from household purchases and measured dietary intake; [folder 08](../08-consumption-and-patterns/README.md) has the detail. For attitudes and social norms, [World Values Survey](https://www.worldvaluessurvey.org/WVSContents.jsp?CMSID=Documentation) provides cross-national survey waves under registration/conditions, and national/European surveys can provide deeper local cuts. Preserve **sample size, fieldwork year, question text, weights and consent/redistribution terms**. Country averages should never be imputed to an individual or a city. Within-country differences by generation, region, language and income may be larger than differences between country means.

Wikipedia and [Wikidata](https://www.wikidata.org/wiki/Wikidata:Data_access) are valuable for place aliases, historical context and source discovery. Wikidata structured facts are CC0; Wikipedia prose and images have separate licences and should retain attribution. A Wikipedia infobox may be stale or use a different administrative unit. Store its source reference and verify a claim against a census, regulator or original research before showing it as a current quantitative fact. [Wikimedia API access policy](https://www.mediawiki.org/wiki/Wikimedia_APIs/Access_policy) now requires client identification and has rate controls; bulk dumps suit broad indexing better than page scraping.

## Privacy and fairness

Small-area health, income, belief and ethnicity data may be suppressed to protect people. [DHS survey cluster points](https://spatialdata.dhsprogram.com/) are displaced; they must not be treated as exact villages. [IPUMS International](https://international.ipums.org/international-action/faq) is free to registered users under legally binding data-use terms, which do not automatically allow a public product to republish microdata. Display aggregates at the permitted geography and include uncertainty. Do not rank a community's “business friendliness” from an unsupported cultural proxy.
