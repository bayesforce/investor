# 14. Company entities, corporate finance and events

Research snapshot: **19 December 2026**. This folder follows issuers and securities through names, listings, reorganizations, capital actions, ownership, governance and material events. It captures management evidence: filings, presentations, earnings calls, Q&A, guidance and changed assumptions. The question is **who is the company, what happened, when did it become effective, and where was it disclosed?**

The [source catalogue](source-catalogue.md) maps official filing routes across the 27 markets in [equity data](../13-equity-market-data/README.md). The [access ladder](access-and-price-ladder.md) compares free filings and paid feeds. The [action and ownership guide](actions-and-ownership.md) lists events, dates and holder disclosures. The [data model](data-model.md) defines identity, source documents, claims and corrections. Financial statements and operating economics are in [15](../15-company-fundamentals-and-business-graph/README.md).

## Source hierarchy

1. **Exchange and regulator disclosures:** listing notices, annual/interim reports, material-event filings, shareholding disclosures and corporate-action calendars. Filing requirements and machine readability vary by jurisdiction.
2. **Corporate registries and identifiers:** legal name, registration number, status, officers and reported parents. A registry entity is not automatically the listed-security issuer.
3. **Issuer investor-relations materials:** decks, call recordings, transcripts, Q&A and guidance. These are valuable but not all audited or standardized.
4. **Licensed aggregators:** normalize fragmented multilingual filings, actions, transcripts and ownership. Verify original provenance, coverage, revisions and display rights.
5. **Third-party evidence:** court decisions, regulator actions, counterparty disclosures and news can challenge or complete an issuer account. Record author and evidence independently.

## Collection scope

| Area | Records to retain |
| --- | --- |
| Identity | Legal entity/group, name history, domicile, registration number and LEI/CIK/local IDs; securities, ISIN/FIGI, venues and ticker intervals. |
| Listing lifecycle | IPO, admission, transfer, secondary listing, suspension, resumption, delisting, bankruptcy and predecessor/successor link. |
| Capital actions | Dividends, splits, consolidations, bonuses, rights, buybacks, spin-offs/demergers, mergers, conversions and capital reductions. |
| Material events | Contracts, orders, litigation, regulatory action, M&A, financing, auditor opinions/resignations, board/CFO/CEO changes and related parties. |
| Communications | Filings, press releases, decks, call audio/transcripts, Q&A, management forecasts, targets, assumptions and retractions. |
| Ownership | Promoters/founders, beneficial owners, institutions, insiders, pledges, register changes and foreign/domestic aggregate fund flows. |
| Sustainability/governance | Board oversight, commitments, controversies, assurance and target changes; quantitative environmental/workforce facts link to folder 15. |

## Feasibility

| Layer | Free-first potential | Main limit |
| --- | --- | --- |
| Official filings and basic actions | Strong in US SEC, UK FCA/Companies House, Japan TDnet/EDINET, Korea OpenDART, Brazil CVM and many exchange portals. | PDF/language variation, incomplete machine-readable archives and reuse rights. |
| Standardized event timeline | Buildable from disclosures with careful extraction and reconciliation. | Proposed, approved, ex, record, payment and completed dates are different. |
| Full historical ownership | Partial: threshold filings and periodic snapshots. | Below-threshold/nominee holders and real-time registers are rarely public. |
| Earnings calls/Q&A | Some issuers publish recordings, decks and transcripts. | No uniform worldwide archive; third-party transcripts often licensed. |
| Contracts/litigation | Materiality-triggered filings and public court/regulator records. | Confidential terms and nonmaterial contracts may never be disclosed. |

Start with issuer/listing/security crosswalks and the filing index. Then collect action dates and delisting history, event extraction with source spans, ownership snapshots and commentary. Every investor-facing statement should open its source and show publication/effective dates. Collection code belongs in **Investor**; migrations and database infrastructure belong in **bayesforce-data**.

This plan prioritizes **listed issuers**. Private suppliers and customers can still enter the graph through registries, disclosed contracts and shipments, but their accounts, owners and events are often much less observable. The product should show that missingness rather than treating a private company as having no debt, no litigation or no relevant relationships.
