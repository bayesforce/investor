# Sector data model for Investor

This is a planning model, not a database migration. The **collection and transformation scripts belong in Investor**; schema/migrations and database infrastructure belong in bayesforce-data. The model supports the path **country → additive industry → thematic market → company** without treating incompatible figures as one series.

| Entity | Required fields | Why it exists |
| --- | --- | --- |
| `geography` | ISO3/other key, name, statistical territory, parent, boundary version | A trade territory or city can differ from a sovereign state. |
| `classification` / `activity_code` | Scheme, version, code, parent code, label, valid dates | Preserve ISIC Rev4/5, NIC, NAICS, GB/T, SIC, JSIC, CNAE, NACE rather than overwriting national meaning. |
| `classification_crosswalk` | From/to scheme and code, relation type, weight/rule, source, valid dates, uncertainty | One-to-many mappings and revisions must be explicit. |
| `source_dataset` | Publisher, URL, dataset/table, licence, access method, geography universe, update cadence, documented limit | Source catalogue and rights are queryable, not prose only. |
| `release` | Dataset, release and retrieval timestamps, reference period, revision status, file checksum/response ID | Reproduce what was known at a given date. |
| `sector_observation` | Geography, activity code, metric, unit/currency, valuation, price/base year, frequency/period, value, adjustment, status, release, source table/row | Store GVA, output, employment, hours, establishments and physical observations as separate measures. |
| `proxy_definition` / `proxy_observation` | Channel, population/coverage, denominator, categories, rank rule, adjustment, source and observation | Monthly UPI MCC, retail index, permits or vessel counts cannot be silently called sector sales. |
| `theme` / `theme_activity_link` | Theme definition/version, component activity/product codes, inclusion rule, overlaps and share estimate | Quaternary, tourism, FMCG, EV and healthcare span official industries. |
| `estimate` / `estimate_input` | Target metric, scope, benchmark, source observations, transformation, low/base/high, uncertainty, validation result, model vintage | Keep inferred market size distinct from reported statistics. |
| `firm` / `firm_activity` | Legal entity, ultimate parent, local identifier, country, listed/private, establishment/segment, activity/product, effective dates, confidence | A conglomerate can occupy several industries and geographies. |
| `firm_metric` | Firm/segment, geography, metric (revenue, output, GMV, deposits, etc.), reporting period, accounting basis, currency, source and audit status | Compare like with like and identify top participants without conflating global revenue and local market size. |

## Reconciliation and validity rules

1. Within a **single** release, country, year, classification and valuation, sum mutually exclusive child GVA and compare with published parent GVA. Record the residual. Do not add manufacturing to industry or a theme to the underlying GVA table.
2. Reconcile aggregate GVA to GDP using product taxes less subsidies and any discrepancy. A residual is not a new sector. Do not sum current-price and chained-volume components.
3. Never treat a missing/withheld cell as zero. Keep flags for observed, provisional, revised, source-estimated, modelled, imputed, suppressed and unknown.
4. Persist **observation period** separately from **publication/retrieval time**. Latest available values across series can refer to different years and must not be summed as one year.
5. Bind every company comparison to the **same market definition**: domestic product sales to domestic spend; domestic factory output to domestic producer market; domestic segment GVA to industry GVA. Record coverage and currency conversion.

## Example: one country and one theme

For India's C21 pharmaceuticals, obtain MoSPI C-level GVA, ASI NIC-2008 pharmaceutical factory output/value added/jobs, product production and trade, and company domestic pharmaceutical segments. Reconcile ASI's **registered-factory population** with national accounts before using it as the denominator. “Biotech” can tag selected C21 firms and M72 R&D activity, but it remains an overlapping theme. India's [UPI MCC table](https://www.npci.org.in/what-we-do/upi/upi-ecosystem-statistics) may indicate some pharmacy payment activity; it has a ranked/partial category universe and cannot replace total pharmaceutical consumption.
