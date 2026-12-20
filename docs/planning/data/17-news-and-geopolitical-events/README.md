# News and geopolitical events

**Research snapshot: 19 December 2026.** This folder plans Investor's event intelligence layer: business and company news; policy announcements and effective rules; elections; sanctions and export controls; war and civil conflict; natural disasters; official releases; and the way stories spread through media. It connects to [pairwise geopolitics](../12-pairwise-geopolitics/README.md), [issuer events](../14-entity-and-corporate-finance/README.md), [business dependencies](../15-company-fundamentals-and-business-graph/README.md), and the geography and trade folders.

## The practical answer

There is a strong **zero-subscription starting point**: ingest [GDELT's open 15-minute event, mention and knowledge-graph files](https://gdeltproject.org/data.html), subscribe to official publication feeds, use [SEC EDGAR](https://www.sec.gov/search-filings/edgar-application-programming-interfaces) and other national primary sources, and add official sanctions, disaster and election feeds. This can detect and connect many consequential events. It does **not** provide a complete licensed copy of world news articles, guaranteed first-report speed, or universal rights to display publisher text. GDELT's [open-data permission](https://gdeltproject.org/about.html) applies to its datasets; publisher articles have separate rights.

Paid news APIs make discovery, historical search, enrichment and monitoring easier. Their listed price buys a *bounded* request budget and source set. Even an API that returns article body text does not necessarily grant the right to redistribute those bodies, retain them indefinitely, build embeddings, or produce customer-facing article substitutes. Wire-grade and finance-grade feeds need negotiated contracts.

## Read in this order

1. [Source catalogue](source-catalogue.md): what to collect for company news, official policy, sanctions, elections, conflict, disasters and media coverage, including country-specific entry points.
2. [Access and price ladder](access-and-price-ladder.md): free routes and ascending published USD monthly prices, with quotas, result caps, freshness, history and product-use limits.
3. [Discovery and crawling](discovery-and-crawling.md): how searches, RSS, publisher feeds and permissible site collection work; where Google News and generic crawling fall short.
4. [Event model and signal quality](event-model-and-signal-quality.md): claims versus confirmed events, versioned evidence, timestamps, media amplification, and economic transmission.
5. [Collection architecture and validation](collection-architecture-and-validation.md): a scalable watchlist-driven workflow, agent tasks, cost math and measured rollout.

## What Investor must be able to answer

For any ticker, issuer, sector, commodity, route, location or country pair: **What changed? Who reported it first? What is official, alleged, proposed or effective? Which assets and businesses are exposed? Has the claim been corrected? Is this new information or repeated wire copy? What evidence supports the assessment?** A high-visibility headline should open a source-and-claim timeline, not silently become a fact or a trade recommendation.

News is a *document stream*; an event is an interpreted change in the world. One event can have hundreds of articles, multiple conflicting claims and later revisions. Official events can occur with little media coverage. The core asset to build is therefore a sourced, revisable event graph, with articles and feeds as evidence.

## Initial decision

Start by collecting GDELT's open metadata and a selected set of high-value official feeds once per publication cycle. Resolve those records to Investor's existing company, country, sector and geography graph. Use a small licensed news API for coverage comparisons and targeted missed-story searches. Decide on a commercial API or direct publisher contract only after a source-by-source recall, latency and rights trial. Collection and agent code belongs in **Investor**; database migrations belong in **bayesforce-data**.

If one paid general-news experiment is needed, [GNews Essential at $49/month](https://gnews.io/pricing) advertises 1,000 requests/day and up to 25 articles/request with real-time availability. [Mediastack Standard at $24.99/month](https://mediastack.com/pricing) is a cheaper commercial-use candidate with 10,000 calls/month but a smaller listed language/source universe; [Marketaux at $29/month](https://www.marketaux.com/pricing) is a finance-specific comparison that supplies snippets and links. Test these beside GDELT and official sources, and confirm intended display, summarization and retention rights before product use. None is a guaranteed complete global wire.
