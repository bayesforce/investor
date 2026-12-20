# Albania — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `ALB`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2003 | 1 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/ALB/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/ALB/ADM0/geoBoundaries-ALB-ADM0.geojson) |
| ADM1 (Qarqet) | 2021 | 12 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/ALB/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/ALB/ADM1/geoBoundaries-ALB-ADM1.geojson) |
| ADM2 (rrethe) | 2021 | 37 | Creative Commons Attribution 2.5 Generic | [metadata](https://www.geoboundaries.org/api/current/gbOpen/ALB/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/ALB/ADM2/geoBoundaries-ALB-ADM2.geojson) |
| ADM3 (national label unknown) | 2013 | 373 | Open Data Commons Open Database License 1.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/ALB/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/ALB/ADM3/geoBoundaries-ALB-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **380** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `AL`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Tirana (`3183875`) | 41.32744 | 19.81866 | 418,495 |
| Durrës (`3185728`) | 41.32355 | 19.45469 | 195,920 |
| Vlorë (`3183719`) | 40.4696 | 19.48379 | 115,261 |
| Elbasan (`783263`) | 41.11138 | 20.08224 | 100,903 |
| Shkodër (`3184081`) | 42.06828 | 19.51258 | 95,553 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [Institute of Statistics (INSTAT)](http://www.instat.gov.al/en/) (homepage responded in prior source register; dataset payload unverified). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
