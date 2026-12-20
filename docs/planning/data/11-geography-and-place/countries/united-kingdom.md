# United Kingdom — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `GBR`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2021 | 1 | Creative Commons Attribution 4.0 (CC BY 4.0) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/GBR/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/GBR/ADM0/geoBoundaries-GBR-ADM0.geojson) |
| ADM1 (Country) | 2021 | 4 | Creative Commons Attribution 4.0 International (CC BY 4.0) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/GBR/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/GBR/ADM1/geoBoundaries-GBR-ADM1.geojson) |
| ADM2 (Counties and Unitary Authorities) | 2019 | 216 | Open Government Licence v3.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/GBR/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/GBR/ADM2/geoBoundaries-GBR-ADM2.geojson) |
| ADM3 (Counties and Unitary Authorities) | 2020 | 216 | Open Government Licence v3.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/GBR/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/GBR/ADM3/geoBoundaries-GBR-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **4,656** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `GB`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| London (`2643743`) | 51.50853 | -0.12574 | 8,961,989 |
| Birmingham (`2655603`) | 52.48142 | -1.89983 | 1,157,603 |
| Glasgow (`2648579`) | 55.86515 | -4.25763 | 626,410 |
| Manchester (`2643123`) | 53.48095 | -2.23743 | 568,996 |
| Sheffield (`2638077`) | 53.38297 | -1.4659 | 556,500 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

| Need | Route |
| --- | --- |
| Official local boundaries | [ONS Open Geography Portal](https://geoportal.statistics.gov.uk/) |
| Small statistical areas | [ONS statistical-geography guide](https://www.ons.gov.uk/methodology/geography/ukgeographies/statisticalgeographies) |
| More geography | [Six-market national guide](../six-market-routes.md) |

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
