# Burundi — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `BDI`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2006 | 1 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BDI/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BDI/ADM0/geoBoundaries-BDI-ADM0.geojson) |
| ADM1 (Province) | 2014 | 18 | CC0 1.0 Universal (CC0 1.0) Public Domain Dedication | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BDI/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BDI/ADM1/geoBoundaries-BDI-ADM1.geojson) |
| ADM2 (national label unknown) | 2007 | 119 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BDI/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BDI/ADM2/geoBoundaries-BDI-ADM2.geojson) |
| ADM3 (Collines) | 2015 | 2615 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BDI/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BDI/ADM3/geoBoundaries-BDI-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **32** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `BI`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Bujumbura (`425378`) | -3.38193 | 29.36142 | 769,317 |
| Gitega (`426272`) | -3.42708 | 29.92463 | 64,904 |
| Ngozi (`430569`) | -2.9075 | 29.8306 | 61,716 |
| Mpanda (`428632`) | -3.1703 | 29.4026 | 58,913 |
| Rumonge (`423549`) | -3.9736 | 29.4386 | 55,599 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [Institut de Statistiques et d’Etudes Economiques](https://www.isteebu.bi/) (homepage responded in prior source register; dataset payload unverified). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
