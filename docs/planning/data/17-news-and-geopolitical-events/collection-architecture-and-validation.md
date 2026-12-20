# Collection architecture and validation plan

This is a planning design for Investor, not implemented functionality. The priority is broad, inexpensive detection with evidence-grade review, then selective paid upgrades for measured gaps.

## A scalable pipeline

```text
GDELT bulk + official feeds + licensed/news search
             ↓ cursors, licences, raw metadata
       normalize documents and IDs
             ↓ URL/hash/syndication dedup
       extract claims and event candidates
             ↓ entity/place resolution and corroboration
          versioned event graph
             ↓ exposure matching + priority scoring
       analyst review, alerts and UI timeline
             ↓ corrections and outcome feedback
```

1. **Source scheduler.** Configure connector-specific cadence from actual publication frequency, quota, terms and alert value. Check GDELT's next 15-minute file, official feeds and sanctions deltas; use conditional requests and backoff. Prefer feed/bulk delivery to per-entity search. Keep durable watermarks, overlapping re-fetch windows and an idempotent replay path. Monitor 403/429, empty intervals and schema changes.
2. **Raw and normalized layers.** Record every permitted payload's source, retrieval time, checksum and licence profile. Normalize URLs, UTF-8 text, language, timestamp precision and company/place identifiers. Store raw bodies only where allowed. Keep source corrections and deleted records; do not overwrite the earlier investor-visible version.
3. **Candidate generation.** First apply low-cost deterministic filters for source, language, company aliases, geographies and event terms. Use classifiers/LLMs for ambiguous claims, relation extraction, time and stage interpretation, and multilingual summaries. Agents can propose *specific follow-up searches or official-document fetches* when evidence is incomplete. Tool calls are quota/rights constrained and logged.
4. **Deduplication and clustering.** Cluster canonical URLs, near-identical wire copy, translations and related but distinct updates. Preserve each document's contribution and original publication timestamp. Link new claims into an existing event when they are updates; split separate legal actions or disaster phases.
5. **Verification.** Fetch the primary instrument when possible. Compare independent accounts, resolve contradictions, label uncertainty and route high-impact ambiguous events to an analyst. An agent must show citations and could output “unknown.” It should not autonomously assert a definitive election, sanction or war outcome from search snippets alone.
6. **Exposure and delivery.** Join the event to Investor's company/security graph, sector classifications, supply relationships, trade flows, commodities and geographic assets. Alert only when novelty × relevance × evidence quality exceeds a measured threshold. Surface “why this asset” and “what would change the assessment.”
7. **Feedback.** Track analyst corrections, ignored alerts, missed stories, false entity matches, later source changes and user follow-through. Reprocess event history when an identifier or extraction rule improves, without rewriting what was known at the time.

## Query budget and cost model

For a search provider, estimated daily calls = **monitored queries × polls/day × pages/poll + targeted verification + retries/backfill**. For example, 200 sector/country queries every 30 minutes already use **9,600 first-page calls/day**. Add two pages for half of those polls and the count reaches **19,200**. A 2,000-ticker hourly design uses **48,000** first pages/day. Paid plans with high nominal article caps can still miss all lower-ranked stories for a broad query. A bulk/stream approach changes the scaling unit from “each ticker × each poll” to “each source partition,” with local compute/storage costs instead of an exploding search-call bill.

Plan separate budgets for: GDELT files and local processing; official connector maintenance; licensed search/API calls; translation; LLM extraction and verification; analyst time; and source licensing. Cache normalized entity aliases and model outputs where permitted. Do not spend paid calls on the same unchanged URL repeatedly.

## Rollout, with measurable gates

| Phase | Build and sample | Gate before expanding |
| --- | --- | --- |
| 1. Free discovery | GDELT 15-minute files, EDGAR, selected official policy/sanctions/disaster feeds; watch 100 companies, 20 sectors, six priority countries and 20 country pairs. | Measure feed uptime, GDELT-to-source latency, false-positive entity matches and missed primary releases against a hand-curated list. |
| 2. API comparison | Test GNews, Marketaux, The News API, Event Registry/Perigon or another shortlist on identical queries and time windows; include Indian, Chinese, Japanese, Brazilian, UK and US local-language stories. | Record unique-event recall, first-report lag, source diversity, per-1,000 useful-event cost, full result pagination and written product-use rights. Do not select solely by call quota. |
| 3. Event graph | Claim extraction, deduplication, official verification, correction timeline and exposure edges. Human review for material alerts. | Sample alert precision and recall, rate of disputed/withdrawn alerts, event-stage errors and time-to-correct. |
| 4. Wider operations | More countries, sectors, company aliases and geo routes; licensing for measured missing sources, wires/social/transcripts where justified. | Monthly cost, recall by language/country, service latency percentiles, rights audit and analyst workload stay within agreed targets. |

Make a **gold evaluation set** with hundreds of dated events: official announcements, local-language reports, unimportant ticker-name collisions, later retractions, duplicate syndication, sanctions effective dates, close election counts and disasters whose footprint changes. For each, record first public source and independent source, affected entity/place, actual legal/economic stage and whether it should have triggered an alert. Re-run the same set after connector or model changes. Human review is part of the measurement, not an unspecified fallback.

## Source and rights check before implementation

For each proposed production connector, fill the [coverage register](source-catalogue.md#coverage-register-to-build-during-implementation) and confirm the exact API version, quotas, result caps, historical depth, publisher inclusion/exclusion, time-zone behavior, terms, retention and use rights. Trial accounts can show technical access but cannot establish a commercial licence. [Currents' pricing page](https://currentsapi.services/en/product/price) currently contains inconsistent free request figures (1,000/day in one section versus 250/day on another page); treat its free quota as unverified until an account trial or written answer. [UCDP's API](https://ucdp.uu.se/apidocs/) reported maintenance in December 2026, so never make it the sole conflict source.

The implementation belongs in **Investor**. Put database schema and migrations in **bayesforce-data**, matching the established split. The docs should be refreshed when a plan, right or feed behavior is verified or changed.
