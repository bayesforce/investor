# Fundamentals and business-relationship access ladder

Research snapshot: **19 December 2026**. The tiers below represent **published entry prices** for personal/internal plans and quote-only institutional datasets. Fundamental fields, analyst consensus and supplier relationships are different products. An advertised “global” plan must still be tested by venue, statement field, fiscal period and display rights.

## Zero subscription cost

| Route | Fields | Quota / payload / limitation |
| --- | --- | --- |
| [SEC XBRL APIs and nightly ZIP](https://www.sec.gov/search-filings/edgar-application-programming-interfaces) | US-tagged financial facts, as-filed filings. | [10 requests/sec fair access](https://www.sec.gov/about/developer-resources); bulk archive for backfill. Segment custom tags and narrative need original document processing. |
| [CVM DFP/ITR](https://dados.cvm.gov.br/pages/novidades), [OpenDART](https://opendart.fss.or.kr/intro/main.do), [EDINET](https://disclosure2dl.edinet-fsa.go.jp/guide/static/disclosure/download/ESE140206.pdf), [ESEF index](https://filings.xbrl.org/docs/api), [IDX XBRL](https://www.idx.co.id/en/listed-companies/xbrl) | Statutory reports and structured facts in covered markets. | Filing, API/key, file and taxonomy-specific. ESEF index max 1,000 results/page and does not guarantee all EU filings. |
| Issuer IR/decks/calls | Guidance, segments, operating KPIs, business-model statements and some facility/customer details. | No uniform global machine feed or standard metric definitions. Audit whether reposting/transcribing is permitted. |
| [SBTi target dashboard](https://sciencebasedtargets.org/target-dashboard) | Downloadable company/target records. | Targets/commitments, not measured emissions or achieved outcomes. |

## $29/month: Twelve Data Grow (individual/internal entry)

| Product | Entitlement | Practical limit |
| --- | --- | --- |
| [Twelve Data fundamentals](https://twelvedata.com/pricing) | Plans list fundamentals; Grow entry has 55 API credits/min and no daily paid cap. | Pricing page examples show an income-statement request at **100 credits per symbol**. The 55-credit entry may be insufficient for that endpoint; verify actual account behavior, upgrade or endpoint choice before budgeting. Cross-market and external display rights separate. |

## $59.99/month: EODHD Fundamentals Data Feed (personal)

| Product | Entitlement | Practical limit |
| --- | --- | --- |
| [EODHD fundamentals plan](https://eodhd.com/pricing/) | Advertised worldwide fundamentals at $59.99/month, 100,000 call units/day, 1,000 requests/min; fundamental call charged 10 units. | Verify exact issuer and statement coverage, historical revisions, segment depth, payload and commercial licence. “Worldwide” is a product label, not proof every listed company has all fields. |

## $99/month: Twelve Data Pro (individual/internal entry)

| Product | Entitlement | Practical limit |
| --- | --- | --- |
| [Twelve Data Pro](https://twelvedata.com/pricing) | 610 credits/min and broader venue catalogue; no paid daily cap. | A 100-credit statement endpoint fits the headline per-minute capacity, subject to endpoint/market rights. Personal/internal plan is not customer-facing Investor permission. |

## Contract / quote

| Product | Additional information | Contract question |
| --- | --- | --- |
| [FactSet estimates](https://www.factset.com/marketplace/catalog/product/factset-estimates-detail-consensus), [LSEG I/B/E/S](https://www.lseg.com/en/data-catalogue/company-data/ibes-estimates/broker-estimates) | Historical consensus, analyst vintages, ratings/targets depending on package. | Coverage by country, revision history, derivative-data and display rights. |
| [FactSet Revere](https://www.factset.com/marketplace/catalog/product/factset-revere-supply-chain-relationships) | Disclosed/inferred customer-supplier/partner edges. | Evidence, relationship dating, private-party coverage, derived graph/display rights. |
| [S&P Panjiva](https://www.spglobal.com/market-intelligence/en/solutions/products/panjiva-supply-chain-intelligence) | Shipment-level counterparties, products, ports and routes in covered geographies. | Country/mode gaps, identity resolution, derived edges, export/storage rights. |
| [LSEG company data](https://www.lseg.com/en/data-catalogue/company-data), [CDP environmental data](https://www.cdp.net/en/data-licenses) | Standardized statements/industry KPIs and licensed environmental disclosures respectively. | Separate packages, coverage, point-in-time history and jurisdictional restrictions. |

The incremental purchase decision is whether a plan saves extraction/reconciliation work or delivers otherwise unavailable consensus, counterparty and environmental facts. Keep original filings, as-reported values and licensed normalized data distinguishable in both storage and the UI.
