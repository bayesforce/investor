# Sierra Leone — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `SLE`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2023 | 1 | Creative Commons Attribution 4.0 (CC BY 4.0) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/SLE/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/SLE/ADM0/geoBoundaries-SLE-ADM0.geojson) |
| ADM1 (Province) | 2014 | 4 | Creative Commons Attribution 3.0 Intergovernmental Organisations (CC BY 3.0 IGO) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/SLE/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/SLE/ADM1/geoBoundaries-SLE-ADM1.geojson) |
| ADM2 (Districts) | 2017 | 14 | Creative Commons Attribution 3.0 Intergovernmental Organisations (CC BY 3.0 IGO) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/SLE/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/SLE/ADM2/geoBoundaries-SLE-ADM2.geojson) |
| ADM3 (Chiefdoms) | 2016 | 165 | Creative Commons Attribution 4.0 (CC BY 4.0) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/SLE/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/SLE/ADM3/geoBoundaries-SLE-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **87** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `SL`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Freetown (`2409306`) | 8.48714 | -13.2356 | 802,639 |
| Kenema (`2407790`) | 7.87687 | -11.19025 | 255,110 |
| Bo (`2410048`) | 7.96472 | -11.73833 | 233,684 |
| Koidu (`2407656`) | 8.64387 | -10.9714 | 128,030 |
| Makeni (`2406407`) | 8.88605 | -12.04417 | 85,116 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [Statistics Sierra Leone](https://www.statistics.sl/) (prior direct request unresolved; verify browser or alternate publication route). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
