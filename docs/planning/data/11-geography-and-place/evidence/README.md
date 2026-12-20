# Geography evidence files and reproducibility

**Retrieved 19 December 2026.** These are compact inventories for planning. They do not contain a complete map or a verified 199-country city census.

| File | Origin and filter | What the row proves |
| --- | --- | --- |
| [geoBoundaries Open metadata](geoboundaries-open-metadata.csv) | Query `https://www.geoboundaries.org/api/current/gbOpen/ALL/{ADM0,ADM1,ADM2,ADM3}/`; retain records whose `boundaryISO` matches the 199 ISO3 keys in [folder 01's country index](../../01-real-economy-and-demographics/README.md). | A publisher catalogue entry and its source, represented year, licence, unit count and download URLs were returned. It does **not** prove that the linked geometry was downloaded, correct or current. |
| [GeoNames country coverage](geonames-cities1000-country-coverage.csv) | Download `https://download.geonames.org/export/dump/cities1000.zip` and `countryInfo.txt`; map roster ISO3 to GeoNames ISO2; count feature-class `P` rows by country. | The downloaded gazetteer archive included that many point records for the economy. The archive response's `Last-Modified` and SHA-256 are stored in every country row. |
| [GeoNames top-place sample](geonames-cities1000-top-places.csv) | Sort each economy's source rows by the **GeoNames population field**, descending, and retain up to ten. | A sample of source point coordinates and fields for discovery. It does not establish official population rank, reference year or city extent. |

The geoBoundaries `current` endpoint is mutable. A rerun may yield different counts or licences. Production downloads should pin the snapshot URL in each row, hash the geometry and validate topology and national codes. The `cities1000.zip` file is a selection of places with population above 1,000 **or** an administrative seat through PPLA3, as defined in the [GeoNames dump documentation](https://download.geonames.org/export/dump/readme.txt). Its population values have heterogeneous dates. The full downloaded GeoNames archive is not committed here; the SHA-256 allows a later copy to be checked against this snapshot.

For the mapping, the roster uses `XKX→XK`, `VAT→VA` and `TWN→TW` explicitly; other ISO3→ISO2 pairs came from GeoNames `countryInfo.txt`. Source records for territories outside the 199-economy roster were not mapped into these country pages. See [coverage and method](../coverage-and-method.md) for totals and limits.
