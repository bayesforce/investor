# South Korea — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `KOR`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2021 | 1 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/KOR/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/KOR/ADM0/geoBoundaries-KOR-ADM0.geojson) |
| ADM1 (Province) | 2021 | 17 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/KOR/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/KOR/ADM1/geoBoundaries-KOR-ADM1.geojson) |
| ADM2 (Si, Kun (districts and city districts)) | 2020 | 229 | Creative Commons Attribution 3.0 License | [metadata](https://www.geoboundaries.org/api/current/gbOpen/KOR/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/KOR/ADM2/geoBoundaries-KOR-ADM2.geojson) |
| ADM3 (submunicipalities) | 2018 | 3504 | Korea Open Government License Type 1 (Source Indication) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/KOR/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/KOR/ADM3/geoBoundaries-KOR-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **307** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `KR`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Seoul (`1835848`) | 37.566 | 126.9784 | 10,349,312 |
| Busan (`1838524`) | 35.10168 | 129.03004 | 3,285,147 |
| Incheon (`1843564`) | 37.45646 | 126.70515 | 3,015,482 |
| Daegu (`1835329`) | 35.87102 | 128.60121 | 2,365,523 |
| Daejeon (`1835235`) | 36.35022 | 127.3848 | 1,441,203 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [Statistics Korea](http://kostat.go.kr/eng/) (homepage responded in prior source register; dataset payload unverified). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
