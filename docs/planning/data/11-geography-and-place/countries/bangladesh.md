# Bangladesh — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `BGD`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2015 | 1 | CC0 1.0 Universal (CC0 1.0) Public Domain Dedication | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BGD/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BGD/ADM0/geoBoundaries-BGD-ADM0.geojson) |
| ADM1 (Division) | 2015 | 8 | CC0 1.0 Universal (CC0 1.0) Public Domain Dedication | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BGD/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BGD/ADM1/geoBoundaries-BGD-ADM1.geojson) |
| ADM2 (district) | 2020 | 64 | Creative Commons Attribution 3.0 Intergovernmental Organisations (CC BY 3.0 IGO) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BGD/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BGD/ADM2/geoBoundaries-BGD-ADM2.geojson) |
| ADM3 (subdistricts) | 2020 | 544 | Creative Commons Attribution 3.0 Intergovernmental Organisations (CC BY 3.0 IGO) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BGD/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BGD/ADM3/geoBoundaries-BGD-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **263** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `BD`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Dhaka (`1185241`) | 23.7104 | 90.40744 | 10,356,500 |
| Chattogram (`1205733`) | 22.3384 | 91.83168 | 3,920,222 |
| Gazipur (`1200109`) | 23.99844 | 90.42234 | 2,674,697 |
| Khulna (`1336135`) | 22.80979 | 89.56439 | 1,500,689 |
| Rangpur (`1185188`) | 25.74664 | 89.25166 | 1,031,388 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [Bangladesh Bureau of Statistics](http://www.bbs.gov.bd/) (prior direct request unresolved; verify browser or alternate publication route). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
