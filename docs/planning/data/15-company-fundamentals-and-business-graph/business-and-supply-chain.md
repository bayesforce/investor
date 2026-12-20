# Business models, suppliers, customers and impact graph

## What a useful company map contains

For each issuer and material segment, identify **what it sells, to whom, through which channel and contract, what inputs and assets it needs, where those inputs and customers sit, and how it earns a margin**. Represent product/service, plant/mine/store/data center, supplier, customer, logistics route, country, commodity, contract and regulator as distinct nodes. The graph should support questions such as “Which listed firms rely on a disrupted port?” or “Which companies can pass a natural-gas cost increase to customers?”

| Edge | Evidence needed | What can go wrong |
| --- | --- | --- |
| Supplier → company | Named supplier in filing/contract, named customer in supplier filing, verified shipment or licensed relationship with source. | A one-time shipment is not an ongoing strategic dependency. |
| Company → customer | Named buyer, concentration percentage, contract/revenue, disclosed end-market or shipment with dates. | “Serves automakers” is not proof it sells to a specific OEM. |
| Company → product/segment | Filing-defined segment, product, manufacturing or service process. | A vendor industry label can be too broad for input-cost sensitivity. |
| Facility → location/route | Owned/operated asset, capacity, coordinates/region, port/rail/highway and sourcing route. | Headquarters location is not production location; a nearby highway is not a used route. |
| Commodity/energy → product | Disclosed bill of materials, direct purchase, hedge or model assumption. | Commodity price change does not equal margin change if hedged, passed through or inventory-buffered. |
| Parent/subsidiary → entity | Legal ownership/control percent and dates, preferably registry/filing. | Brand, JV and consolidated subsidiary are different relationships. |

## Free-first evidence

1. **Company filings:** business description, segment/geography tables, major customer concentration, related parties, commitments, material contracts, risk factors and facility lists. [SEC EDGAR](https://www.sec.gov/search-filings/edgar-application-programming-interfaces), [OpenDART](https://opendart.fss.or.kr/intro/main.do), [CVM](https://dados.cvm.gov.br/pages/novidades) and other [official routes](../14-entity-and-corporate-finance/source-catalogue.md) anchor evidence. Many issuers report customer concentration anonymously; do not guess the customer.
2. **Counterparty disclosures:** a customer's report may name a key supplier even if the supplier never names the customer. Merge only after identity resolution and date checks. Preserve direction and which party made the claim.
3. **Trade and customs data:** [country/product flows](../09-trade-and-external-flows/README.md) indicate industry exposure, not a named firm-to-firm relationship. Public shipment records exist in selected jurisdictions; many lack full domestic trade, shipment value or beneficial-party identity.
4. **Asset/location sources:** company facility lists, environmental permits, mine/energy registries and [geography layers](../11-geography-and-place/README.md) help locate physical exposure. A reported facility and inferred catchment are different evidence classes.
5. **Calls and presentations:** helpful for pricing power, lead times, backlog conversion, hedging and customers, but management claims should be dated and revisited against results.

## Commercial routes and their limits

| Product | Value | Caveat |
| --- | --- | --- |
| [FactSet Revere Supply Chain Relationships](https://www.factset.com/marketplace/catalog/product/factset-revere-supply-chain-relationships) | Analyst-sourced customer, supplier, partner and competitor edges, including reverse links and revenue-dependency context. | Quote/licensed; graph coverage and relationship dates vary. No provider can guarantee every private counterparty or contract value. |
| [S&P Panjiva](https://www.spglobal.com/market-intelligence/en/solutions/products/panjiva-supply-chain-intelligence) | Shipment-level shipper/consignee, products, ports and trade routes across covered countries. | Quote/licensed; country/mode coverage differs. A shipment observation does not prove full procurement, margin or ownership. |
| LSEG/FactSet company and segment products | Normalized segment and industry KPIs can join the graph. | Standardized categories can lose company-specific definitions; keep original statement. |

For every edge store origin node, destination node, role, product/material, geography, estimated or disclosed quantity/revenue share, valid-from/to, observation date, source URL/document span, extraction method, license and confidence. Rank edges by **directness of evidence**: (1) both sides corroborated, (2) one side explicitly disclosed, (3) shipment/contract observation, (4) vendor inferred, (5) model hypothesis. Do not promote a category-5 edge into a company fact because it appears in many reports.

## Propagating shocks without pretending certainty

An impact estimate should have an exposure path and an arithmetic model. For example: supplier plant closure → affected component → production sites and available inventory → alternative suppliers/lead time → sales at risk → incremental cost or revenue loss → forecast margin range. Store each assumption and evidence grade. Model sign and timing separately: a raw-material price rise hurts a buyer's near-term input cost but can benefit a producer's selling price, and hedges/long-term contracts can delay either. An unobserved supplier link or undisclosed contract term expands the uncertainty interval; it should not be filled with a confident point estimate.

Use a company/segment/facility graph as an **evidence-backed index of relationships**, not as a claim of complete knowledge. The graph becomes more useful as entity resolution, official filings, sector KPIs and geographic locations improve.
