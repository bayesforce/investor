# Benin — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `BEN`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2012 | 1 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BEN/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BEN/ADM0/geoBoundaries-BEN-ADM0.geojson) |
| ADM1 (Departments) | 2012 | 12 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BEN/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BEN/ADM1/geoBoundaries-BEN-ADM1.geojson) |
| ADM2 (Commune) | 2007 | 77 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BEN/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BEN/ADM2/geoBoundaries-BEN-ADM2.geojson) |
| ADM3 (Arrondissements) | 2021 | 546 | Open Data Commons Open Database License 1.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BEN/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BEN/ADM3/geoBoundaries-BEN-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **87** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `BJ`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Cotonou (`2394819`) | 6.36536 | 2.41833 | 679,012 |
| Abomey-Calavi (`2395914`) | 6.44852 | 2.35566 | 385,755 |
| Porto-Novo (`2392087`) | 6.49646 | 2.60359 | 264,320 |
| Parakou (`2392204`) | 9.33716 | 2.63031 | 255,478 |
| Godomè (`2394092`) | 6.38948 | 2.34581 | 253,262 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [Institut National de la Statistique et de l’Analyse Economique (INSAE)](https://instad.bj/) (prior direct request unresolved; verify browser or alternate publication route). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
