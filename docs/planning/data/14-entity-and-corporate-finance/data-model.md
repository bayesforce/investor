# Identity and event model

## Separate objects that look like a company

A **legal entity** is a registered corporation or other organization; an **issuer** legally issues a security; a **corporate group** is an economic consolidation; a **security** is a specific share class, bond or ADR; a **listing** admits a security on a venue; a **ticker alias** is a dated display symbol. One company can issue several classes, trade the same ISIN on several venues and change ticker. A ticker must never be the permanent primary key.

Use **LEI** where available for legal-entity and reported Level-2 parent links via [GLEIF](https://www.gleif.org/en/lei-data/lei-search/more-about-lei-search). Coverage is incomplete and parent exceptions exist. [OpenFIGI](https://www.openfigi.com/api/documentation) maps securities; its free mapping API states 25 requests/minute and 10 jobs/request without a key, or 250/minute and 100 jobs/request with one. Default listed-equity searches may omit delisted instruments. Preserve CIK, Companies House number, CIN, EDINET code, DART code, CVM code and local IDs as typed aliases with valid dates and sources. Similar names alone are insufficient to merge entities.

| Object | Fields |
| --- | --- |
| Entity/issuer | Stable internal ID, legal and former names with date intervals, jurisdiction, local registration, LEI, status, source. |
| Security/listing | Type/class, ISIN/FIGI, issuer, MIC, ticker interval, currency, first/last trade, status, predecessor/successor. |
| Document | Canonical URL, regulator/exchange ID, issuer, form/category, filing period, language, accepted/published/retrieved times, revision ID, checksum, format and use rights. |
| Event | Type/subtype, affected entity/security, announcement, board/shareholder/regulator approval, ex, record, payment, legal-effective and completion dates as relevant; proposed/confirmed/cancelled/revised state, terms and source span. |
| Claim | Speaker/author, page/audio span, type (fact/forecast/goal/opinion), metric, period, scenario, assumptions, superseding claim and confidence. |
| Relationship | Two entity IDs, directed role, percent/amount if disclosed, effective interval, provenance and confidence. |
| Holder position | Holder, issuer/security, shares, percent, direct/beneficial/nominee basis, as-of and filing dates, threshold regime, source; pledged shares separately. |

Events are **bitemporal**: effective time answers what applied in the market; publication time answers what an investor could have known. A dividend announcement and an ex date next month are not the same date. Corrected filings supersede earlier versions without deleting them. Keep raw document, extracted fact, source span, extraction method and reviewer state.

An action can progress through announcement, board proposal, holder/regulator approval, final terms, ex/record/payment or legal effective date, completion and possible cancellation. M&A can progress from offer to signed agreement, conditions, approval and close. Litigation can progress from allegation to filing, ruling, appeal and settlement. These states should not be collapsed. An auditor opinion on specified statements does not certify every corporate claim.

When multiple sources describe one event, group them under a canonical event but preserve each document and any differing terms. Unsupported AI inferences stay in a hypothesis layer; a material event becomes confirmed only with source evidence and review. Identity merges and splits need an undoable audit trail.
