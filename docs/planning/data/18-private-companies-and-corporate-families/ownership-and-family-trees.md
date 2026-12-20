# Ownership and corporate-family trees

“Who owns this company?” has several answers. Investor should store each relationship with its **type, percentage, time, legal source and uncertainty**, not flatten a group into a single parent field.

## Distinct relationship types

| Relationship | Meaning and possible evidence | Frequent error |
| --- | --- | --- |
| Direct legal shareholding | Entity or person holds shares of a legal company; company register, annual return, cap-table disclosure. | Treating an old filing as current or treating paid-in capital as ownership percentage. |
| Voting/control rights | Control through votes, board appointments, agreements or trust/nominee arrangements; PSC/beneficial-owner filings, transaction documents. | Assuming equity percentage alone determines control. |
| Accounting consolidation | Entity consolidated into another firm's financial statements; [GLEIF Level 2](https://www.gleif.org/en/lei-data/gleif-golden-copy/download-the-golden-copy/) reports direct and ultimate accounting parents where available. | Calling an accounting parent the ultimate human beneficial owner. |
| Beneficial ownership | Natural person who ultimately owns/controls under a local legal threshold and reporting rule. | Assuming every jurisdiction makes this public or that a threshold register captures all control. |
| Operating group/brand | Companies marketed under the same brand or managed together; website, contracts, group disclosures. | Merging legally distinct affiliates solely because they share a logo or address. |
| Subsidiary/JV/affiliate | Parent-child equity/control, joint venture or common parent with specific ownership/time. | Equating a minority investment, franchise or strategic partnership with a subsidiary. |
| Supplier/customer/competitor | Economic, contractual or product-market relation. | Mistaking a relationship for ownership or treating a website mention as a contract. |

GLEIF's [Golden Copy](https://www.gleif.org/en/lei-data/gleif-golden-copy/download-the-golden-copy/) has LEI records, relationship records and **reporting exceptions**; exceptions include no parent, parent lacking an LEI and exceptional nonreporting. Absence of a GLEIF link is **not evidence of independence**. Companies House [PSC data](https://www.gov.uk/guidance/companies-house-data-products) is useful for UK significant control but is subject to statutory thresholds, filings and possible data-quality problems. India's MCA filings, China's GSXT shareholder records and Brazil's CNPJ partner records have different concepts and update schedules. Preserve the original field name and legal basis.

## Building a family graph

1. **Anchor each legal entity.** Use a jurisdiction and official registration number as a primary external identity (CIN/LLPIN, Companies House number, US state ID/CIK when applicable, USCC, Japan corporate number, CNPJ root and branch, LEI). Store names in original script and dated aliases. An LEI supplements a local registry ID; it does not replace it.
2. **Ingest evidenced edges.** Store subject, object, role, direction, direct/indirect, stake or control range, as-of and publication dates, filing ID, source span and confidence. Use null when the percentage is not disclosed. Group brands and companies only through explicit relationships.
3. **Calculate paths without inventing ownership.** A owns 60% of B and B owns 80% of C implies a 48% **economic path stake** under simple assumptions; it is not necessarily a 48% vote or ultimate beneficial interest. Parallel paths, cross-holdings, preferential shares, nominees and trusts require separate handling. Derived stakes must name their assumptions and source dates.
4. **Reconcile conflicts.** A registrar, company annual report, GLEIF, private-data vendor and news story can show different parents because of date, definition or error. Preserve versions, compare effective dates and mark unresolved conflicts. A merger announcement does not update the family tree until closing/control changes.
5. **Expose materiality.** Connect a private subsidiary, JV or supplier to the listed parent through verified edges, then attach geography, sector, technology and revenue share only where evidenced. Do not assign a private startup's estimated valuation as a listed parent's asset value without an actual stake and accounting treatment.

## Changes worth monitoring

New incorporation or dissolution; name and registered-office changes; new directors; new PSC or shareholder; equity allotment; share pledge/charge; parent relationship change; group reorganization; foreign subsidiary; JV; spinout; acquisition close; bankruptcy; and a filing correction. Some are legal events, others are merely registry updates. Keep the **filing/publication date** separate from the **legal effective date** and the date Investor observed it.

## Privacy and permitted use

Owner and officer data can include personal information. Store only the fields needed for entity research, their source and lawful-use scope; maintain removal/correction handling and retention rules by jurisdiction. Do not enrich a person through prohibited scraping or infer sensitive personal attributes. Commercial redistribution of a provider's compiled family graph may require a separate licence even when the underlying registry record is public. [OpenCorporates' terms](https://opencorporates.com/terms-of-use-2/) restrict website scraping and distinguish public-benefit/free API access from commercial keys; [its self-serve terms](https://opencorporates.com/legal-information/self-service-api-terms-of-service/) distinguish internal and external use.
