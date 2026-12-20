# 15. Company fundamentals and business graph

Research snapshot: **19 December 2026**. This folder describes **how a company makes money, what its reported accounts say, what it produces/sells/buys, who it depends on, and what may change its margins and funding**. It includes financial statements, segments, order books, unit economics and operating KPIs; analyst expectations and credit risk are separately labeled third-party views. [Company identity/actions](../14-entity-and-corporate-finance/README.md) and [equity prices](../13-equity-market-data/README.md) are linked inputs.

Read [financial and operating sources](financial-and-operating-sources.md), the [access ladder](access-and-price-ladder.md), [business and supply-chain graph](business-and-supply-chain.md), [estimates, debt and sustainability](estimates-debt-and-sustainability.md), then the [fact model](data-model.md).

## Five layers of company economics

| Layer | What to capture | Where evidence starts |
| --- | --- | --- |
| Reported financials | Income statement, balance sheet, cash flow, notes, fiscal periods, standalone vs consolidated scope, currencies, units, restatements and audit opinion. | Statutory filings and XBRL; notes/PDF for details outside standardized tags. |
| Operating fundamentals | Segment revenue/profit/assets, geography, backlog/orders, volumes, capacity, utilization, prices/realizations, unit costs, customer concentration and capex. | Annual/interim reports, investor decks, production releases and calls. |
| Business model | Products/services, pricing mechanism, customer segments, channels, sourcing, cost drivers, working capital, regulation and competitive position. | Disclosed segments and contracts, customer/supplier disclosures, IR materials and externally verified evidence. |
| Expectations and financing | Company guidance, analyst EPS/revenue/EBITDA estimates, price targets/ratings, debt maturities, covenants, bond yields/spreads and refinancing exposure. | Guidance filings, paid analyst estimate feeds, debt notes, bond/security data and rating releases. |
| Sustainability and governance metrics | Energy, water, emissions, workforce, safety, resource intensity, targets, assurance and board oversight. | Sustainability/statutory reports; jurisdictional mandates and licensed environmental datasets. |

The first two layers have **substantial free-first coverage** in markets with structured filings, but they are not globally uniform. Order books, unit costs and customer/supplier shares are often sector-specific, partially redacted or absent. A *good business-model answer* therefore combines measurable reported facts with cited qualitative explanations and explicitly unknown links. A complete worldwide supplier graph cannot be inferred from public filings alone.

## Concrete question Investor should eventually answer

For a manufacturer affected by a copper-price shock: which plants/products use copper, what share of COGS is exposed, what portion is hedged or passed through, who supplies it, what customers/contracts can be repriced, and over what period? Link each answer to its disclosure and reporting date. If the company reports only “raw material costs,” label a copper sensitivity as a **scenario estimate**, not a disclosed fact. Combine [metals](../05-metals/README.md), [trade](../09-trade-and-external-flows/README.md), [energy](../07-energy/README.md), [geography](../11-geography-and-place/README.md) and [sector mapping](../10-sectoral-decomposition/README.md) through the company/product/site graph.

## Acquisition order

1. Use the folder 14 entity crosswalk and filing index. Ingest original statement facts and financial notes for the six initial markets first, with amendments and delisted issuers.
2. Extract segment/geographic tables and sector-specific operating metrics, each with scope, unit and page/tag provenance.
3. Build product, facility and disclosed counterparty relationships with evidence grades. Link to commodity, port, geographic and policy exposures.
4. Add licensed consensus and supply-chain datasets only where coverage, history, rights and incremental value justify their cost. Store expectation vintages; never replace historical consensus with the newest consensus.
5. Present sourced facts and scenario estimates separately in the Investor UI. Collection code belongs in **Investor**; schema and migrations in **bayesforce-data**.
