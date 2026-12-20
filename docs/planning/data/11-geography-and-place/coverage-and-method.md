# Coverage, measurement and evidence status

**Snapshot: 19 December 2026.** This folder makes two direct network-backed coverage checks. Other catalogue rows describe publisher capabilities, not completed ingestion. The 199-economy roster follows [folder 01](../01-real-economy-and-demographics/README.md); it includes Hong Kong SAR, Macao SAR, Kosovo and Taiwan as statistical geographies, which need explicit crosswalks to map-provider country codes.

## Boundary metadata actually requested

Requests to `https://www.geoboundaries.org/api/current/gbOpen/ALL/{ADM0,ADM1,ADM2,ADM3}/` returned publisher lists of **233, 198, 180 and 82** entries respectively. Matching by the roster's ISO3 codes produced the [646-row metadata CSV](evidence/geoboundaries-open-metadata.csv):

| Level | Roster matches / 199 | Meaning |
| --- | ---: | --- |
| ADM0 | 197 | Country/territory outlines; Hong Kong SAR and Macao SAR had no separate ADM0 match in this API snapshot. |
| ADM1 | 196 | First national sublevel, often states/provinces/regions. |
| ADM2 | 177 | Second sublevel, often districts/counties/municipalities. |
| ADM3 | 76 | Third sublevel where provided; far from a universal city layer. |

The CSV records the **represented boundary year**, build/source-update dates, local name, unit count, source, license and exact GeoJSON/simplified GeoJSON download link for every matching row. Its India ADM2 metadata, for example, states **2021, 736 units and ODbL**; India ADM0/1 have a different year and licence. Therefore the levels cannot be presumed to nest perfectly until geometries and government code tables are checked. `current` is a mutable endpoint; pin a release and file checksum for production. The API check confirms metadata availability, **not a successful geometry download or boundary quality assessment**. [geoBoundaries documentation](https://www.geoboundaries.org/api).

## Place points actually requested

The [GeoNames `cities1000.zip`](https://download.geonames.org/export/dump/) file was downloaded on 19 December 2026; the response's last-modified header was **18 December 2026**. It contained **172,438 populated-place records globally** under GeoNames' rule: population over 1,000 **or** an administrative seat down to PPLA3. All 199 roster economies had at least one record after ISO2/ISO3 crosswalking. The [country-count CSV](evidence/geonames-cities1000-country-coverage.csv) stores the original-file SHA-256, last-modified header and place count; the [ten-per-economy point sample](evidence/geonames-cities1000-top-places.csv) stores coordinates and GeoNames' population/rank field for **1,976** sample rows.

GeoNames' population values are heterogeneous and may have different source years. The top-ten sample is a **discovery index**, not a ranking suitable for investment claims. Point presence does not imply a polygon boundary or historical city growth. GeoNames' [file specification](https://download.geonames.org/export/dump/readme.txt) and [license/API limits](https://www.geonames.org/export) should be preserved with any wider import. The raw 11 MB archive was used for the check but is not committed as a full gazetteer here.

## Other depth is still to be measured

- Global road **connectivity/completeness** and actual median trip times were not downloaded or benchmarked; OSM and Overture are documented routes, not traffic observations.
- No global mine, oil field, reserve, forest, DEM, air-monitor, water-monitor or population raster was downloaded in this folder. Their country/district cell coverage and rights remain per-dataset checks.
- No official city/district **GDP, life expectancy, religion or cultural survey** has been joined across all countries. Many datasets are country-only or irregular survey waves.
- Hosted-map prices and API quotas are **dated published terms**; verify again at procurement or deployment. Some open datasets have restricted redistribution, attribution or share-alike conditions.

## Quality gate for every next layer

Log download URL, file checksum, release and reference dates, spatial reference system, geographic extent, resolution, feature count, license, attribution text, geometry validity, missing/duplicate IDs and country-code crosswalk. For statistics, also record measurement unit, denominator, method, survey or model status, boundary vintage and aggregation rule. Spot-check a country's official boundaries and major cities before treating the global mosaic as authoritative. [Data model](data-model-and-collection.md).
