# Commodity data model for Investor

Keep the original observation and its source metadata intact. A commodity price cannot be keyed by `commodity + date` because several grades, places, instruments and quote types can exist at once.

## Reference entities

| Entity | Fields to retain | Why |
| --- | --- | --- |
| Commodity taxonomy | Canonical family, source product code/name, physical form, grade, origin, processing stage, HS/FAOSTAT crosswalk | “Cotton lint” differs from seed cotton; wheat, rice and soy have source-specific names. |
| Place | Country/statistical area, market/port/warehouse, delivery point, geography version | A mandi, FOB port and futures delivery location are distinct. |
| Source and rights | Publisher, original URL/file, API route, terms version, attribution, store/display/redistribute rights, access tier | A downloadable value may lack commercial reuse permission. |
| Instrument | Venue, code, contract month, last-trade date, delivery/settlement specification, currency, quote unit, tick | Futures history must stay contract-specific. |
| Release | Publication timestamp, reference period, retrieved timestamp, release ID/vintage, revision status | Permits “what was known then?” analysis. |

## Observation families

**Price observation:** `source_series_id`, product/grade, place, price basis (farm gate, wholesale, FOB, delivered, assessment, indicator), quote unit/currency, observation period, published/retrieved times, value, status and source file hash. Physical quote should carry min/max/modal or bid/ask semantics when relevant.

**Futures bar or settlement:** venue, exact contract ID, session date and timezone, open/high/low/close, settlement, volume, open interest, interval, preliminary/final flag and corrections. Keep exchange settlement separate from last trade and derived continuous futures. Preserve missing fields rather than substituting settlement into close.

**Physical quantity:** area, product/stage, element (production, area harvested, yield, stocks, imports, exports), unit, calendar/marketing/crop year, value, FAO/agency flag and methodology. Trade should additionally record reporter, partner, flow, HS version and quantity/value fields. Do not aggregate ginned lint with seed cotton or soybeans with soymeal.

**Forecast or policy event:** issue time, target crop/marketing year, forecasting institution, scenario and vintage; for policy, effective date, jurisdiction, action and original notice. A revised USDA estimate should coexist with the prior release rather than overwrite it.

## Derived layers

Calculate normalized units, FX conversions, inflation-adjusted prices, spreads, continuous futures, stock-to-use ratios and regional rollups in versioned derived tables. Each derived value records input observation IDs, formula, FX series/date, conversion constants and run version. A chart may show “wheat price”, but its subtitle should name the exact benchmark, unit and frequency.

Keep this as a logical model. Production schema and migrations belong in **bayesforce-data**; Investor owns its collectors and transforms. The [free-first plan](free-first-collection-plan.md) orders the initial sources.
