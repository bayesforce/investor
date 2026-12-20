# Mali — geography and place data route

**Research snapshot: 19 December 2026.** Investor geography key: `MLI`. This card records **availability metadata** for geoBoundaries Open and a sampled GeoNames place index. It does not claim that all geometries, roads, resources or local economic statistics have been ingested. [Method](../coverage-and-method.md).

## Administrative boundaries exposed by geoBoundaries Open

| Level | Represented year | Unit count in source metadata | Source licence | Access |
| --- | ---: | ---: | --- | --- |
| ADM0 (country/economy outline) | 2015 | 1 | Creative Commons Attribution 4.0 International (CC BY 4.0) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/MLI/ADM0/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/MLI/ADM0/geoBoundaries-MLI-ADM0.geojson) |
| ADM1 (Region or Capital District) | 2021 | 9 | Creative Commons Attribution 4.0 International (CC BY 4.0) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/MLI/ADM1/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/MLI/ADM1/geoBoundaries-MLI-ADM1.geojson) |
| ADM2 (Cercle) | 2017 | 50 | Creative Commons Attribution 4.0 International (CC BY 4.0) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/MLI/ADM2/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/MLI/ADM2/geoBoundaries-MLI-ADM2.geojson) |
| ADM3 (Commune) | 2017 | 701 | Creative Commons Attribution 4.0 International (CC BY 4.0) | [metadata](https://www.geoboundaries.org/api/current/gbOpen/MLI/ADM3/) · [GeoJSON](https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/MLI/ADM3/geoBoundaries-MLI-ADM3.geojson) |

[Downloaded metadata row(s)](../evidence/geoboundaries-open-metadata.csv). An ADM2 layer is not necessarily the current official district map. Levels can have **different years, sources and licences**; pin and validate geometries before joining statistics. A missing metadata match is not proof that the country lacks official boundaries.

## Populated-place point index

The downloaded [GeoNames `cities1000` country inventory](../evidence/geonames-cities1000-country-coverage.csv) contains **94** populated-place records under its “over 1,000 people **or** administrative seat” rule (GeoNames ISO2 `ML`). These are points and name/search candidates, not city polygons or an official contemporary city count. The GeoNames population field has heterogeneous dates and should be verified locally.

| Sample place | Latitude | Longitude | GeoNames population field |
| --- | ---: | ---: | ---: |
| Bamako (`2460596`) | 12.60915 | -7.97522 | 4,227,569 |
| Sikasso (`2451185`) | 11.31755 | -5.66654 | 349,324 |
| Koutiala (`2454268`) | 12.38723 | -5.46507 | 218,031 |
| Ségou (`2451478`) | 13.44032 | -6.25947 | 205,787 |
| Kayes (`2455518`) | 14.44776 | -11.44393 | 194,716 |

These five rows are selected by the source population field **only for discovery**. [Ten-place source sample](../evidence/geonames-cities1000-top-places.csv) · [GeoNames file definition](https://download.geonames.org/export/dump/readme.txt).

## Official local follow-up

National statistics-office route: [Institut National de la Statistique (INSTAT)](https://www.instat-mali.org/fr) (homepage responded in prior source register; dataset payload unverified). [Prior national-source register](../../evidence/national-source-register.csv).

## Next spatial questions

1. Match national administrative codes and **boundary years** to census/local economic series; identify splits, mergers and disputed areas.
2. Add [GHSL/WorldPop](../cities-people-and-culture.md) settlement and population layers. A gazetteer point alone does not measure city growth.
3. Add [trunk roads/ports](../transport-and-exposure.md), [terrain/land and resources](../physical-geography-and-resources.md) with source age, precision and rights; estimate accessibility only after speed assumptions are validated.
4. Join compatible country/state/district economic series from [Investor folders 01–10](../../README.md); leave unsupported local metrics blank or explicitly modelled.

[Folder overview](../README.md) · [Source catalogue](../source-catalogue.md) · [Map architecture](../map-architecture.md) · [Country index](README.md).
