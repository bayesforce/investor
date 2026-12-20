# Germany — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `DEU`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2021 | 1 | Data license Germany - Attribution - Version 2.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/DEU/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/DEU/ADM0/geoBoundaries-DEU-ADM0.geojson) |
| ADM1 (Länder) | 2021 | 16 | Data license Germany - Attribution - Version 2.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/DEU/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/DEU/ADM1/geoBoundaries-DEU-ADM1.geojson) |
| ADM2 (Government District) | 2021 | 38 | Data license Germany - Attribution - Version 2.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/DEU/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/DEU/ADM2/geoBoundaries-DEU-ADM2.geojson) |
| ADM3 (Independent City or District) | 2021 | 428 | Data license Germany - Attribution - Version 2.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/DEU/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/DEU/ADM3/geoBoundaries-DEU-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **7,749** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `DE`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Berlin (`2950159`) | 52.52437 | 13.41053 | 3,426,354 |
| Hamburg (`2911298`) | 53.55073 | 9.99302 | 1,973,896 |
| Munich (`2867714`) | 48.13743 | 11.57549 | 1,505,005 |
| Köln (`2886242`) | 50.93333 | 6.95 | 1,024,621 |
| Frankfurt am Main (`2925533`) | 50.11552 | 8.68417 | 650,000 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [Federal Statistical Office](http://www.destatis.de) (homepage responded in prior source register; dataset payload unverified). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
