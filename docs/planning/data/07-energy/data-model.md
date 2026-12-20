# Logical energy data model

This is a collection/normalization plan. Database schemas and migrations belong in **bayesforce-data**; collectors and scheduling belong in **Investor**.

| Entity | Minimum fields | Why |
| --- | --- | --- |
| Source/release | Publisher, dataset/route, source URL, raw-file hash, retrieved time, publisher release time, source version, licence and attribution | Revision audit and legal use. |
| Place | Country/statistical code, region, refinery/facility, grid node/bidding zone, gas hub/storage site, delivery point | National production and a local market price are not the same geography. |
| Energy product | Crude grade, condensate, NGL, gas/LNG, petroleum-product grade, electricity source, source code and taxonomy version | Avoid silently merging fuels and processing stages. |
| Observation | Flow/stock/price/capacity type, value, original unit, reference interval, frequency, provisional/final/forecast status, quality/assessment code | Stocks and flows differ; source reported zero must be preserved separately from missing. |
| Market instrument | Venue, exact futures contract or power market product, expiry or delivery block, settlement type, price currency/unit, volume/OI where available | “Brent price” or “electricity price” alone is ambiguous. |
| Derived series | Input IDs, formula, conversion factor, FX series/date, aggregation/roll method and version | Crack spreads, utilization and monthly averages can be recomputed. |

## Example source keys

- JODI Oil: `country + month + primary/secondary table + product + flow + unit + assessment code`. `TOTCRUDE/REFINOBS` means primary refinery intake; `TOTPRODS/REFGROUT` means refined output. Keep each vintage of the annual CSV.
- JODI Gas: `country + month + NATGAS + flow + unit`; retain `M3` and `TJ` independently, plus LNG `KTONS` if collected. Assessment code 3 is **unassessed**.
- Electricity: `bidding_zone/node or country + market + delivery start/end + timezone + price type + currency/MWh`. A daily or monthly average requires an explicit weighting rule. For generation, include fuel/technology, gross/net basis and plant or utility coverage.
- Refinery: `plant + month/week + feedstock or output product + flow + original unit`, with capacity and operating status on separate effective-dated records. A plant's throughput is not a company’s net sales.

## Quality rules before a chart

1. Preserve the raw source row and exact unit. A missing row is unknown; a source zero is a reported value, which may still be inconsistent.
2. Flag a JODI total of zero if a same-period positive component exists. The downloaded March 2026 India rows trigger this check. Do not automatically replace the total with a sum.
3. Compare country production with national releases only after aligning product scope, unit, month and revision vintage.
4. For gas, do not add LNG and total imports. For oil, do not add refined-product components to `TOTPRODS`. For electricity, distinguish generation, demand, imports and price.
5. Mark stale observations by expected release cadence. A 2026 file with a country’s latest value in March is **not a September reading**.

Store all original timestamps. The [coverage file](coverage-and-method.md) lists what was actually parsed and what still requires API/account tests.
