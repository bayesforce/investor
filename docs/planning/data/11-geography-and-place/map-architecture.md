# Building an independent world-to-district map

**Recommended path:** Svelte/TypeScript front end with [MapLibre GL JS](https://maplibre.org/) rendering an Investor-defined style, a self-hosted or contracted vector basemap, separate thematic sources, and a small feature/indicator API. MapLibre is a rendering library; it does **not** force OpenStreetMap, Google Maps, Folium or any one tile vendor. An “overlay” is simply a styled data layer in the same interactive scene; it does not remove control over the basemap.

## Pick the format by the job

| Format | Use in Investor | Strength | Boundary |
| --- | --- | --- | --- |
| **GeoJSON / TopoJSON** | A selected country/district boundary, a handful of assets/events, drawing/editing or query result | Easy to inspect and join to IDs; MapLibre supports GeoJSON directly | Shipping an entire planet of detailed roads or ADM2 polygons as one browser JSON is wasteful. Simplify and page by viewport. |
| **Vector tiles (MVT)** | World basemap, major cities, roads, rail and admin polygons across many zooms | Progressive detail, GPU styling, click/hover, small viewport payload | Tiles are a view format; keep canonical source geometries/IDs elsewhere. Labels and visibility require a style. |
| **PMTiles** | Static/versioned basemap or thematic vector tile archive served from object storage/CDN | One file, HTTP Range requests, easy self-hosting; [Protomaps docs](https://docs.protomaps.com/pmtiles/) | Read-only archive; re-publish for updates. Real-time events should use an API/PostGIS or small GeoJSON. |
| **Cloud Optimized GeoTIFF (COG)** | Elevation, population density, land cover, water stress, nighttime lights | Raster windows read by region; preserves numeric cells and metadata | Browser usually needs a raster tile service/client and a legend. Raster classes and counts need careful resampling. |
| **PostGIS** | Versioned canonical geometry, joins, spatial indexes and live queries | Intersections, nearest assets, region aggregates, routing preparation | It is a database, not the main browser delivery format for millions of objects. |

[MapLibre's source spec](https://maplibre.org/maplibre-style-spec/sources/) accepts both GeoJSON and vector tiles; [PMTiles](https://docs.protomaps.com/pmtiles/) works with MapLibre via its protocol adapter. [Protomaps basemap archives](https://docs.protomaps.com/basemaps/downloads) provide an optional OSM-derived starting basemap. [Natural Earth](https://www.naturalearthdata.com/downloads/) can supply a lightweight world overview. [Overture](https://docs.overturemaps.org/getting-data/cloud-sources/) can supply vector source features, subject to record-level rights. **Store source provenance even after converting to tiles.**

## Rendering and data flow

```mermaid
flowchart LR
  A[Source downloads: boundaries, places, roads, rasters] --> B[Versioned object storage and checksums]
  B --> C[Normalization: CRS, IDs, licences, topology]
  C --> D[Canonical spatial store / PostGIS]
  D --> E[PMTiles / vector-tile builds]
  D --> F[Place, event and indicator API]
  B --> G[COG raster layers / tile service]
  E --> H[Svelte + MapLibre]
  F --> H
  G --> H
```

At zoom 0–3, show country outlines, largest cities, chokepoints and country indicators. At zoom 4–7, show ADM1/2, major roads/rail, ports, population/land cover and resource areas. At zoom 8–11, reveal selected local assets and district indicators; detailed streets are outside the first scope. Use simplification and zoom-dependent labels to prevent clutter, not a global browser download. A selected place opens a panel with its **definition, last observation year, source, licence, uncertainty and links to the related Investor economic series**.

## Coordinate and identity rules

Keep source geometries in their native CRS with metadata, normalize derived web features to **WGS84/EPSG:4326**, and use **Web Mercator/EPSG:3857** only for appropriate display tiles; calculate area/distance geodesically or in a suitable equal-area/local projection, never directly from Web Mercator square units. Longitudes cross the antimeridian and polar areas distort in Web Mercator. A city needs stable source IDs and a versioned name/alias table, since names repeat. Country/ADM polygons must have represented year and disputed-boundary policy. Parent–child relationships should be tested geometrically and against official administrative codes.

## A feasible first UI journey

Open a country → view terrain, settlement/population and the main road/port spine → select a state/district or urban centre → compare population, access and sector indicators over time → toggle a resource/air/water layer → open a source-backed asset or disruption → inspect affected routes and economic links. Offer layer-specific legends, dates and “coverage unknown” states. A slider for time only appears where comparable historic releases exist. Mark proxies and modelled scenarios visibly.

## Operating the map

Do not bulk-fetch tiles from `tile.openstreetmap.org`: [OSMF's tile policy](https://operations.osmfoundation.org/policies/tiles/) forbids bulk downloading and offers no SLA. The public [Nominatim policy](https://operations.osmfoundation.org/policies/nominatim/) caps ordinary use at **1 request/second**, restricts scheduled bulk queries to **4/minute**, and forbids systematic place harvesting and autocomplete. Use the GeoNames bulk dump, OSM extracts, your own geocoder/index or a contract for world-scale search. Show attribution from each active layer; OSM, geoBoundaries, WorldPop and other sources do not all have one licence.

Collection/normalisation code and the frontend belong in **Investor**. Database schema and migrations belong in **bayesforce-data** per the existing workspace division. [Data model](data-model-and-collection.md) · [Price ladder](access-and-price-ladder.md).
