# 19. Operating signals, bottlenecks and alternative activity data

Research snapshot: **19 December 2026**. This folder asks what is happening inside an industry **between** official economic releases and a company's next financial statement. It joins demand, production capacity, inventory, utilities, transport, research, hiring, digital activity and physical-world observations to identify constraints and test whether a company can benefit from a change in its market.

The objective is a defensible operating picture, not a single opaque score. A useful conclusion might be: demand for a product is rising, the supplier's plant is near capacity, a port has a persistent queue, and the company has a second facility due to start production next quarter. Each part needs a source, a time, a scope and an uncertainty. A ship position alone does not tell us its cargo or the revenue of the company we care about.

## How this layer fits

| Existing layer | What it gives us | What this folder adds |
| --- | --- | --- |
| [10 Sectoral decomposition](../10-sectoral-decomposition/README.md) | Industry structure, value added and fast national signals | Operating equations, capacity, queues, stock levels and constraint diagnosis |
| [11 Geography and place](../11-geography-and-place/README.md) | Places, assets and corridors | Dated observations on those places, facilities and corridors |
| [15 Company fundamentals and business graph](../15-company-fundamentals-and-business-graph/README.md) | Reported segments, KPIs and customer/supplier links | Earlier external evidence and tests of reported operating claims |
| [17 News and geopolitical events](../17-news-and-geopolitical-events/README.md) | Dated event discovery and media provenance | Measured operational effects after an event |
| [18 Private companies](../18-private-companies-and-corporate-families/README.md) | Legal identity and competitor universe | Evidence that private competitors are building, hiring, shipping or gaining users |

## The operating questions

1. **Demand:** Who is buying, in which geography, at what quantity and price? Are orders, usage and end-customer activity moving together?
2. **Supply and capacity:** What can actually be produced or delivered? Which asset, input, labor skill, permit or network segment sets the ceiling?
3. **Inventory and timing:** Where is stock accumulating? Is a backlog growing because of stronger demand or because fulfillment slowed? How long does it take to convert an order into delivery and cash?
4. **Economics:** Does higher volume improve margin, or do energy, freight, yield, wages, finance and mix absorb the benefit?
5. **Innovation:** Are research, trials, patents, standards, permits, hiring and product launches converging toward commercially usable capacity?
6. **Company exposure:** Which named plant, route, customer, supplier or product connects an industry observation to a listed or private company, and what fraction of its business is exposed?

## Read this folder

| Document | Use it for |
| --- | --- |
| [Operating model and bottleneck diagnosis](operating-model-and-bottlenecks.md) | Define measurable demand, capacity, throughput, utilization and bottlenecks; avoid false company-level inference |
| [Official portals and national routes](official-portals-and-national-routes.md) | Find public data from India, the six initial markets, cross-country agencies and specialist authorities |
| [High-value public datasets](high-value-public-datasets.md) | Find less obvious plant, payments, transport, procurement and regulatory feeds in India and other countries |
| [Sector playbooks](sector-playbooks.md) | Choose the operating variables and source families for each major industry |
| [God's Eye View and physical-world feeds](gods-eye-view-and-physical-world-feeds.md) | Evaluate the repository's actual feeds, licenses and investment use cases |
| [Alternative activity source catalogue](alternative-activity-source-catalogue.md) | Hiring, web/app, payments, procurement, freight, imagery and licensed proprietary data |
| [Innovation and product cycles](innovation-and-product-cycles.md) | Research, patents, standards, trials, product readiness and time-to-commercialization |
| [Access and price ladder](access-and-price-ladder.md) | What can be acquired for free, with published entry prices, or only by commercial quote |
| [Acquisition and validation plan](acquisition-and-validation-plan.md) | Source registry, entity resolution, point-in-time storage, calibration and first implementation sequence |

## What counts as evidence

Use four separate labels throughout Investor: **observed** (a sensor, filing or authoritative count), **reported** (a company or authority's statement), **modelled** (a provider's estimate from a sample), and **inferred** (our computation). “Fresh” is the lag between the real-world event and the source's publication or collection, not how recently our crawler fetched it. Missing transmissions, absent permits and zero output are different states. An official national total can validate a country trend but cannot by itself prove that one company gained share.

The most valuable first step is to build a small number of cross-checked chains: **demand → capacity → delivery → revenue**, with explicit facility and company links. The [collection plan](acquisition-and-validation-plan.md) proposes a phased route. Commercial and confidential data can extend the picture through a license, a customer/supplier data-sharing agreement or consent; restricted government or private data needs authorized access.
