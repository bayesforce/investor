# What a commodity observation means

A commodity name is not enough to identify a series. “Wheat” could mean US soft red winter wheat at an export port, UK feed wheat delivered to a mill, Indian mandi wheat, a CBOT futures contract, or a monthly global reference price. They answer different questions and should stay separate.

## The five observation families

| Family | Example | Typical frequency | What it tells us |
| --- | --- | --- | --- |
| Physical price | An Indian mandi's wheat modal price; a delivered UK wheat quote | Daily or weekly where published | Price for a grade, location and transaction basis; may be indicative rather than transacted. |
| International reference/assessment | World Bank US HRW wheat, Cotton A Index, ICO coffee indicator | Monthly or daily by publisher | Comparable benchmark, sometimes assembled from multiple underlying observations. It is not a universal local price. |
| Exchange contract | A dated CBOT wheat or ICE cotton future | Tick, minute, daily settlement | Tradable derivative for a specific expiry and rulebook. A continuous series is a derived roll, not an exchange security. |
| Physical flow/stock | Tonnes produced, harvested area, import/export, inventories, warehouse stock | Daily through annual | Supply-chain quantity; do not chart as a price. |
| Forecast/policy | WASDE ending-stock forecast, crop estimate, minimum support price, export restriction | Event or release | What was known or announced at that release date; future revisions matter. |

## Specifications that change the meaning

| Product | Essential distinctions |
| --- | --- |
| Wheat | Hard/soft, winter/spring, protein and milling quality; export FOB versus inland delivered; crop year; bushel versus tonne. |
| Cotton | Seed cotton/kapas versus ginned lint; staple length and quality, bale weight, origin; ICE Cotton No. 2 versus a local grade. |
| Rice | Paddy/rough rice versus milled rice; broken percentage, variety, origin, FOB versus wholesale; not all rice futures reflect Asian physical grades. |
| Maize and soy | Moisture/grade, harvest year, export basis and shipping port; soybeans, meal and oil are separate products. |
| Coffee and cocoa | Arabica versus Robusta; bean grade/origin; physical differential versus futures or indicator price. |
| Sugar | Raw versus white/refined; domestic administered prices versus world export prices. |
| Oil, gas and coal | Crude grade/hub, natural-gas hub, calorific value, freight and delivery point; MMBtu, barrel, tonne and currency. |
| Fertilizer | Urea/DAP/potash grade, nutrient content and delivery basis; often assessed rather than centrally exchanged. |

For futures, preserve **venue, instrument code, contract month, expiry, unit, tick, delivery/settlement rule, price timestamp, time zone, OHLC/settlement/volume/open interest and correction status**. Do not equate a rolling “front month” with a named contract. Roll rules (last trade date, volume switch, fixed calendar), adjustments and back-adjustments are derived data with versioned methodology. A continuous chart can hide a contract spread.

For agriculture, distinguish **calendar year, marketing year and crop season**, record the forecast vintage, and preserve country-specific production definitions. FAOSTAT may publish estimates or imputed values, so its flag is part of the observation. Conversion of cents/bushel to USD/tonne requires a commodity-specific bushel weight; conversion of cotton cents/lb to INR/bale requires both FX and bale weight. Preserve original units before deriving comparable figures.

“Freshness” needs three timestamps: the market or reference period, the publisher's release time, and the time Investor retrieved it. A monthly price through November 2026 can be current for that monthly series while still being unsuitable for intraday trading. A daily EOD settlement can arrive hours after the session or next business day.

## Use rights are part of the data

Keep separate rights for reading a public page, downloading a file, storing in a database, deriving analytics, showing values to authenticated users, and redistributing via an API. Broker API access is usually tied to a trading account and personal/internal use. A third-party subscription may still require exchange entitlements. Record the governing source URL and terms version with each ingestion route.
