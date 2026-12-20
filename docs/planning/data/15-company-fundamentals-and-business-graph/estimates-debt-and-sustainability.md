# Expectations, financing risk and sustainability

## Actuals, guidance and analyst consensus are different

| Measure | Source and interpretation | Needed metadata |
| --- | --- | --- |
| Reported actual | Filed/announced income, EPS, production or order figure. | Statement scope, unit, fiscal period, audit/restatement, release timestamp. |
| Issuer guidance | Management's forward-looking claim; may be a range and may be revised. | Issue date, target period, base case/assumptions, speaker, later withdrawal. |
| Analyst estimate/consensus | Third-party expectations built from participating brokers. | Individual forecast vintages, metric convention, contributor count, consensus method and issue time. |
| Price target/rating | Analyst opinion about a security and horizon. | Target date, currency, share class, broker, horizon, rating scale, revisions. |

Public IR material provides company guidance and some analyst opinions, but it does not yield a complete, point-in-time global consensus. [FactSet Estimates](https://www.factset.com/marketplace/catalog/product/factset-estimates-detail-consensus) advertises coverage in 90 countries, detailed estimates, guidance/actuals and historical vintages; [LSEG I/B/E/S](https://www.lseg.com/en/data-catalogue/company-data/ibes-estimates/broker-estimates) is another licensed broker-estimate source. Obtain price, historical coverage, redistribution rights and sample histories by country. Never calculate a historical “earnings surprise” from today's revised consensus. Price targets and ratings are third-party interpretations, not company fundamentals or audited statements.

## Debt and funding risk

Read financial-statement debt notes for principal, currency, floating/fixed rate, maturity ladder, collateral, covenant, lease obligations and refinancing facilities. Link each public bond through a security ID to the [bond-data design](../04-government-bonds/data-model.md) while preserving the distinction that this is **corporate** debt. For yield spread, pair a dated **market yield** with a same-currency, similar-duration sovereign/swap benchmark; state spread convention, embedded options, liquidity and timestamp. A five-year bond and a ten-year government benchmark do not form an automatically comparable spread. Ratings/outlooks and credit-default-swap prices, when used, are dated third-party data with separate licences.

Funding analysis should ask whether cash and available credit cover scheduled debt, interest, capex and working capital under a scenario; whether floating-rate exposure, FX debt and covenants amplify risk; and whether market access changes after a downgrade or share-price decline. A balance-sheet debt amount is not a live credit spread. Keep contingent guarantees, off-balance-sheet commitments and issuer/parent guarantees when disclosed.

## Sustainability, ESG and governance facts

Issuer annual/sustainability reports and official filings are the free starting point for Scope 1/2/3 emissions, energy use, water withdrawal/stress, waste, safety, workforce, board composition and anti-corruption programs. Record organizational boundary, operational-control versus equity-share method, geography, reporting year, unit, assurance level, target baseline and restatements. Scope 3 emissions and supplier impacts are commonly modeled estimates, not direct meter readings.

[IFRS S1/S2](https://www.ifrs.org/sustainability/knowledge-hub/introduction-to-issb-and-ifrs-sustainability-disclosure-standards/) supply a disclosure framework but jurisdictional adoption differs. [EFRAG states](https://www.efrag.org/en/news-and-calendar/news/efrag-releases-draft-esrs-xbrl-taxonomy-for-the-revised-esrs-and-launches-public-consultation) that digital tagging of ESRS disclosures was **not yet mandatory** at this research date; do not promise a complete machine-readable European ESG feed. [CDP data licences](https://www.cdp.net/en/data-licenses) cover proprietary corporate environmental datasets; access, fields and regional restrictions require a quote. The [SBTi dashboard](https://sciencebasedtargets.org/target-dashboard) offers downloadable company/target lists, which indicate commitments/validated targets rather than measured emissions or achieved outcomes.

Governance events (board departures, related-party transactions, auditor opinion, enforcement action) are in [folder 14](../14-entity-and-corporate-finance/README.md). Quantitative governance metrics and sustainability claims live here with period and source. Avoid a single unexplained ESG score: it hides weighting, missingness and contested judgments.

## Purchase order

First secure original filings and issuer guidance for the six initial equity markets. Evaluate a paid consensus feed only after testing historical forecast vintages, delisted coverage and Investor display rights. Evaluate environmental and shipment/relationship licences separately; these answer different questions and cannot substitute for audited company accounts. Each provider trial should include an active and delisted issuer, a restatement, a revised target, a bond with a call feature, and a business relationship later terminated.
