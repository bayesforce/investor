# God's Eye View and physical-world feeds

The project the user described is [Bilawal Sidhu's canonical God's Eye View repository](https://github.com/bilawalsidhu/gods-eye-view) and its [official site](https://godseyeview.ai/). It is an open-source **viewer and feed integration pattern**, not a single downloadable database of all global activity. Its [data-source ledger](https://github.com/bilawalsidhu/gods-eye-view/blob/main/DATA_SOURCES.md) explicitly separates the MIT code from every third-party feed and bundled asset. The app labels simulated road traffic and estimated camera poses; these must not become “observed movement” in Investor. The project itself calls its client exploratory rather than a hardened production service.

## What is useful for Investor

| Feed / upstream in the project | Actual observation | Possible Investor signal | Essential limit and rights question |
| --- | --- | --- | --- |
| **AIS vessel positions** via AISStream in the app | Broadcast vessel identity, time, position, speed, course, declared destination where transmitted | Port arrivals/departures, anchorage dwell, lane disruption, vessel queues | Incomplete offshore and terrestrial coverage; spoofing, silent transponders and stale destinations. AIS is not a manifest, cargo ownership or shipment value. The repo's ledger says AISStream was closed to new keys and scheduled to end 31 Dec 2026; verify before planning a dependency. For commercial scale use licensed satellite AIS or port calls. |
| **ADS-B aircraft** via OpenSky and adsb.lol | Aircraft transmissions and tracks | Airport/airspace disruption, cargo-flight movement, regional activity | OpenSky's standard feed is research/noncommercial by its [terms](https://opensky-network.org/about/faq); obtain commercial rights or another source. Flights do not disclose passengers, load factor or tonnage. Coverage and aircraft-type matching vary. |
| **Weather, fires, quakes** via NOAA/ECMWF, NASA FIRMS, USGS | Forecasts or observed hazard detections at coordinates | Test exposure of a known plant, mine, crop area, port or route | “Near an asset” does not equal shutdown or financial loss. Match footprint, duration, intensity and actual operational confirmation. [FIRMS API](https://firms.modaps.eosdis.nasa.gov/api/map_key/) offers a free key with 5,000 transactions per 10 minutes. |
| **Recent imagery** via Copernicus Sentinel / Element 84 Earth Search and NASA imagery services | Dated scenes, cloud cover and pixels | Construction progress, stockpile change, crop condition, flood extent | Imagery needs classification and site-specific calibration. Cloud, resolution, revisit and processing costs limit freshness. [Copernicus data](https://dataspace.copernicus.eu/) has its own terms. Google Earth Engine's no-cost tiers are for eligible noncommercial use; commercial processing is priced separately. |
| **Traffic** via optional TomTom flow tiles | Road-speed/congestion feed where product covers roads | Corridor delays affecting deliveries or commuting | Without a TomTom key, this layer is a **simulation**, not live traffic. Verify geographic coverage and storage/redistribution terms. [TomTom pricing](https://docs.tomtom.com/pricing/) governs any live feed. |
| **Transit and rail feeds** from local authorities and Digitraffic | Some vehicle GPS, scheduled trip status or last reported station | Local supply disruption, access to a known facility | Coverage is patchwork by operator and city; public passenger rail is not general freight. [Digitraffic](https://www.digitraffic.fi/en/) is a strong country-specific open example. |
| **GDELT-linked events** | Machine-coded reports and article links | Event discovery near facilities/corridors | Media reporting is not direct physical measurement; location extraction and coding can be wrong. Keep publisher/time provenance. |
| **Satellites, cameras, cables, maps** | Orbits, camera feeds, infrastructure inventories | Context for asset location and potential disruption | Satellite **orbits** do not reveal a company's activity. Public cameras are sparse and licenses vary. Bundled TeleGeography submarine-cable data is explicitly noncommercial in the repository's ledger. |

The repository can accelerate **prototyping a spatial analyst view**: show a facility, its upstream/downstream corridor, observed incidents and nearby transport. Investor should acquire each feed from its origin or an authorized vendor, store its own compliant history and measure coverage. The open-source app's ability to render a layer does not convey downstream bulk-storage, commercial or redistribution rights.

## Source routes beyond the repository

| Economic question | Free/public path | Licensed path when precision or scale matters |
| --- | --- | --- |
| Are ships delayed at a port? | Port authority vessel calls and berth statistics, [Fintraffic marine data](https://www.digitraffic.fi/en/marine-traffic/), selected AIS access and UNCTAD context | [Kpler AIS and vessel APIs](https://developers.kpler.com/), Spire Maritime, MarineTraffic; contract for history, satellite coverage and derived-data rights. |
| What cargo moved? | Customs/product tonnage, port commodity statistics, [UN Comtrade](https://comtradeapi.un.org/) | Kpler, Vortexa, project44 or bill-of-lading products, with explicit cargo methodology. Even these are estimates or document-derived at times. |
| Did an airport or airline expand? | Airport operator reports, civil-aviation statistics, schedules and permitted ADS-B research | OAG, Cirium or specialized cargo/booking data with licensed delivery. |
| Is a road or rail corridor blocked? | Transport agency incidents, GTFS/rail feeds, weather, government traffic counters | TomTom, HERE, INRIX, commercial freight telemetry. |
| Is a facility actually producing? | Operator filings, power/permit records, official output, satellite optical imagery | Tasked optical/SAR/thermal imagery, energy/load telemetry by contract; validate inference with reported output. |

## A concrete vessel-to-company workflow

1. Register the port, berth, terminal, refinery or mine as a geographic asset with a verified owner/operator history.
2. Collect authorized AIS observations with receiver type, timestamp and quality; normalize vessel identifiers and deduplicate packets.
3. Infer arrival, berth, departure and dwell using a geofence **plus** temporal rules; retain raw points and uncertainty.
4. Validate aggregate calls with port authority records; add ship class and **only** licensed or official cargo information.
5. Join to the company's facility if the terminal association is documented. Estimate the relevant throughput fraction and compare with disclosed production/import/export data.
6. Alert on a sustained deviation, showing the missing links. Do not label inferred cargo or company revenue as observed.

The same structure applies to air traffic and hazard exposure. For map rendering, the [geography architecture](../11-geography-and-place/map-architecture.md) covers vector features; this layer contributes time-indexed observations. Keep raw telemetry in a spatial/time-series store and publish aggregated derived signals only where source terms allow.
