# France — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `FRA`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2016 | 1 | CC0 1.0 Universal (CC0 1.0) Public Domain Dedication | [metadata](https://www.geoboundaries.org/api/current/gbOpen/FRA/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/FRA/ADM0/geoBoundaries-FRA-ADM0.geojson) |
| ADM1 (Region) | 2022 | 13 | Etalab Open License 2.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/FRA/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/FRA/ADM1/geoBoundaries-FRA-ADM1.geojson) |
| ADM2 (Department) | 2022 | 96 | Etalab Open License 2.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/FRA/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/FRA/ADM2/geoBoundaries-FRA-ADM2.geojson) |
| ADM3 (Arrondissement) | 2022 | 320 | Etalab Open License 2.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/FRA/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/FRA/ADM3/geoBoundaries-FRA-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **8,942** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `FR`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Paris (`2988507`) | 48.85341 | 2.3488 | 2,138,551 |
| Marseille (`2995469`) | 43.29695 | 5.38107 | 877,215 |
| Lyon (`2996944`) | 45.74906 | 4.84789 | 520,774 |
| Toulouse (`2972315`) | 43.60426 | 1.44367 | 511,684 |
| Nice (`2990440`) | 43.70313 | 7.26608 | 342,669 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [Institut National de la Statistique et des Études Économiques (INSEE)](http://www.insee.fr) (homepage responded in prior source register; dataset payload unverified). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
