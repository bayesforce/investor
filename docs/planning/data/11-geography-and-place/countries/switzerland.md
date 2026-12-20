# Switzerland — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `CHE`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2022 | 1 | Federal Office of Topography swisstopo License | [metadata](https://www.geoboundaries.org/api/current/gbOpen/CHE/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/CHE/ADM0/geoBoundaries-CHE-ADM0.geojson) |
| ADM1 (Canton) | 2022 | 26 | Federal Office of Topography swisstopo License | [metadata](https://www.geoboundaries.org/api/current/gbOpen/CHE/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/CHE/ADM1/geoBoundaries-CHE-ADM1.geojson) |
| ADM2 (District) | 2022 | 169 | Federal Office of Topography swisstopo License | [metadata](https://www.geoboundaries.org/api/current/gbOpen/CHE/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/CHE/ADM2/geoBoundaries-CHE-ADM2.geojson) |
| ADM3 (Municipality) | 2022 | 2286 | Federal Office of Topography swisstopo License | [metadata](https://www.geoboundaries.org/api/current/gbOpen/CHE/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/CHE/ADM3/geoBoundaries-CHE-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **1,429** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `CH`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Zürich (`2657896`) | 47.36667 | 8.55 | 415,367 |
| Geneva (`2660646`) | 46.20222 | 6.14569 | 201,741 |
| Basel (`2661604`) | 47.55839 | 7.57327 | 177,595 |
| Lausanne (`2659994`) | 46.516 | 6.63282 | 139,111 |
| Bern (`2661552`) | 46.94809 | 7.44744 | 121,631 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [Federal Statistical Office](https://www.bfs.admin.ch/bfs/en/home.html) (homepage responded in prior source register; dataset payload unverified). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
