# Physical geography, usable land and resource locations

Geography constrains travel, settlement and production, but it does not dictate one economic outcome. This guide turns “island, peninsula, mountainous, mineral-rich” into **defined spatial measures**, then keeps observed assets distinct from geological potential.

## Country form and terrain

| Question | Computable measure | Data route | Boundary/interpretation |
| --- | --- | --- | --- |
| Is it landlocked? | Does the country have a coast connected to the **open ocean**? Keep lake/inland-sea coastline separate. | [Natural Earth](https://www.naturalearthdata.com/downloads/) ocean/coastline and versioned national polygon; national geography for exceptions. | Polygon intersections need a tolerance and island checks. Caspian frontage does not give ocean access; political transit rights are another variable. |
| Is it an island, archipelago or peninsula? | Count land components, largest-component area and share, minimum distance to mainland, and optional narrow-isthmus measure. | Natural Earth at 1:10m for overview; [geoBoundaries](https://www.geoboundaries.org/api) or national coastlines for detail. | “Peninsula” has no universal statistical cutoff. Publish a chosen rule; avoid binary labels for states with both mainland and islands. |
| How mountainous? | Distribution of elevation, **slope** and relief; percent of land above chosen slope/altitude thresholds. | [Copernicus DEM GLO-30](https://spacedata.copernicus.eu/collections/copernicus-digital-elevation-model) and national terrain. | Elevation alone is weak: a high plateau may be more accessible than a steep valley. DSM includes buildings/vegetation and slope depends on raster resolution. |
| How much coast/river access? | Usable coastline near ports, navigable-river access and trip time to the nearest operating port. | Coastline, [NGA ports](https://msi.nga.mil/Publications/WPI), [OSM waterways](https://download.geofabrik.de/) and route/port data. | Geometric shoreline length changes with map scale; not all shores support ships or trade. |

## “Habitable area” needs a declared definition

There is no universal official raster called “habitable land.” Create **scenarios** instead of one false number:

1. **Physical land:** country polygon minus permanent water and permanent ice, at a stated boundary/land-cover vintage.
2. **Low-relief candidate land:** physical land with slope below a stated threshold, for example 5° and 15° sensitivity cases; report altitude and flood/water-risk distributions separately.
3. **Observed occupied land:** [GHSL built-up/settlement](https://human-settlement.emergency.copernicus.eu/download.php) or [WorldPop](https://api.worldpop.org/v3/documentation) population grid overlay; this is *settled*, not *theoretical capacity*.
4. **Developable land:** add protected areas, zoning/tenure, water availability, hazard and infrastructure access from **national** sources. Global layers only screen; they cannot certify a parcel as buildable.

Do not silently exclude deserts or highlands—people live and work in both. Do not infer a national carrying capacity by dividing population by a guessed habitable-area fraction. Publish each threshold, reference year, area calculation method and sensitivity interval. [ESA WorldCover](https://esa-worldcover.org/en/data-access), [JRC surface water](https://global-surface-water.appspot.com/download), [WRI Aqueduct](https://www.wri.org/data/aqueduct-global-maps-40-data), [SoilGrids](https://docs.isric.org/globaldata/soilgrids/) and local plans add distinct constraints.

Protected land needs its own legal layer. [Protected Planet](https://www.unep-wcmc.org/en/wdpa-data-license) is a global discovery route, but its public data has use and redistribution conditions; confirm the local protected-area designation and a usable commercial licence before publishing polygons in Investor.

## Resources: a chain from geology to an economic asset

| Stage | What a mapped record means | Sources and next check |
| --- | --- | --- |
| Geological occurrence/prospect | A mineral has been observed or inferred at/near a location; coordinates and dates can be approximate. | [USGS mineral data](https://www.usgs.gov/programs/mineral-resources-program/mineral-resources-data), national geological surveys/cadastres. Preserve location accuracy and deposit type. |
| Classified reserve/resource | Quantity/grade under a specific reporting standard and price/technology assumption. | Regulator filings and operator technical reports. Record standard, effective date, confidence class and ownership. Do not equate a global map dot with proven reserves. |
| Licence/concession | A legal right or application for a mapped area. | National mining/petroleum cadastre, environmental permit and EITI disclosures; rights can expire or overlap. |
| Operating mine, field or well | Current extraction capacity/output at a named asset. | National regulator, [Global Oil and Gas Extraction Tracker](https://globalenergymonitor.org/projects/global-oil-gas-extraction-tracker), [EITI](https://eiti.org/fr/api), company filings. Some trackers place unknown fields at a **country-centre placeholder**: filter by location accuracy before displaying. |
| Economic flow | Tonnes/barrels produced, sold/exported, royalties/tax, jobs and input needs. | National production statistics, [USGS summaries](https://www.usgs.gov/centers/national-minerals-information-center/mineral-commodity-summaries), [JODI](https://www.jodidata.org/), [trade folder](../09-trade-and-external-flows/README.md). Production, reserve and export are different measures. |

For every mine or oil/gas asset, store **point/polygon/region/country-only location precision**, source date, commodity/grade, status, owner, reserve classification, output period, transport links and confidence. The map UI should render uncertain locations as a shaded region or country badge, never as a falsely exact pin.

## Land, forest, water and air

[ESA WorldCover](https://esa-worldcover.org/en/data-access) can separate forest, cropland, built-up and water at 10m for its published 2020/2021 products. [Global Forest Watch](https://data-api.globalforestwatch.org/) can add dated tree-cover loss and alerts, but tree cover, legal forest, protected land and harvestable timber differ. [JRC Global Surface Water](https://global-surface-water.appspot.com/download) tracks surface extent, while [GEMStat](https://gemstat.org/data-gemstat/) contains **observed** water-quality samples from an unequal station network and [Aqueduct](https://www.wri.org/data/aqueduct-global-maps-40-data) is a **modelled water-risk** layer. No one of these answers “is this city's drinking water safe?”

For air, display pollutant, unit, timestamp, averaging period and monitor provenance from [OpenAQ](https://docs.openaq.org/using-the-api/rate-limits) or a national agency. Compute or display **AQI only with the named country's formula**; the same PM2.5 concentration can have a different index value under different systems. A missing monitor means **unknown**, not clean air. Use [WHO annual city summaries](https://www.who.int/data/gho/data/themes/air-pollution/who-air-quality-database) for longer comparisons, with their release year and coverage limits.

## Hazards and historical disruption

Add river basins and networks from [HydroSHEDS](https://www.hydrosheds.org/faq), dated earthquake events from the [USGS catalogue](https://earthquake.usgs.gov/fdsnws/event/1/USGS), tropical-cyclone tracks from [NOAA IBTrACS](https://www.ncei.noaa.gov/products/international-best-track-archive), and fire detections from [NASA FIRMS](https://firms.modaps.eosdis.nasa.gov/content/active_fire/). These can identify **where a hazard occurred or could propagate**, then intersect it with populated areas, roads, ports, industrial assets and crops. An epicentre, storm track or fire pixel is not the full damage footprint. Keep historical events, risk models, warnings and observed economic losses separate; local flood models and national disaster agencies are needed for actionable district exposure.
