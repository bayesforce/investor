# Malta — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `MLT`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2010 | 1 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/MLT/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/MLT/ADM0/geoBoundaries-MLT-ADM0.geojson) |
| ADM1 (Local Council) | 2022 | 68 | Public Domain | [metadata](https://www.geoboundaries.org/api/current/gbOpen/MLT/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/MLT/ADM1/geoBoundaries-MLT-ADM1.geojson) |
| ADM2 | — | — | — | No matching gbOpen metadata in this snapshot |
| ADM3 | — | — | — | No matching gbOpen metadata in this snapshot |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **69** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `MT`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| San Pawl il-Baħar (`2562541`) | 35.95064 | 14.41561 | 32,042 |
| Birkirkara (`2563191`) | 35.89706 | 14.46115 | 24,356 |
| Mosta (`2562704`) | 35.90942 | 14.42566 | 23,482 |
| Sliema (`2562501`) | 35.91247 | 14.50175 | 22,591 |
| Qormi (`2562629`) | 35.87601 | 14.472 | 16,801 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [National Statistics Office (NSO)](https://nso.gov.mt/en/Pages/NSO-Home.aspx) (prior direct request unresolved; verify browser or alternate publication route). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
