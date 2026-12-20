# Brunei — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `BRN`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2015 | 1 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BRN/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BRN/ADM0/geoBoundaries-BRN-ADM0.geojson) |
| ADM1 (gbOpen) | 2007 | 4 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BRN/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BRN/ADM1/geoBoundaries-BRN-ADM1.geojson) |
| ADM2 (Mukim) | 2006 | 38 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BRN/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BRN/ADM2/geoBoundaries-BRN-ADM2.geojson) |
| ADM3 | — | — | — | No matching gbOpen metadata in this snapshot |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **47** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `BN`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Bandar Seri Begawan (`1820906`) | 4.89035 | 114.94006 | 64,409 |
| Sengkurong (`1820575`) | 4.88333 | 114.83333 | 40,972 |
| Mentiri (`1820635`) | 4.97058 | 115.02078 | 39,324 |
| Kuala Belait (`1820491`) | 4.58361 | 114.2312 | 31,178 |
| Tutong (`1820071`) | 4.80278 | 114.64917 | 19,151 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [Department of Economic Planning and Statistics](https://deps.mofe.gov.bn/Theme/Home.aspx) (prior direct request unresolved; verify browser or alternate publication route). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
