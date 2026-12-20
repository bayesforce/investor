# Private-market, firmographic and competitive signals

Investor needs to see whether a private company is becoming a **credible economic threat or partner** to a listed firm. “A new AI startup raised money” is not enough. The useful question is **which customer need, product, capability, price point, geography or distribution channel it changes**, with evidence and an estimate of magnitude.

## Signal hierarchy

| Signal | Free or accessible sources | What it can support | What it cannot establish alone |
| --- | --- | --- | --- |
| Legal existence and structure | National registries, [GLEIF](https://www.gleif.org/en/lei-data/gleif-golden-copy/download-the-golden-copy/), official filings | ID, status, incorporation, listed/private relation, some owners/directors | Active operations, sales or market share. |
| Filed financials | UK Companies House XBRL/filing images; paid-access MCA statements; selectively public Chinese annual metrics; other national filings | Period-specific assets, liabilities, revenue/profit **where actually disclosed** | Current quarter run-rate; complete cross-country comparability. Small/micro UK [P&L may be omitted](https://www.gov.uk/government/publications/filing-your-companies-house-accounts/life-of-a-company-part-1-accounts). |
| Product and price | Company sites, product documentation, release notes, app listings, public price pages, customer case studies | Offer, target buyer, features, markets served and advertised pricing | Realized prices, margins or active users; claims need independent checking. |
| Technology and innovation | [EPO Open Patent Services](https://www.epo.org/en/searching-for-patents/data/web-services/ops), national patent/trademark offices, permitted GitHub public-repo API | Applications, families, assignees, legal status, open-source releases and engineering activity | Commercial success or ownership of every invention. Patent **application** is not a granted or enforceable patent; repository stars are not revenue. |
| Demand and customer traction | Public government contracts, procurement awards, disclosed customer logos/contracts, app-rank/website estimates, product reviews | Specific wins, presence and directional attention | Total sales, retention or customer concentration. Procurement **award** can differ from spend/receipts. |
| Hiring and capacity | Company career pages, public job posts, facility permits, stores/offices, factory approvals, logistics/site observations | Product direction, geography expansion and intended capacity | Actual headcount or utilization; job ads may remain open or be reposted. |
| Capital and finance | SEC Form D, UK allotment/charge filings, MCA forms, funding announcements, venture datasets | Financing or security-interest events with dates | Company valuation, cash balance or all outstanding ownership. Round amounts may be undisclosed or exaggerated. |
| Sector classification | Official SIC/CNAE/NIC/NAICS codes plus product text and analyst review | Comparable broad grouping and candidate competitors | A reliable competitive set by itself; one company can operate in several markets. |

Concrete free API examples: [EPO OPS](https://www.epo.org/en/searching-for-patents/data/web-services/ops) allows up to **4 GB/week** without a subscription and [describes about ten searches/minute/IP as a general tolerance](https://www.epo.org/en/service-support/faq/searching-patents/open-patent-services/general-information/are-there-any). [GitHub REST](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) allows **60 unauthenticated requests/hour** or normally **5,000 authenticated/hour**, with stricter search limits; it measures visible repository activity only. [BuiltWith's free API](https://api.builtwith.com/free-api) exposes **technology category counts** for a domain at **1 request/second**, not the full detailed stack. A paid [BuiltWith API credit](https://builtwith.com/all-products) buys a deeper domain lookup, but domain-to-legal-entity matching remains a separate problem.

## A defensible competitor map

Define a **market** as customer job/use case × product/service × geography × channel × price/quality segment. Create dated company-to-market edges with roles: direct competitor, adjacent entrant, substitute, supplier, platform, distributor or potential acquirer. Two companies in the same SIC code are only candidates. Validate with product pages, customer cases, purchasing/bid categories, management discussion and analyst review.

For each listed company, ask: which private firms sell to the same buyers; which are winning named customers or contracts; which have lower unit cost or new technology; which are expanding capacity/geography; which may become suppliers, partners or acquisition targets; and whether the listed firm owns any stake. Link the inference to revenue segment, geography, margins and customer concentration **only when those exposures are known**. A competitor's faster hiring may be a watch signal, not proof of lost share.

## Estimating private-firm scale

Prefer filed revenue, employee counts and verified contracts when available. Otherwise label every number as **estimated** and show method, input dates, range and comparable firms. Possible triangulation: disclosed order size and duration, store count × estimated sales/store, app installs × conversion/price, workforce × revenue/employee, or supplier shipments × price. These can be very wrong. Never place a vendor's modelled revenue in the same chart as audited public-company revenue without a prominent source and estimate flag. Compare trends and ranges before claiming a market-share transfer.

## Early-stage and private-business blind spots

Sole proprietors, local partnerships, unincorporated businesses, subsidiaries formed in secrecy, government contractors whose awards do not name beneficial owners, and startups with no disclosed round may be hard to discover. News, jobs and web signals disproportionately cover visible or English-language businesses. A “no competitors found” result should display **coverage unknown**, not imply a monopoly.
