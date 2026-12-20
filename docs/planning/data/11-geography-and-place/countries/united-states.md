# United States — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `USA`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2018 | 1 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/USA/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/USA/ADM0/geoBoundaries-USA-ADM0.geojson) |
| ADM1 (States and Territories) | 2018 | 56 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/USA/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/USA/ADM1/geoBoundaries-USA-ADM1.geojson) |
| ADM2 (Counties) | 2018 | 3233 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/USA/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/USA/ADM2/geoBoundaries-USA-ADM2.geojson) |
| ADM3 | — | — | — | No matching gbOpen metadata in this snapshot |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **17,351** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `US`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| New York City (`5128581`) | 40.71427 | -74.00597 | 8,804,190 |
| Los Angeles (`5368361`) | 34.05223 | -118.24368 | 3,820,914 |
| Brooklyn (`5110302`) | 40.6501 | -73.94958 | 2,736,074 |
| Chicago (`4887398`) | 41.85003 | -87.65005 | 2,664,452 |
| Queens (`5133273`) | 40.68149 | -73.83652 | 2,316,841 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

| Need | Route |
| --- | --- |
| Official geometry/roads | [Census TIGER/Line](https://www.census.gov/programs-surveys/geography/guidance/tiger-data-products-guide.html) |
| Small-area people/housing | [ACS five-year API](https://api.census.gov/data/2024/acs/acs5.html) |
| More geography | [Six-market national guide](../six-market-routes.md) |

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
