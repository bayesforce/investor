# China — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `CHN`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2019 | 1 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/CHN/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/CHN/ADM0/geoBoundaries-CHN-ADM0.geojson) |
| ADM1 (People’s Republic of China) | 2019 | 34 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/CHN/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/CHN/ADM1/geoBoundaries-CHN-ADM1.geojson) |
| ADM2 (County Level) | 2017 | 2391 | Open Data Commons Public Domain Dedication and License (PDDL) v1.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/CHN/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/CHN/ADM2/geoBoundaries-CHN-ADM2.geojson) |
| ADM3 (County, City) | 2017 | 2867 | Open Data Commons Open Database License 1.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/CHN/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/CHN/ADM3/geoBoundaries-CHN-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **4,971** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `CN`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Shanghai (`1796236`) | 31.22222 | 121.45806 | 24,874,500 |
| Chongqing (`1814906`) | 29.56026 | 106.55771 | 22,000,000 |
| Chengdu (`1815286`) | 30.66667 | 104.06667 | 20,937,757 |
| Beijing (`1816670`) | 39.9075 | 116.39723 | 18,960,744 |
| Guangzhou (`1809858`) | 23.11667 | 113.25 | 18,676,605 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

| Need | Route |
| --- | --- |
| Province/city statistics | [NBS data portal](https://data.stats.gov.cn/) |
| Local economic yearbooks | [NBS local-source guidance](https://www.stats.gov.cn/hd/cjwtjd/202302/t20230207_1902282.html) |
| More geography | [Six-market national guide](../six-market-routes.md) |

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
