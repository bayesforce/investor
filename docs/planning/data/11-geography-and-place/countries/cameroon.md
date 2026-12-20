# Cameroon — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `CMR`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2016 | 1 | Creative Commons Attribution 3.0 License | [metadata](https://www.geoboundaries.org/api/current/gbOpen/CMR/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/CMR/ADM0/geoBoundaries-CMR-ADM0.geojson) |
| ADM1 (Region) | 2016 | 10 | Creative Commons Attribution 3.0 License | [metadata](https://www.geoboundaries.org/api/current/gbOpen/CMR/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/CMR/ADM1/geoBoundaries-CMR-ADM1.geojson) |
| ADM2 (department) | 2016 | 60 | Creative Commons Attribution 4.0 International (CC BY 4.0) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/CMR/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/CMR/ADM2/geoBoundaries-CMR-ADM2.geojson) |
| ADM3 (national label unknown) | 2017 | 360 | Open Data Commons Open Database License 1.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/CMR/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/CMR/ADM3/geoBoundaries-CMR-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **142** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `CM`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Douala (`2232593`) | 4.04827 | 9.70428 | 1,338,082 |
| Yaoundé (`2220957`) | 3.86667 | 11.51667 | 1,299,369 |
| Bamenda (`2234974`) | 5.9597 | 10.14597 | 420,445 |
| Bafoussam (`2235189`) | 5.47775 | 10.41759 | 373,268 |
| Maroua (`2228373`) | 10.59095 | 14.31593 | 314,122 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [Institut National de la Statistique (National Institute of Statistics)](http://www.statistics-cameroon.org) (prior direct request unresolved; verify browser or alternate publication route). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
