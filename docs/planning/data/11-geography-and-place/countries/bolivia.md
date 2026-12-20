# Bolivia — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `BOL`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2015 | 1 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BOL/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BOL/ADM0/geoBoundaries-BOL-ADM0.geojson) |
| ADM1 (national label unknown) | 2015 | 9 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BOL/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BOL/ADM1/geoBoundaries-BOL-ADM1.geojson) |
| ADM2 (national label unknown) | 2015 | 110 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BOL/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BOL/ADM2/geoBoundaries-BOL-ADM2.geojson) |
| ADM3 (national label unknown) | 2015 | 339 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BOL/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BOL/ADM3/geoBoundaries-BOL-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **149** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `BO`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| La Paz (`3911925`) | -16.5 | -68.15 | 2,004,652 |
| Santa Cruz de la Sierra (`3904906`) | -17.78629 | -63.18117 | 1,831,434 |
| El Alto (`12498284`) | -16.50434 | -68.16096 | 885,035 |
| Cochabamba (`3919968`) | -17.38195 | -66.15995 | 841,276 |
| Sucre (`3903987`) | -19.03332 | -65.26274 | 224,838 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [Instituto Nacional de Estadística (INE)](https://www.ine.gob.bo/) (homepage responded in prior source register; dataset payload unverified). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
