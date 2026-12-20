# Gambia — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `GMB`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2020 | 1 | Creative Commons Attribution 4.0 (CC BY 4.0) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/GMB/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/GMB/ADM0/geoBoundaries-GMB-ADM0.geojson) |
| ADM1 (Local Government Areas) | 2020 | 8 | Creative Commons Attribution 4.0 (CC BY 4.0) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/GMB/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/GMB/ADM1/geoBoundaries-GMB-ADM1.geojson) |
| ADM2 (District) | 2020 | 48 | Creative Commons Attribution 4.0 (CC BY 4.0) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/GMB/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/GMB/ADM2/geoBoundaries-GMB-ADM2.geojson) |
| ADM3 (Ward) | 2020 | 120 | Creative Commons Attribution 4.0 (CC BY 4.0) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/GMB/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/GMB/ADM3/geoBoundaries-GMB-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **126** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `GM`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Serekunda (`2411989`) | 13.43833 | -16.67806 | 340,000 |
| Brikama (`2413753`) | 13.27136 | -16.64944 | 97,233 |
| Bununka Kunda (`2413709`) | 13.42722 | -16.68528 | 66,449 |
| Sukuta (`2411880`) | 13.41033 | -16.70815 | 56,472 |
| Talinding (`12640502`) | 13.42558 | -16.67261 | 48,687 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [The Gambia Bureau of Statistics (GBoS)](https://www.gbosdata.org/) (homepage responded in prior source register; dataset payload unverified). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
