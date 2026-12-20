# Data model and collection plan

This is a planning design, not implemented Investor functionality. The source list becomes useful only when every company, relationship and estimate has a stable identity, a source and an as-of date.

## Core objects

| Object | Minimum fields |
| --- | --- |
| Legal entity | Internal ID; country/jurisdiction; local registry ID and validity; original-script legal and former names; legal form; status; incorporation/dissolution dates; registered address; source and update time. |
| Operating business/brand | Brand/product names, websites/domains, apps, target customers, geographic markets, business-model description, source and dates; linked to one or more legal entities with evidence. |
| Corporate group | Group identity and changing consolidation/control boundaries; evidence-backed members, parent and effective intervals. A brand is not automatically the group parent. |
| Person/organization | Officer, investor, founder, beneficial owner or counterparty ID under relevant privacy controls; original name, role and period. |
| Relationship edge | Subject/object, role (legal shareholding, accounting parent, voting control, PSC/UBO, JV, supplier, customer, competitor), direction, stake/range, direct/indirect, as-of/effective/publication dates, source span and confidence. |
| Financial/operating observation | Metric, currency/unit, entity or group scope, fiscal period, publication vintage, audited/filed/company-claimed/vendor-estimated/Investor-estimated flag, method and range. |
| Transaction/event | Funding, allotment, debt, acquisition, IPO filing/listing, charge, patent, contract, new product/site, insolvency; status, participants, amounts, actual vs planned, event/publication/effective dates and evidence. |
| Source entitlement | Publisher/provider, API/file route, request/page/bulk limit, rights for internal storage, customer display, AI processing, retention and attribution. |

The identity graph is **bitemporal**: one clock for when a fact was legally or economically true, another for when it was filed, published and known to Investor. A current registry row should not rewrite the corporate family visible a year ago. Store raw filing/official record ID, checksum and extraction version, with review and correction history. Use [folder 14's shared entity model](../14-entity-and-corporate-finance/data-model.md) for listed issuers and securities, [folder 15](../15-company-fundamentals-and-business-graph/data-model.md) for business/financial relationships, and [folder 17](../17-news-and-geopolitical-events/event-model-and-signal-quality.md) for sourced claims and event updates.

## Priority tiers for collection

1. **Listed-company adjacency:** significant private subsidiaries, JVs, named suppliers/customers, acquisition targets, recent spinouts and private firms with explicit competing products. Highest payoff for public-equity analysis.
2. **Sector challengers:** large private incumbents, venture-backed firms, newly funded rivals, patent-intensive entrants and firms winning strategic contracts in relevant markets. Update more often when exposed listed sectors change.
3. **Prospective investable universe:** credible IPO candidates and firms involved in material listing/merger processes. A candidate score remains a prediction until an official public filing.
4. **Long tail:** national registration universe for entity resolution and discovery. Store free baseline data, enrich only when a risk/market signal raises priority. Millions of entities do not need the same expensive refresh cadence.

## Collection sequence

1. **Bootstrap official IDs.** UK, Japan and Brazil have useful bulk routes; GLEIF has global daily files. Import metadata with source licence and vintage. Use targeted portals/API for India, China and US state registries. Never bypass a portal's authentication, payment or access controls.
2. **Crosswalk names/domains/IDs.** Exact local IDs first, then LEI and official cross-references, then conservative name/address/domain candidates. Require review for ambiguous merges and corporate restructurings. Do not equate one website or group trade name to one registered company by default.
3. **Load family edges.** UK PSC, GLEIF accounting parents, registry shareholders and listed-parent disclosures. Preserve edge definition and dates. Resolve loops and conflicts without deleting contradictory evidence.
4. **Attach business activity.** Official industry code, products, price pages, government contracts, patents, hiring, documented customers and market geography. Extract a candidate competitive set from product overlap and validate representative pairs with an analyst.
5. **Track changes.** Use source deltas, registrar filings, public funding and IPO notices, and the news event stream. Prefer official event date over a vendor's scrape date. Audit false positives and missed high-impact private entrants.
6. **Buy only the measured gap.** Test OpenCorporates or a private-market vendor against official sources and selected missing fields. Require commercial UI rights in writing before embedding vendor data or model output in Investor.

## User journey to design for

From a listed company's page, a user should open **Competition and corporate family** and see verified subsidiaries/JVs, private competitors by product/geography, recent financing/product/patent/contract developments, and the evidence path for “why this matters.” Each company card should identify the legal entity and registry number, its brands, ownership evidence, filing dates, available filed financials, separately labelled estimates and a confidence/coverage indicator. The user should be able to switch between **current view** and **as-known-on-date**. When no public revenue exists, the UI should say so and show the best permitted proxy with a range, rather than invent a single precise value.

## Measurement and acceptance sample

Create a manually reviewed seed set spanning the six initial countries, with public subsidiaries, private independent firms, one renamed group, one multi-owner JV and one dissolved company in each. Evaluate: correct legal ID; correct group parent and relationship type; percent of firms with available filed accounts; false positive competitor edges; lag from filing to ingestion; and source-permitted customer display. Track unknown and unverifiable as separate outcomes. A successful pilot answers a few high-value competitive questions reliably; it does not need to claim a complete global private-company census.

In line with the repository split, collection/normalization/analysis code belongs in **Investor**; schemas and migrations belong in **bayesforce-data**. This folder remains research and implementation planning.
