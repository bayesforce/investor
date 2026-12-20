# Italy — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `ITA`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2023 | 1 | Creative Commons Attribution 3.0 License | [metadata](https://www.geoboundaries.org/api/current/gbOpen/ITA/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/ITA/ADM0/geoBoundaries-ITA-ADM0.geojson) |
| ADM1 (national label unknown) | 2023 | 5 | Creative Commons Attribution 3.0 License | [metadata](https://www.geoboundaries.org/api/current/gbOpen/ITA/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/ITA/ADM1/geoBoundaries-ITA-ADM1.geojson) |
| ADM2 (national label unknown) | 2023 | 20 | Creative Commons Attribution 3.0 License | [metadata](https://www.geoboundaries.org/api/current/gbOpen/ITA/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/ITA/ADM2/geoBoundaries-ITA-ADM2.geojson) |
| ADM3 (national label unknown) | 2023 | 107 | Creative Commons Attribution 3.0 License | [metadata](https://www.geoboundaries.org/api/current/gbOpen/ITA/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/ITA/ADM3/geoBoundaries-ITA-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **10,113** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `IT`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Rome (`3169070`) | 41.89193 | 12.51133 | 2,318,895 |
| Milan (`3173435`) | 45.46427 | 9.18951 | 1,371,498 |
| Naples (`3172394`) | 40.85216 | 14.26811 | 909,048 |
| Turin (`3165524`) | 45.07049 | 7.68682 | 847,287 |
| Palermo (`2523920`) | 38.1166 | 13.3636 | 648,260 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [National Institute of Statistics (ISTAT)](https://www.istat.it/) (homepage responded in prior source register; dataset payload unverified). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
