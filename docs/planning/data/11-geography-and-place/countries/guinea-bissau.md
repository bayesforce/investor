# Guinea-Bissau — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `GNB`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2017 | 1 | Open Data Commons Open Database License 1.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/GNB/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/GNB/ADM0/geoBoundaries-GNB-ADM0.geojson) |
| ADM1 (Regiões) | 2017 | 9 | Open Data Commons Open Database License 1.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/GNB/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/GNB/ADM1/geoBoundaries-GNB-ADM1.geojson) |
| ADM2 (national label unknown) | 2017 | 39 | Open Data Commons Open Database License 1.0 | [metadata](https://www.geoboundaries.org/api/current/gbOpen/GNB/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/GNB/ADM2/geoBoundaries-GNB-ADM2.geojson) |
| ADM3 | — | — | — | No matching gbOpen metadata in this snapshot |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **50** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `GW`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Bissau (`2374775`) | 11.86357 | -15.59767 | 439,704 |
| Bairro Militar (`13645741`) | 11.8746 | -15.6158 | 65,274 |
| Gabú (`2372532`) | 12.28 | -14.22222 | 49,371 |
| Contumo (`2373235`) | 11.85 | -15.61667 | 45,482 |
| Reino de Bandim (`2370317`) | 11.85 | -15.6 | 44,718 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [Instituto Nacional de Estatística e Censos](http://www.stat-guinebissau.com/) (homepage responded in prior source register; dataset payload unverified). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
