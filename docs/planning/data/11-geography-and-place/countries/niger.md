# Niger — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `NER`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2017 | 1 | Creative Commons Attribution-ShareAlike 2.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/NER/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/NER/ADM0/geoBoundaries-NER-ADM0.geojson) |
| ADM1 (Regions) | 2012 | 6 | Open Data Commons Open Database License 1.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/NER/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/NER/ADM1/geoBoundaries-NER-ADM1.geojson) |
| ADM2 (Department) | 2018 | 67 | Creative Commons Attribution 3.0 License | [metadata](https://www.geoboundaries.org/api/current/gbOpen/NER/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/NER/ADM2/geoBoundaries-NER-ADM2.geojson) |
| ADM3 (Communes) | 2012 | 266 | Creative Commons Attribution 3.0 License | [metadata](https://www.geoboundaries.org/api/current/gbOpen/NER/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/NER/ADM3/geoBoundaries-NER-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **74** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `NE`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Niamey (`2440485`) | 13.51366 | 2.1098 | 1,323,691 |
| Maradi (`2441291`) | 13.5 | 7.10174 | 361,702 |
| Zinder (`2437798`) | 13.80716 | 8.9881 | 318,874 |
| Tahoua (`2439376`) | 14.8888 | 5.2692 | 159,468 |
| Agadez (`2448085`) | 16.97333 | 7.99111 | 149,549 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [Institut National de la Statistique (INS)](https://www.stat-niger.org/) (prior direct request unresolved; verify browser or alternate publication route). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
