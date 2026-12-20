# Private companies and corporate families

**Research snapshot: 19 December 2026.** Investor must understand companies that do not have publicly traded shares: major private incumbents, startups, venture-backed challengers, state-owned enterprises, subsidiaries, joint ventures and operating companies hidden behind listed parents. They can change a listed company's demand, pricing power, technology position, supplier base or future IPO universe. The aim is a sourced map of **legal entities, corporate families, business activity and competitive change**, with explicit unknowns where private information is not disclosed.

## What can actually be known?

At zero subscription cost, many jurisdictions publish a legal company's name, local registration ID, status, address, industry code and some directors or shareholders. Some publish filed accounts, ownership or annual reports. [UK Companies House](https://www.gov.uk/guidance/companies-house-data-products) is unusually useful for free bulk registry, PSC and electronic-accounts data; [GLEIF](https://www.gleif.org/en/lei-data/gleif-golden-copy/download-the-golden-copy/) supplies free global LEI records and reported accounting parents. Neither covers every real owner or business line. [US Form D](https://www.sec.gov/data-research/sec-markets-data/form-d-data-sets) reveals *some* private securities offerings, not all rounds or company revenue. [China's rules](https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/fgs/art/2023/art_78b9a2a2399e4934b288da28e67e66ba.html) let companies choose whether to make specified annual financial figures public. Consequently no vendor can provide verified current revenue, profits, customer lists and cap tables for every private company worldwide.

The design must distinguish **reported facts** (registry or filed statement), **company claims**, **vendor estimates**, and **Investor inferences**. Registered capital, a disclosed funding round and an estimated valuation are not revenue or cash. A legal parent is not necessarily the ultimate beneficial owner; a shared director is not proof of control or competition.

## Read in this order

1. [Official registries and country routes](registries-and-country-routes.md): what the US, India, China, UK, Japan and Brazil expose, and which free routes scale.
2. [Ownership and family trees](ownership-and-family-trees.md): legal, accounting and beneficial ownership; how to resolve branches and cross-border groups.
3. [Private-market and competitive signals](private-market-and-competitive-signals.md): business models, firmographics, products, customers, patents, hiring, procurement, traffic and other evidence.
4. [Funding, exits and IPO watch](funding-exits-and-ipo-watch.md): funding notices, M&A, pre-IPO paths and the distinction between credible filing and market rumor.
5. [Access and price ladder](access-and-price-ladder.md): free bulk/API, document fees, low-cost signals, commercial entity APIs and negotiated intelligence platforms.
6. [Data model and collection plan](data-model-and-collection-plan.md): entity graph, confidence, priority tiers and a realistic first implementation.
7. [Field availability and gaps](field-availability-and-gaps.md): what can be known across legal identity, ownership, financials, products, demand, innovation and exits, and where paid estimates remain uncertain.

## Relationship to existing folders

[Folder 14](../14-entity-and-corporate-finance/README.md) identifies securities and listed issuers, filings and corporate actions. [Folder 15](../15-company-fundamentals-and-business-graph/README.md) models financials and customer/supplier relations. This folder **extends the entity universe** to unlisted firms and designs private-company discovery, corporate-family ownership and competitive monitoring. Shared entities and evidence should use the same IDs and schema; a listed parent's private subsidiary should not appear as an unrelated company.

## Initial recommendation

Use national registries and GLEIF as the **identity spine**, starting with the six initial markets. Build a priority watchlist of private firms that matter to listed sectors, rather than trying to enrich every registered firm immediately. Add official funding, patent, procurement, product and hiring signals; license a private-market vendor only after measuring the missing fields and commercial rights on a fixed sample. The likely paid gap is not basic name discovery. It is reliable cross-border family resolution, historical funding/ownership, normalized private financials where filed, and rights to embed vendor data in Investor.
