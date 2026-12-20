# Access and price ladder for operating and alternative data

Snapshot: **19 December 2026**. Unlike exchange OHLCV, there is no single ladder where each higher price buys a uniformly more complete “world operations feed.” Product, geography, rights and delivery differ. The entries below are sorted by **published entry spend** where available; “quote” means no reliable public list price was verified. Amounts are in the vendor's published currency and are not converted to INR. A free public dataset can still require substantial collection, storage and cleaning costs.

## $0 data access: strongest starting layer

| Source / product | What we get and typical granularity | Quota or payload | Use-right and gap |
| --- | --- | --- | --- |
| [India data.gov.in](https://data.gov.in/help), [MoSPI](https://esankhyiki.mospi.gov.in/Macro%20Indicators), [RBI OBICUS](https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=63063), [NPCI](https://www.npci.org.in/product/upi/product-statistics) | Dataset-specific government tables; monthly IIP/UPI and quarterly orders/inventory/utilization | OGD API key for registered users; per-resource limits and page sizes must be tested | National/sector data, not all named companies; source license and freshness per resource. |
| [US Census M3](https://www.census.gov/manufacturing/m3/data/index.html), [Fed G.17](https://www.federalreserve.gov/releases/g17/), [EIA](https://www.eia.gov/opendata/documentation.php) | Monthly orders, shipments and inventories; capacity utilization; weekly/monthly/daily energy series depending endpoint | Downloadable tables; EIA free API key. Endpoint pagination varies | Strong benchmarks; survey/industry scope, not firm-level telemetry. |
| [Eurostat](https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access/api-introduction), [UK data.gov.uk](https://guidance.data.gov.uk/get_data/api_documentation/), [ONS API](https://developer.ons.gov.uk/), [Japan e-Stat](https://www.e-stat.go.jp/api/en), [Brazil SIDRA](https://agenciadenoticias.ibge.gov.br/en/agencia-press-room/2185-news-agency/releases-en/10253-new-sidra-also-allows-easy-access-to-ibge-s-studies-and-surveys-through-mobile-devices), [China NBS](https://data.stats.gov.cn/) | Public official production, retail, freight and labor tables | Eurostat/UK directory/ONS APIs are free; UK directory says no rate limit. e-Stat needs registration. NBS use varies by table | Catalogue APIs and data APIs differ; series freshness is set by publication schedule, not API speed. |
| [Copernicus Sentinel](https://dataspace.copernicus.eu/), [NASA Earthdata](https://www.earthdata.nasa.gov/), [GEM trackers](https://globalenergymonitor.org/download-data) | Optical imagery and asset inventories | Bulk/query allowances vary by service | Image processing and commercial compute may cost money; coverage, cloud and licenses differ. |
| [NASA FIRMS API](https://firms.modaps.eosdis.nasa.gov/api/map_key/) | Near-real-time active fire detections by area/time | Free key; **5,000 transactions/10 minutes** | Fire detections, not property damage or production loss. |
| [GitHub REST API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) | Public repository events, releases and activity | 60 requests/hour anonymous; normally 5,000/hour authenticated, with secondary limits | Software interest, not firm revenue; repository-company match required. |
| [EPO OPS](https://www.epo.org/en/searching-for-patents/data/web-services/ops), [ClinicalTrials.gov API](https://clinicaltrials.gov/data-api/api) | Patent and trial records | EPO up to **4 GB/week** free, plus fair-use request limits; trial API limits should be checked in its live docs | Product pipeline evidence, not commercial success. |
| [TomTom Traffic](https://docs.tomtom.com/pricing) | Real-time incidents, road-segment flow and flow tiles | Published monthly free allowances: **2,500 incident-detail**, **20,000 segment-flow**, **200,000 flow/incident vector-tile** requests | Different products/allowances. Tiles for rendering are not a bulk historical traffic archive; check caching and derived-use terms. |
| [God's Eye View code](https://github.com/bilawalsidhu/gods-eye-view) | Viewer, modules, examples | MIT code; upstream feeds each have own quotas | No master “free shipping database”; some bundled content is noncommercial and OpenSky is research/noncommercial by default. |

Public data beyond these examples includes national/regional ports, railways, procurement, permits and grid operators; many do not publish a universal request quota. Log each tested endpoint rather than calling it unlimited. Investor is a commercial platform, so research-only free tiers are **not** a production $0 route.

## Usage-based commercial processing with no required monthly platform fee

| Published entry | Product | What improves | Limits / check |
| --- | --- | --- | --- |
| **$0 platform fee; metered usage** | [Google Earth Engine commercial Limited plan](https://cloud.google.com/earth-engine/pricing) | Compute on satellite/geospatial collections with a commercial account | Google's public overview lists compute at **$0.40/EECU-hour** and storage at **$0.026/GB-month**; actual charge depends on workload, environment and region. The Limited plan has usage fees, no included credits and no SLA. This buys processing, not exclusive imagery. |
| **Free allowance, then prepaid usage** | [TomTom traffic APIs](https://docs.tomtom.com/platform/documentation/my-tomtom/plans-balance-and-top-ups) | More traffic requests above the product's free monthly allowance | Usage-based unit price varies by API and volume; price an actual corridor polling plan before assuming a monthly bill. |

## $99 one-time entry and annual patent upgrade

| Published entry | Product | What improves | Limit / rights |
| --- | --- | --- | --- |
| **$99 for 2,000 lookups** | [BuiltWith API credits](https://builtwith.com/data-licensing) | Domain-level technology adoption and company technographics | Its December 2026 license permits in-product display and AI analysis of API results, but forbids bulk resale/pass-through. One lookup is not proof that a product is actively used or paying. |
| **EUR 2,800/year** | [EPO OPS paid subscription](https://www.epo.org/en/searching-for-patents/data/web-services/ops) | Exceeds the free 4 GB/week patent-data threshold | Still subject to EPO fair-use limits. This is about **EUR 233/month equivalent**, but billed annually; it is not a €233 monthly plan. |

## $500/month and above: processing capacity, not proprietary operating coverage

| Published entry | Product | What improves | Limit |
| --- | --- | --- | --- |
| **$500/month plus usage** | [Google Earth Engine Basic](https://cloud.google.com/earth-engine/pricing) | Included compute/storage credits and higher operational capacity than Limited | The fee is for processing infrastructure. It does not license Planet imagery or a company-level alternative dataset. |
| **$2,000/month plus usage** | [Google Earth Engine Professional](https://cloud.google.com/earth-engine/pricing) | More seats and higher capacity for commercial geospatial processing | Choose only after measured workloads justify it. |

## Quote-only: where real company-level breadth usually begins

| Vendor family | Examples and what to request | Likely value / unresolved price |
| --- | --- | --- |
| Consumer card and POS | [Bloomberg Second Measure](https://secondmeasure.com/), [Earnest Analytics](https://www.earnestanalytics.com/data-for-investors), [Circana](https://www.circana.com/industries/retail), NielsenIQ | Named merchant/category trends and sample-adjusted spend. Ask for geographic panel composition, merchant mapping, point-in-time vintages, lag, display rights and annual minimum. No comparable public list price verified. |
| Digital and hiring | [Similarweb API](https://docs.similarweb.com/api-v5/integrations/data-visualization), [Revelio Labs](https://www.reveliolabs.com/data), Sensor Tower, Lightcast | Domain/app and workforce datasets. API credit or enterprise volume terms vary; web traffic is modelled. No universal entry price verified. |
| Maritime, cargo and freight | [Kpler APIs](https://developers.kpler.com/), Spire, MarineTraffic, Vortexa, OAG/Cirium, project44 | Satellite AIS, cargo attribution, schedule and logistics history. Ask for territory, raw/derived data, history and onward-use rights. No public universal price verified. |
| Industrial and imagery | S&P Global, Wood Mackenzie, CRU, Fastmarkets, [Planet](https://www.planet.com/contact-sales/), ICEYE/Maxar | Facility/commodity intelligence or higher-resolution tasked imagery. Coverage and storage/display rights determine price; quote required. |

These products do **not** form a single numeric sequence of “better data” as spend rises. The practical next purchase is the one that closes a proven gap in an already useful signal chain. A quote should specify a small pilot universe, exact fields, historical depth, update latency, API and bulk limits, backtest entitlement, internal and external use, derived-signal retention, and termination conditions. Do not claim a free trial is a sustainable free tier.
