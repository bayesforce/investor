# Bilateral profile: answer format and data model

A pair page should answer **“What changed, why does it matter economically, and which claims are verified?”** A brief historical episode is useful when it explains a present-day treaty, territorial dispute, trade barrier, energy dependency or migration pattern. Keep a dated timeline of those causal episodes; do not substitute a long general history for current evidence.

## User-facing profile sections

| Section | Questions and fields | Main source route |
| --- | --- | --- |
| Snapshot | As-of date; importance to each side; main ties and frictions; latest change; evidence confidence | Derived from the sourced sections below. |
| Geography and access | Border, shared river/sea, distance, maritime routes, transit state, major port/pipeline/rail corridors | [Geography folder](../11-geography-and-place/README.md), CEPII gravity, national transport agencies. |
| Goods and services | Exports A→B and B→A by month/year; top products, value/quantity, share of each side's total; mirror discrepancies; services where available | [IMF IMTS](https://data.imf.org/Datasets/IMTS), [UN Comtrade](https://uncomtrade.org/docs/un-comtrade-api/), national customs. |
| Critical dependencies | Energy, food, strategic minerals, pharmaceuticals, chips, machinery and arms; concentration, alternative sources and replacement time | Product-level trade, [energy](../07-energy/README.md), [metals](../05-metals/README.md), SIPRI, industry sources. |
| Capital, debt and aid | FDI positions and direction; portfolio holdings; banking claims; bilateral sovereign-creditor exposure; development assistance and payment channels | IMF DIP/PIP, BIS, World Bank IDS, OECD CRS, national investment agencies and company filings. A **stock** is not an annual **flow**. |
| People | Migration stock by origin/destination, refugees, tourism, students, remittances | UN DESA, UNHCR, UNESCO UIS and national ministries; privacy and method vary. |
| Rules and institutions | Effective trade/investment agreements, tariffs, export controls, sanctions, visas, border status and formal alliances | WTO, UNCTAD, official treaty/regulator texts, national gazettes. Record issuer, target, legal scope and effective dates. |
| Security and events | Documented conflicts, disputes, arms transfers, high-level agreements, route incidents | UCDP, SIPRI and official statements; GDELT/ACLED for **leads** requiring verification. |
| Transmission to Investor | Affected products, commodities, routes, sectors, companies, securities; scenario assumptions and observed outcomes | Crosswalks to Investor's other data folders and company-level exposure. |

## Storage model

| Entity | Essential fields |
| --- | --- |
| `dyad` | Canonical unordered pair ID; roster/geography-code version; validity. Keep customs territories distinct from sovereign states. |
| `directed_relation_observation` | Reporter/source economy; partner/destination; metric, flow/stock, product, unit/currency, value; period, vintage, release/retrieval times; source URL and rights; missing/estimated flag. |
| `agreement_or_restriction` | Signatories/issuer/target, instrument, covered products/entities/territory, signature/publication/effective/end dates, legal text and status. |
| `event_claim` | Actor(s), target(s), type, place/route, event date and report date, source document, corroboration, supersession/retraction state. Media events are claims until checked. |
| `dependency` | Producer, consumer, product/service, share, alternate suppliers, route, inventories/lead time, method and confidence. Preserve third-country nodes. |
| `pair_assessment` | Bucket, decision rule, evidence window, dimensions checked/missing, reviewer, assessed date, expiry and links to observations. |

The dyad is unordered; **exports, finance, migration, sanctions and military support are directional**. A trade figure needs both reporting and partner customs codes. Transit hubs, offshore financial centres and immediate FDI counterpart economies may obscure final origin/owner. Keep official and mirror observations rather than silently averaging them. UN General Assembly vote similarity is a topic-specific diplomatic signal, **not** a substitute for trade, treaties or an alliance. News sentiment and event counts measure media coverage as well as real events.

## Example of a short causal timeline

For `IND–PAK`, start with a concise description of the border/security context, then date the **specific trade and transit rules** that changed market access. The [sampled India-reported 2024 Comtrade record](evidence/comtrade-preview-examples.csv) has positive goods values; an assertion that the pair “never trades” would be false for that period. A [2025 Indian import/transit prohibition](https://egazette.gov.in/WriteReadData/2025/263414.pdf) and [Pakistan's 2025 trade-suspension notice](https://tipp.gov.pk/site/display/706) are later dated policy events; verify their **current scope/status** against the latest official text before presenting a live rule. The profile should show the chronology, affected products/routes and the difference between recorded trade, legal restrictions and informal or third-country flows.
