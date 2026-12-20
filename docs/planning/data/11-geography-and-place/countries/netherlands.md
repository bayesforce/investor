# Netherlands — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `NLD`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2022 | 1 | CC0 1.0 Universal (CC0 1.0) Public Domain Dedication | [metadata](https://www.geoboundaries.org/api/current/gbOpen/NLD/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/NLD/ADM0/geoBoundaries-NLD-ADM0.geojson) |
| ADM1 (Province) | 2022 | 12 | CC0 1.0 Universal (CC0 1.0) Public Domain Dedication | [metadata](https://www.geoboundaries.org/api/current/gbOpen/NLD/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/NLD/ADM1/geoBoundaries-NLD-ADM1.geojson) |
| ADM2 (Municipality) | 2022 | 344 | CC0 1.0 Universal (CC0 1.0) Public Domain Dedication | [metadata](https://www.geoboundaries.org/api/current/gbOpen/NLD/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/NLD/ADM2/geoBoundaries-NLD-ADM2.geojson) |
| ADM3 | — | — | — | No matching gbOpen metadata in this snapshot |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **1,620** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `NL`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Rotterdam (`2747891`) | 51.9225 | 4.47917 | 868,135 |
| Amsterdam (`2759794`) | 52.37403 | 4.88969 | 741,636 |
| The Hague (`2747373`) | 52.07667 | 4.29861 | 474,292 |
| Utrecht (`2745912`) | 52.09083 | 5.12222 | 376,435 |
| Groningen (`2755251`) | 53.21917 | 6.56667 | 244,807 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [Statistics Netherlands](https://www.cbs.nl/en-gb) (homepage responded in prior source register; dataset payload unverified). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
