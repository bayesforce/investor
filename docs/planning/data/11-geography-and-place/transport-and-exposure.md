# Transport networks, travel time and geographic exposure

For economic analysis, a road or sea lane matters because it connects **origins, destinations and flows**. A line on a map is only the first layer. The next layers are capacity, travel time, border/port delay, reliability, freight type and the industries that depend on the route.

## Build a multimodal network at the requested scale

| Layer | Open starting point | Useful unit | Missing data to resolve |
| --- | --- | --- | --- |
| Intercity road | [Geofabrik OSM country PBF](https://download.geofabrik.de/) or [Overture transportation](https://docs.overturemaps.org/getting-data/cloud-sources/) | Connected motorway/trunk/primary edges, junctions, bridges and border crossings | Surface, lane count, truck restrictions, live closures, actual travel times and OSM completeness. |
| Rail | OSM/national rail infrastructure owner | Stations, line segments, gauges, electrification and freight corridors | Operational capacity, timetable, loading and cross-border gauge compatibility. |
| Ports and waterways | [NGA World Port Index](https://msi.nga.mil/Publications/WPI), [UNCTAD liner connectivity](https://hbs.unctad.org/maritime-transport-indicators/), OSM | Port terminals, berths and sea-lane connections | Draft, commodity handling, turnaround time, current throughput and ownership. |
| Airports | National civil aviation authorities/airport operators, OSM | Passenger/cargo airports and links to cities | Frequencies, cargo capacity, fare and disruptions; deeper ICAO Data+ is subscription-based. |
| Chokepoints | Curated strait/canal polygons with [IMF PortWatch](https://portwatch.imf.org/) traffic | Passage or route edge, dated daily/weekly observed crossing indicator | Not every vessel reveals cargo/ultimate buyer; AIS-derived counts are not all shipments. |
| International trade | [UN Comtrade](https://comtrade.un.org/en/api-docs), customs and [folder 09](../09-trade-and-external-flows/README.md) | Reporter–partner–product–period value/quantity | A bilateral flow does **not** encode which corridor, port or vessel carried it. |

## Do we know each country's “average speed”?

There is no single meaningful speed. Record at least **mode, origin–destination pair, vehicle/cargo, time of day/season and percentile**. An OSM `maxspeed` tag is a legal/posted speed where tagged, not observed vehicle speed. For a first estimate, construct an intercity graph, assign road-class and terrain-based speeds with documented defaults, add border/port handling time, then calculate **population- or trade-weighted travel times** to markets and ports. Validate against observed sample journeys or nationally published freight/transport statistics. [World Bank LPI 2.0](https://lpi.worldbank.org/en/home) provides public country-level supply-chain speed and reliability diagnostics, not speed for each highway. The older survey-based LPI and newer operational indicators must be labeled separately.

Possible measures:

- Share of population within 60/120 minutes of a major city, operating port, hospital or industrial hub.
- Median/p90 estimated travel time from district centroids **and populated grids** to the nearest major market/port; report how the weights change the result.
- Number of alternative road/rail/port paths and the extra time or cost when one edge closes.
- Freight tonne-km and port dwell time where national agencies publish them.

Historical [global travel-time/friction maps](https://malariaatlas.org/project-resources/accessibility-to-healthcare/) are useful benchmarks but should **not** be displayed as today's live route speed. For precision, use national road/traffic datasets or contracted logistics telemetry. Never infer travel time from straight-line distance alone.

## Strait of Hormuz: a traceable scenario

1. Draw and version a **Hormuz passage polygon/route edge** and the connected Gulf ports. Record its source, not a hand-waved map label.
2. Read dated vessel activity from [IMF PortWatch](https://portwatch.imf.org/) and published port/energy flows. Compare current traffic with a baseline by vessel type and period. A change can reflect a real disruption, seasonality or AIS/model coverage.
3. Link **product and country exposure** from customs/energy balances: crude/LNG exporters, destination importers, processing/refining dependence and reserves. Do **not** assume all exporter–importer trade uses Hormuz solely from the bilateral pair.
4. Add possible alternatives: pipelines, storage, different ports and routes, with **capacity and feasibility**, not only geometric existence.
5. Publish a **scenario** for delayed volume, extra days/cost and industries affected, with a range and assumptions. It is not a verified realized loss or automatic forecast of prices.

An event layer should include incident type, geometry, start/end, source, evidence quality, affected modes and links to dependent assets/flows. Keep **reported event**, **observed traffic deviation** and **modelled economic impact** as three separate records. The same method applies to Suez/Panama canals, mountain passes, flood-hit highways and damaged ports.
