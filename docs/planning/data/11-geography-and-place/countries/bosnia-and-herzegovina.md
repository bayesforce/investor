# Bosnia and Herzegovina — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `BIH`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2013 | 1 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BIH/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BIH/ADM0/geoBoundaries-BIH-ADM0.geojson) |
| ADM1 (gbOpen) | 2013 | 3 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BIH/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BIH/ADM1/geoBoundaries-BIH-ADM1.geojson) |
| ADM2 (gbOpen) | 2013 | 12 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BIH/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BIH/ADM2/geoBoundaries-BIH-ADM2.geojson) |
| ADM3 (gbOpen) | 2013 | 142 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/BIH/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/BIH/ADM3/geoBoundaries-BIH-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **295** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `BA`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Sarajevo (`3191281`) | 43.84864 | 18.35644 | 696,731 |
| Banja Luka (`3204541`) | 44.77879 | 17.20629 | 221,106 |
| Zenica (`3186573`) | 44.20169 | 17.90397 | 164,423 |
| Tuzla (`3188582`) | 44.53842 | 18.66709 | 142,486 |
| Mostar (`3194828`) | 43.34333 | 17.80806 | 104,518 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [Agency for Statistics of Bosnia and Herzegovina](https://bhas.gov.ba/) (homepage responded in prior source register; dataset payload unverified). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
