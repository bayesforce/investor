# Congo (Republic) — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `COG`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2021 | 1 | Open Data Commons Public Domain Dedication and License (PDDL) v1.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/COG/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/COG/ADM0/geoBoundaries-COG-ADM0.geojson) |
| ADM1 (Departments) | 2023 | 12 | Creative Commons Attribution 2.5 Generic | [metadata](https://www.geoboundaries.org/api/current/gbOpen/COG/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/COG/ADM1/geoBoundaries-COG-ADM1.geojson) |
| ADM2 (national label unknown) | 2007 | 46 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/COG/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/COG/ADM2/geoBoundaries-COG-ADM2.geojson) |
| ADM3 | — | — | — | No matching gbOpen metadata in this snapshot |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **59** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `CG`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Brazzaville (`2260535`) | -4.26613 | 15.28318 | 1,982,000 |
| Pointe-Noire (`2255414`) | -4.77609 | 11.86352 | 1,032,000 |
| Dolisie (`2258261`) | -4.19834 | 12.66664 | 121,000 |
| Nkayi (`8521334`) | -4.18396 | 13.2859 | 103,000 |
| Kayes (`2259383`) | -4.20493 | 13.28608 | 58,737 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [Centre National de la Statistique et des Etudes Economiques (CNSEE)](http://www.cnsee.org/) (homepage responded in prior source register; dataset payload unverified). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
