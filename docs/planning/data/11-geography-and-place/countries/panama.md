# Panama — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `PAN`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2022 | 1 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/PAN/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/PAN/ADM0/geoBoundaries-PAN-ADM0.geojson) |
| ADM1 (national label unknown) | 2017 | 13 | Open Data Commons Open Database License 1.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/PAN/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/PAN/ADM1/geoBoundaries-PAN-ADM1.geojson) |
| ADM2 (national label unknown) | 2012 | 76 | Creative Commons Attribution 4.0 International (CC BY 4.0) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/PAN/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/PAN/ADM2/geoBoundaries-PAN-ADM2.geojson) |
| ADM3 (national label unknown) | 2012 | 633 | Creative Commons Attribution 4.0 International (CC BY 4.0) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/PAN/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/PAN/ADM3/geoBoundaries-PAN-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **643** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `PA`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Panama City (`3703443`) | 8.9936 | -79.51973 | 408,168 |
| San Miguelito (`3701329`) | 9.05032 | -79.47068 | 321,501 |
| Juan Díaz (`3708306`) | 9.04059 | -79.44083 | 100,636 |
| David (`3711668`) | 8.42729 | -82.43085 | 82,907 |
| Colón (`3712076`) | 9.36025 | -79.90019 | 78,000 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [Instituto Nacional de Estadística y Censo](https://www.inec.gob.pa/) (prior direct request unresolved; verify browser or alternate publication route). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
