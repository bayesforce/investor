# Geography and place: the spatial context for Investor

Research snapshot: **19 December 2026**. This is folder 11 of the [Investor country-data plan](../README.md). The answer to the central question is **yes: enough open coordinates, boundaries and map data exist to build a useful world-to-district economic map with custom styling and layers**. Coverage becomes uneven below district level and for measured transport speed, commercially viable reserves, water quality, private infrastructure and live disruptions. A map can show those gaps rather than inventing observations.

## Read in this order

1. [Source catalogue](source-catalogue.md) maps each geographic question to actual free datasets, format/resolution, cadence and limits. [Measured coverage](coverage-and-method.md) distinguishes data downloaded for this folder from documented but untested routes.
2. [Physical geography and resources](physical-geography-and-resources.md) covers coastlines, islands, mountains, habitable-area definitions, land cover, water, forests, mineral deposits and oil/gas assets.
3. [Cities, people and culture](cities-people-and-culture.md) covers place names, administrative geography, population distribution, city growth, age, health, language, food and social research.
4. [Transport and exposure](transport-and-exposure.md) covers highways, ports, rail, accessibility, travel time, maritime chokepoints and a Strait of Hormuz example.
5. [Map architecture](map-architecture.md) explains GeoJSON versus vector tiles/PMTiles and rasters, and how to build the UI with Svelte and MapLibre. [Access and price ladder](access-and-price-ladder.md) covers free and paid map/data options.
6. [Six-market national routes](six-market-routes.md) and [199-economy country index](countries/README.md) connect the global backbone to official state, district, municipality and city sources. [Data model and collection plan](data-model-and-collection.md) describes how to keep boundaries, statistics and source rights aligned.

## What was actually checked

The [geoBoundaries Open metadata extract](evidence/geoboundaries-open-metadata.csv) returned **646 available country–level combinations** for the 199-economy roster: ADM0 for **197**, ADM1 for **196**, ADM2 for **177**, and ADM3 for **76**. ADM2 is often analogous to a district or county, but national administrative structures differ. Boundary reference years and licences vary, including ODbL and share-alike entries; the metadata is **not** 646 downloaded/validated geometry files.

The [GeoNames `cities1000` coverage extract](evidence/geonames-cities1000-country-coverage.csv) found place records for **all 199** roster economies in a **18 December 2026** dump; the [top-place sample](evidence/geonames-cities1000-top-places.csv) retains ten point records per economy where available. GeoNames is a gazetteer: its points and population fields are **not an official city census or a city-boundary time series**. The file includes places over 1,000 people **or** seats of administrative divisions, so the count does not mean “all cities over 1,000.”

| Zoom/question | Practical open baseline | What still needs a local source |
| --- | --- | --- |
| World/country | [Natural Earth](https://www.naturalearthdata.com/downloads/) coastlines and countries; [geoBoundaries](https://www.geoboundaries.org/api) ADM0 | Disputed boundaries, island detail and boundary vintage. |
| State/district | geoBoundaries ADM1/2, [UN SALB](https://www.un.org/geospatial/en/salb), national statistical boundaries | Official local codes, district changes and compatible local statistics. |
| City | [GeoNames](https://www.geonames.org/export) points, [GHSL](https://human-settlement.emergency.copernicus.eu/download.php) urban-centre polygons and population grids | Consistent city definition, official population history and economic output. |
| Highways/ports | [OSM country extracts](https://download.geofabrik.de/), [Overture transportation](https://docs.overturemaps.org/getting-data/cloud-sources/), [NGA World Port Index](https://msi.nga.mil/Publications/WPI) | Actual speed, closures, freight performance and private logistics data. |
| Terrain/land/resources | [Copernicus DEM](https://spacedata.copernicus.eu/collections/copernicus-digital-elevation-model), [ESA WorldCover](https://esa-worldcover.org/en/data-access), [USGS mineral data](https://www.usgs.gov/programs/mineral-resources-program/mineral-resources-data) | Mine economics, reserves/ownership, usable land and current land-use permissions. |
| Society/environment | [WorldPop](https://api.worldpop.org/v3/documentation), official censuses, [OpenAQ](https://docs.openaq.org/using-the-api/rate-limits), [WRI Aqueduct](https://www.wri.org/data/aqueduct-global-maps-40-data) | Local representativeness, current measurements and causal interpretation. |

## The key design rule

Use **a versioned place hierarchy** and attach every value to a geometry, time, source, unit and population/coverage definition. A city is not necessarily an administrative unit; a metro can cross districts. A mineral *occurrence* is not an operating mine, and a port's coordinates do not tell us its throughput. Economic indicators from folders [01](../01-real-economy-and-demographics/README.md), [09](../09-trade-and-external-flows/README.md) and [10](../10-sectoral-decomposition/README.md) should join through documented geography crosswalks, never a name-only match.

The first production map can be deliberately selective: country and ADM1/2 boundaries; major cities and population density; trunk roads, ports and chokepoints; terrain, land cover and selected resources; and dated economic indicators. The architecture leaves room for more detail without requiring a street-level map or depending on Folium.
