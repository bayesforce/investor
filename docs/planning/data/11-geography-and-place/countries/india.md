# India — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `IND`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2011 | 1 | Creative Commons Attribution 2.5 India (CC BY 2.5 IN) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/IND/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/IND/ADM0/geoBoundaries-IND-ADM0.geojson) |
| ADM1 (States) | 2011 | 36 | Creative Commons Attribution 2.5 India (CC BY 2.5 IN) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/IND/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/IND/ADM1/geoBoundaries-IND-ADM1.geojson) |
| ADM2 (District) | 2021 | 736 | Open Data Commons Open Database License 1.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/IND/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/IND/ADM2/geoBoundaries-IND-ADM2.geojson) |
| ADM3 (Sub-District) | 2018 | 6836 | Open Data Commons Open Database License 1.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/IND/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/IND/ADM3/geoBoundaries-IND-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **7,245** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `IN`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Mumbai (`1275339`) | 19.07283 | 72.88261 | 12,691,836 |
| Delhi (`1273294`) | 28.65195 | 77.23149 | 11,034,555 |
| Bengaluru (`1277333`) | 12.97194 | 77.59369 | 8,495,492 |
| Hyderabad (`1269843`) | 17.38405 | 78.45636 | 6,993,262 |
| Ahmedabad (`1279233`) | 23.02579 | 72.58727 | 6,357,693 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

| Need | Route |
| --- | --- |
| Changing local codes | [India Local Government Directory](https://data.gov.in/catalog/local-government-directory-lgd) |
| 2011 district/town/village population | [Census India Population Finder](https://www.censusindia.gov.in/census.website/data/population-finder) |
| More geography | [Six-market national guide](../six-market-routes.md) |

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
