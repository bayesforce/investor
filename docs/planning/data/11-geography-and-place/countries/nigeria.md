# Nigeria — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `NGA`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2022 | 1 | Creative Commons Attribution 4.0 International (CC BY 4.0) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/NGA/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/NGA/ADM0/geoBoundaries-NGA-ADM0.geojson) |
| ADM1 (State) | 2022 | 37 | Creative Commons Attribution 4.0 International (CC BY 4.0) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/NGA/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/NGA/ADM1/geoBoundaries-NGA-ADM1.geojson) |
| ADM2 (Local Government Areas) | 2022 | 774 | Creative Commons Attribution 4.0 International (CC BY 4.0) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/NGA/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/NGA/ADM2/geoBoundaries-NGA-ADM2.geojson) |
| ADM3 | — | — | — | No matching gbOpen metadata in this snapshot |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **929** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `NG`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Lagos (`2332459`) | 6.45407 | 3.39467 | 15,388,000 |
| Kano (`2335204`) | 12.00012 | 8.51672 | 4,910,000 |
| Ibadan (`2339354`) | 7.37756 | 3.90591 | 3,649,000 |
| Abuja (`2352778`) | 9.05785 | 7.49508 | 2,690,000 |
| Port Harcourt (`2324774`) | 4.77742 | 7.0134 | 2,120,000 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [National Bureau of Statistics (NBS)](https://www.nigerianstat.gov.ng/) (homepage responded in prior source register; dataset payload unverified). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
