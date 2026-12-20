# Mozambique — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `MOZ`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2017 | 1 | Open Data Commons Open Database License 1.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/MOZ/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/MOZ/ADM0/geoBoundaries-MOZ-ADM0.geojson) |
| ADM1 (national label unknown) | 2017 | 10 | Open Data Commons Open Database License 1.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/MOZ/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/MOZ/ADM1/geoBoundaries-MOZ-ADM1.geojson) |
| ADM2 (districts) | 2019 | 159 | Creative Commons Attribution 3.0 Intergovernmental Organisations (CC BY 3.0 IGO) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/MOZ/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/MOZ/ADM2/geoBoundaries-MOZ-ADM2.geojson) |
| ADM3 (Administrative Postos Administrativos) | 2021 | 411 | Creative Commons Attribution 3.0 Intergovernmental Organisations (CC BY 3.0 IGO) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/MOZ/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/MOZ/ADM3/geoBoundaries-MOZ-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **94** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `MZ`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Maputo (`1040652`) | -25.96553 | 32.58322 | 1,254,837 |
| Matola (`1039854`) | -25.96222 | 32.45889 | 1,198,988 |
| Nampula (`1033356`) | -15.11646 | 39.2666 | 770,379 |
| Beira (`1052373`) | -19.84361 | 34.83889 | 687,764 |
| Chimoio (`1049261`) | -19.11639 | 33.48333 | 422,046 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [Instituto Nacional de Estatistica (INE)](http://www.ine.gov.mz/) (prior direct request unresolved; verify browser or alternate publication route). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
