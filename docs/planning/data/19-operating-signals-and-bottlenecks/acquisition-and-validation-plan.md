# Acquisition and validation plan

The goal is a very large **useful** dataset. It should grow through repeatable source onboarding and clear causal questions, not a crawler that stores every available page. This is a plan for Investor's data collection scripts, which belong in **investor**; the bayesforce-data repository holds database and migration concerns as agreed earlier.

## 1. Create a source registry before collecting

Each source entry needs: publisher and exact endpoint/file; data family; countries and coordinates; product/industry codes; units; actual reference period; stated publication cadence; observed update lag; back-history; revisions; authentication; tested page size, filters and rate headers; license, storage/redistribution rights; owner; and an on/off control. Separate a catalogue resource URL from the real data payload URL. Track the last successful observation and the last metadata update separately.

Create a short **candidate scorecard** for each source: relevance to tracked companies, directness of observation, covered share, refresh speed, historical depth, cost, legal usability, identity-match quality and whether an independent benchmark exists. A complete national monthly series may outrank a noisy daily company proxy. Record why a source was rejected or deferred, so a future collector does not repeat the same investigation.

## 2. Canonical objects and minimum fields

| Object | Minimum fields |
| --- | --- |
| Source and license | Source ID, provider, product, source URL, license version, use rights, quota, credential owner and checked-at date |
| Observation | Source ID, source record ID/hash, variable, value, unit, place/asset/product/industry IDs, reference start/end, publication time, ingestion time, revision/vintage, quality flags |
| Asset | Facility, port, mine, power station, route or store; geometry, type, operating status and owner/operator history with evidence |
| Entity link | Legal entity/security identifier, relationship type, confidence, effective dates and evidence; never use name alone as a permanent key |
| Claim | Author, exact cited source, proposition, measurement basis, dated validity and confidence; e.g. “plant to start commercial production in Q3” |
| Derived signal | Formula/model version, input observation IDs, as-of time, calibration sample, uncertainty, quality state and permitted downstream use |

Keep raw source bytes or immutable checksums where the license permits; otherwise store permitted normalized observations and a retrieval pointer. A time-series observation and a news statement can refer to the same event without becoming the same evidence type. Use geospatial IDs and product-code crosswalks to join with the existing geography, trade, company and sector folders.

## 3. Collection mechanics

1. **Discover:** Start with official APIs and bulk files. Use data.gov.in, Data.gov, data.gov.uk and dados.gov.br as catalogues, then follow publisher links. Traverse regional and sector authorities. Prefer documented APIs and stable downloads; use permitted page extraction only when no machine-readable path exists.
2. **Probe:** Fetch a tiny sample and log schema, filters, maximum page, encoding, pagination, missing codes, headers, modification date, rights and actual latest value. Authentication or endpoint failures are explicit states.
3. **Backfill:** Download history within source terms and quotas. Hash, timestamp and version each release. Preserve both preliminary and final series where revisions matter.
4. **Increment:** Poll according to the **publisher's cadence** with jitter and conditional requests; avoid repeatedly scraping a monthly table every minute. For streaming telemetry use bounded regions/assets and checkpoint offsets.
5. **Normalize:** Convert units and time zones; map HS/NAICS/NIC/ISIC/product versions; resolve ports, facilities, subsidiaries and ownership histories; retain source definitions.
6. **Validate:** Check mass balance, plausible ranges, duplicates, monotonic cumulative values, timestamp order, area geometry and cross-source benchmarks. Quarantine abrupt schema changes or impossible jumps.
7. **Publish:** Materialize a small number of clearly named signals; show input citations, coverage and as-of time in the product. Suppress or downgrade signals when coverage collapses.

## 4. Point-in-time and methodological checks

For backtests, use only what was **available at the evaluation time**. Store event/reference time, source publication time and Investor ingestion time. Corrected official series, renamed tickers, late AIS batches, revised weather models and updated vendor estimates should not silently rewrite a historical decision context. Aggregate data must retain seasonal adjustment status and coverage thresholds. Company mapping must be effective-dated: a port terminal, brand or plant may change owner.

Use a benchmark hierarchy: direct company KPI or facility output when disclosed; official industry/port/grid totals; then independent licensed panel/telemetry; lastly a modelled estimate. For a proposed alert, compare against a simple baseline such as seasonality or the official monthly index. Assess precision/recall of past alerts, false positives, lead time, calibration and additional value after acquisition cost. If a sensor trend does not improve explanation, drop it.

## 5. First implementation sequence

| Phase | Deliverable | Evidence gate |
| --- | --- | --- |
| **A. Public operating spine** | Register and collect IIP, OBICUS, M3/G.17, selected EIA/PPAC/CEA, NPCI, ONS/METI/IBGE/NBS output, JODI and selected port/grid series | Actual requests succeed; source scope and last nonblank period recorded; revisions preserved |
| **B. Asset and company graph** | Connect a limited set of refineries, mines, power plants, ports and manufacturing sites to issuers and segments | Every company link has an authoritative filing, permit or operator record and effective dates |
| **C. Two high-value alert pilots** | Example: refinery demand versus runs/stocks; port delay versus named import-dependent facility | Show whether the signal adds lead time and survives alternative explanations; human review of alerts |
| **D. Targeted alternative feeds** | Add permitted AIS, imagery, jobs or payments only for a sector where A–C reveal a gap | Demonstrate improved coverage/calibration from a trial; accept quoted contract terms before production use |
| **E. Wider sector expansion** | Repeat sector playbooks and standardize source quality dashboards | Country and company coverage reported as measured, not inferred from catalogue size |

The first pilots should be chosen for traceability, not novelty. A direct official count plus one alternative signal is easier to validate than a dense mosaic of weak proxies. God's Eye View can inform a spatial prototype, while Investor's production history and economic inference are built from separately authorized upstream sources.
