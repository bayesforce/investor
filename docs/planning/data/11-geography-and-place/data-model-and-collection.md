# Spatial data model and collection sequence

This is a planning model, not a database migration. Collection, normalization and scheduling code belongs in **Investor**; database migrations/infrastructure belong in **bayesforce-data**. The core rule is that every geography or observation has **an identity, geometry definition, reference date, source and confidence**.

## Core entities

| Entity | Essential fields | Reason |
| --- | --- | --- |
| `place` | Stable Investor ID, type (`country`, `admin`, `settlement`, `metro`, `port`, `mine`, etc.), primary name, aliases/languages, source IDs, lifecycle dates | “Springfield” or a renamed district is not a safe join key. |
| `place_relation` | Parent/child, overlaps, part-of, connected-to; validity dates and source | Cities may cross districts; metro, watershed and economic corridor are not strict administrative children. |
| `geometry_version` | Place/feature ID, polygon/line/point, native CRS, WGS84 derivative, source/licence, represented date, retrieval date, validity, positional precision, checksum | Borders and assets change; country-centre placeholders cannot be treated as precise sites. |
| `feature` / `network_edge` | Resource/road/rail/port/field type, status, capacity/attributes, route nodes, source dates | Economic infrastructure and geological occurrences need their own lifecycle and qualifiers. |
| `statistical_area` | Publisher code, boundary vintage, census/survey wave, aggregation level | Official statistic must be joined to its correct geography, not the newest available polygon automatically. |
| `spatial_observation` | Place/grid/asset, metric, value, unit, reference period, release time, measured/estimated/modelled/projection, sample size/uncertainty, source, licence | Country life expectancy, district population and modelled pixel density have different methods and units. |
| `raster_layer` | Dataset/asset, spatial and temporal resolution, CRS, nodata, resampling policy, release and licence | 10m land cover, 30m water and 100m population cannot be treated as interchangeable pixels. |
| `crosswalk` | From/to source IDs and geometry vintages, relation or area/population overlap weight, uncertainty | Boundary splits/merges and city–district overlaps require explicit, versioned transformation. |
| `event` / `exposure` | Incident geometry, dates, source/evidence grade; affected route/asset/flow; scenario and inputs | An observed closure and a modelled trade loss must be kept separate. |

## Spatial joins and safe aggregation

1. Match country, state and district **source codes** where possible; use name/geometry matching only as a documented fallback. Country identifiers in the current 199-economy roster are a *statistical* key, not a legal statement about borders.
2. For a boundary change, store both geometries and a **year-specific crosswalk**. Population may be redistributed with high-resolution grids and reported as estimated; official published district counts remain tied to their original geometry.
3. For a point asset inside a district, compute containment and store the geometries' versions and positional accuracy. A coarse approximate resource point should be linked to a broader region, not an exact district by false precision.
4. For a grid metric, define area-weighted versus population-weighted aggregation and treatment of nodata, coast cells and overlapping polygons. Sum **population counts**, average **temperatures/concentrations** with a stated weight, and never sum AQI scores.
5. For network routes, use graph edge IDs and direction/mode, not just lines crossing a polygon. Track speed or capacity assumptions separately from road geometry.
6. Keep **observed**, **source-modelled** and **Investor-estimated scenario** status visible in the API and UI. A later release must not overwrite what was known on an earlier date.

## First collection sequence

| Step | Output | Validation gate |
| --- | --- | --- |
| 1. Fixed world backbone | Natural Earth world coast/country tiles; versioned geoBoundaries ADM0–2 metadata and selected geometry | Verify licence **per boundary**, geometry validity, represented years, disputed edges and antimeridian handling. [Measured metadata](evidence/geoboundaries-open-metadata.csv). |
| 2. Place search | GeoNames bulk seeded place table with IDs, names, coordinates and admin links | Preserve CC BY attribution and source date; deduplicate with national official IDs. [Measured count/sample](evidence/geonames-cities1000-country-coverage.csv). |
| 3. Settlement/population | GHSL urban centres and WorldPop/GHSL gridded population, initially six markets | Compare raster sums to published national/district population; report model uncertainty and census base years. |
| 4. Physical layers | DEM slope/relief, land cover, surface water, forest, water risk and air-monitor points | Pixel resolution, classification, nodata, method and reference date in every layer legend. Do not promote a proxy into measured habitability. |
| 5. Intercity network | Major OSM/Overture roads and rail, ports/airports, curated chokepoints | Check connected graph, duplicate edges, route access, tagged `maxspeed` coverage and terrain-based travel-time defaults against samples. |
| 6. Economic/asset join | Mine/field/plant/port assets and folders 01–10 indicators | Validate site precision, operating status, same-year/admin-code join, local output versus country total and redistribution rights. |
| 7. Events and exposure | Dated disruptions plus route/commodity/dependent-region scenarios | Separate reported event, measured deviation and modelled impact; preserve inputs and sensitivity range. |

## Example: a district panel

Open a district with its **official code and 2021 polygon**. Display census population from the **matching census geography**, plus a separately labelled 2025 WorldPop **model**. Show slope and occupied/built-up area from dated rasters, travel time to a major city/port from a documented road-speed model, and observed air readings from the nearest monitors with distance and representativeness. List mines or plants only when the site location is precise enough to place inside the district. Add local sector/consumption figures only when the national statistical office actually publishes them; otherwise show the country/state benchmark and a clearly labelled estimate. Every number opens its source and method.

This design allows an immersive country view without confusing coordinate availability with full economic observability. [Map architecture](map-architecture.md) · [Coverage](coverage-and-method.md).
