# Discovery, search and permissible collection

Investor needs a repeatable way to find important stories without issuing a web search for every ticker every few minutes. The useful pattern is **collect broad streams once, filter locally, then search narrowly to fill gaps and verify disputed claims**.

## How to find a new item

1. **Official push/feeds and bulk files:** poll a known RSS/Atom feed, government API, exchange announcement file or GDELT's next 15-minute partition. Prefer a provider's feed or bulk delivery when the objective is completeness. Use the publisher's item ID/version or URL and a durable cursor, not merely “top 10 latest.”
2. **Monitored search:** run scheduled queries for a limited set of high-priority themes and entity aliases. Slice by time window and source/language when results hit page caps; paginate fully where available. Keep a publication-time watermark with overlap to catch late indexing and corrected items.
3. **Gap discovery:** query a search API for an event type, local-language alias or official-site domain when the broad feed misses it. Search results identify candidate URLs. They do not prove article access or content rights.
4. **Focused page fetch:** fetch a known official document or a publisher page only if its access and reuse terms permit the intended processing. Retain the minimum content needed for the licensed use; keep metadata, URL and citation even when the body cannot be retained.

Search terms should be **versioned rules**, not a single long Boolean string. A ticker such as “AI” or “IT” is ambiguous; use issuer names, LEI/CIK/CIN/CNPJ, exchange, subsidiary names, executive names, products and context terms. Maintain positive aliases, exclusions and languages. For sectors, use product/regulation/technology terms and constituent-company aliases. For geopolitics, combine place, route, actor, sanction instrument, election body and multilingual spellings. Preserve which rule matched and the resulting false-positive rate.

## Google News and ordinary newspaper sites

Google News can be useful for **manual discovery**, but no supported public Google News search API with a clear commercial ingestion licence was established in this research. RSS-like URLs and search-result scraping can change, throttle or return HTTP 429. They are a fragile core for a high-volume Investor service. Use direct publisher feeds, open datasets and contracted APIs for production; use general search APIs selectively for blind spots.

Most news sites do publish machine-readable metadata, RSS, structured page fields or sitemaps. Whether Investor can fetch the page body, store it, summarize it for customers or show it depends on **site terms, copyright, subscription/paywall status and any provider contract**. The existence of an HTML page or an API response is not a blanket licence. Do not bypass paywalls, login controls, bot blocks or rate limits. [RFC 9309 robots rules](https://www.rfc-editor.org/rfc/rfc9309.html) govern crawler signals; robots compliance is necessary operational hygiene but does not itself confer reuse rights. The [GNews terms](https://gnews.io/legal/terms-of-service), [Perigon pricing/licensing text](https://perigon.io/pricing), [Currents use-rights table](https://currentsapi.services/en/product/price) and [Event Registry display FAQ](https://help.newsapi.ai/can-i-show-full-articles-in-my-app-or-website/) illustrate how API access, commercial analysis and article republication diverge.

For permitted direct crawling, maintain a per-domain configuration: allowed URL patterns, robots and site terms review date, contact/user-agent, concurrency, minimum revisit interval, conditional GET via ETag/Last-Modified, timeouts, 429 Retry-After/backoff, canonical URL extraction, deletion/correction handling and retention. Never treat a transient 403/429 as a prompt for proxy rotation or other evasion. If a source changes its terms or starts denying access, suspend that connector and seek an API or licence.

## What one query can and cannot return

Suppose a provider allows 100 articles/request. One query for “China sanctions” can return 100 high-ranking items and hide hundreds of local reports or later updates. Narrowing by day/hour, country, language and source improves recall, but **every page or partition costs another call**. A provider's maximum results multiplied by daily quota is only a theoretical payload ceiling, not a number of unique events. Archive endpoints can cost more per call; for example [NewsData.io](https://newsdata.io/pricing) prices archive and count calls in extra credits, and [Event Registry](https://newsapi.ai/plans) charges more tokens for historical years and event searches.

At 2,000 tracked tickers queried once each hour, a naive ticker-by-ticker design makes **48,000 search calls/day before pagination, retries, policy or geography searches**. GNews Essential's [1,000 calls/day](https://gnews.io/pricing) would cover only about 2% of those calls. Even a 25,000/day plan falls short. GDELT's periodic files, official feed batches or a contracted streaming feed let Investor ingest the candidate universe once and classify items against thousands of watches locally. Search API calls should be reserved for targeted high-value questions and measured gaps.

## Rights decision for each content field

| Data retained or displayed | Default handling until rights are established |
| --- | --- |
| Official open data and GDELT metadata | Follow their attribution, source-specific exceptions and retention terms. Maintain original URL and provenance. |
| News URL, publisher, publication time, title and short snippet from an API | Check provider and publisher terms for internal storage, display and retention; link to original. Do not assume an API's commercial plan grants arbitrary display. |
| Publisher article body, photo, video, transcript or paywalled text | Obtain explicit rights for extraction, storage, internal AI analysis, derived output and customer display as needed. Do not republish from an aggregation API by default. |
| LLM summary and embeddings of licensed news text | Check whether the licence covers AI processing, persistent vectors, customer-facing derived work and model training separately. Keep source references and a deletion path. |
| Event record inferred from several sources | Store own structured facts/claims with attribution and uncertainty. Avoid recreating a vendor's proprietary dataset or substituting for its article product. |

For a commercial launch, get written answers for: internal ingestion, long-term archival, derived event facts, embeddings/RAG, model training, customer-visible headline/snippet/summary, full text, attribution, link-out, redistribution/API and post-contract deletion. Rights vary by provider and by original publisher.
