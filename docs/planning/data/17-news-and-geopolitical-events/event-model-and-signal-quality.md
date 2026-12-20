# Event model, evidence and signal quality

The system should explain **what changed and how we know**. One article can contain several claims; several articles can restate one wire story; and one event can develop through proposal, enactment, enforcement, appeal and reversal. An event record is a maintained interpretation, not an immutable headline.

## Core records

| Record | Essential fields | Why it exists |
| --- | --- | --- |
| Source | Publisher/authority, channel, jurisdiction, language, source class, credibility notes, licence and correction mechanism | To distinguish an official signed order, a corporate press release, a local report and a social repost. |
| Document | Canonical URL/provider ID, publisher, title, language, original and retrieved timestamps, content hash, version, permitted fields and retention deadline | To deduplicate, preserve provenance and honor rights. |
| Claim | Subject, predicate, object/value, qualifiers, attributed speaker, quote or document location, assertion time, epistemic status and contradictory/supporting document links | To preserve “company says,” “regulator proposes” and “independent reporter confirms” as different assertions. |
| Event | Type, actors, affected places/assets, interval, stage/status, magnitude, source claims, confidence evidence, supersedes/related event, review state | To group updates about a real-world change and expose a versioned timeline. |
| Mention | Document → claim/event relationship, language, source domain, wire/syndication cluster, placement/reach estimate and timestamp | To measure media amplification without counting copies as separate facts. |
| Exposure edge | Event/actor/place/commodity/route → company, security, sector or country pair; direction, mechanism, evidence and as-of date | To translate an event into a traceable economic hypothesis. |
| Review/audit | Automated rules, model version, human reviewer, decision, correction, prior snapshot and time | To reproduce why an alert was sent or later withdrawn. |

Use stable company, security, person, organization and place identifiers from the other data folders. A ticker is a dated listing alias, not an entity ID. “Apple” can be a company, product or fruit; “Georgia” can be a country or US state. A place name alone is not a reliable geometry. Entity linking should return ranked candidates with evidence and an **unresolved** option.

## Time model

Store at least: **event occurrence**, source's claimed occurrence, first public report, original publication, provider index/delivery, Investor ingestion, document revision, legal/economic effective date, and retraction or supersession. Time zones and uncertainty intervals matter. A policy announced Monday but effective next quarter belongs to both an information timeline and a legal-state timeline. A later correction must not overwrite what investors could have known on Monday.

For source-specific periods, preserve issue date and reference period: a central-bank decision, election count, monthly trade release, weather forecast and earnings results have different clocks. The same article may quote stale economic data or future expectations. Keep numeric units, currency, geographic scope, uncertainty range and release vintage.

## Event taxonomy and state

| Domain | States and fields that must not be collapsed |
| --- | --- |
| Policy/regulation | Rumor → consultation/proposal → vote/adoption → publication → commencement → enforcement → suspension/repeal. Authority, legal instrument, scope and exceptions. |
| Election | Scheduled → polling → preliminary count → projected outcome → certified result → recount/contest. Constituency and government-formation consequences. |
| Sanctions and export controls | Announced/listed → legally effective → amended/licensed/exempted → stayed/delisted. Target identity, ownership/control, products, shipping, currency, issuer jurisdiction and secondary-exposure rules. |
| Conflict/security | Allegation, independently corroborated report, confirmed official action and contested report. Actor, location confidence, casualties/damage estimates and revisions; do not equate report count with severity. |
| Disaster | Hazard detection → alert → measured intensity → damage assessment → recovery. Footprint, physical assets, transport routes and confidence; early loss estimates often change. |
| Company/business | Filing, management statement, signed contract, supply interruption, investigation, court order, financing, guidance revision and actual operating result. A company announcement is primary evidence of its statement, not necessarily independent proof of its forecast. |

## Media amplification is its own signal

Start with [GDELT Event Mentions](https://blog.gdeltproject.org/complex-queries-combining-events-eventmentions-and-gkg/) and count **unique source families, original reports, languages, geography and time to first appearance**. Deduplicate syndicated AP/Reuters copy and near-identical reposts; distinguish independent follow-up reporting. Normalize by each source family's usual output and monitored coverage in that country. A sudden rise in articles may indicate new information, audience attention, copying, coordinated amplification or a change in GDELT's source coverage. Show the count and baseline, not a causal verdict.

Useful measures: original-source count; independent-source count; mention velocity over 15 minutes, hour and day; cross-region spread; first-source reliability; novelty of claims; correction/retraction count; and divergence between official statement and coverage framing. Sentiment/tone scores are weak contextual features, especially across languages and sarcasm; they are not market direction or event probability.

## Confirmation and alert grades

| Grade | Evidence | UI/automation behavior |
| --- | --- | --- |
| Watch | One credible report or open-dataset event with unresolved entity/place match | Surface as developing, low confidence; no definitive phrasing. |
| Corroborated | Two independent sources with consistent material facts, or one attributable primary document for the act it records | Alert affected watchlists with precise attribution and uncertainty. |
| Official/effective | Signed decision, certified result or regulator publication with applicable effective date and scope | Show exact instrument and state change; continue watching amendments. |
| Disputed/corrected | Material contradiction, denial, correction or retraction | Update existing event and notify affected subscribers when the prior alert's meaning changes. |

“Two sources” only helps if they are **independent**; ten outlets repeating one wire report remain one underlying report. Official sources can confirm their own decisions, while their claims about external events may still require corroboration. High-impact alerts about war, sanctions, election outcomes or issuer distress warrant human review and source links before strong wording.

## Economic transmission, with uncertainty

An event should connect to assets through a named mechanism: export ban → affected HS product and country pair → supplier/customer exposure → production/margin hypothesis; port closure → route/vessel delay → importer inventory and freight cost; drought → crop area and yield expectation → commodity price and downstream input costs; sanction → named entity and bank/ship/control scope → counterparty and financing exposure. Store the chain's evidence at each edge. A plausible link is an **exposure hypothesis**, not proof of a price move. Alerts should name both direct exposure and the missing facts needed to establish materiality.

## Failure cases to test

- Ticker and place homonyms; subsidiaries and renamed firms; “shares rise after…” stories that describe a reaction rather than a new catalyst.
- Duplicate articles, revised URLs, paywall snippets, stale “breaking” tags and retrospective explainers.
- Mistranslated policies, drafts mistaken for law, proposed tariffs mistaken for current rates, projected election winners mistaken for certified results.
- Incorrect geoparsing of an event mentioned in an article about another country; sanctions aliases causing false positive entity matches.
- GDELT or news-API source outages, delayed indexing, new source onboarding and removal, which change apparent mention volume.
- Correlated reports that all trace to one anonymous source; later corrections that invalidate a prominent alert.
