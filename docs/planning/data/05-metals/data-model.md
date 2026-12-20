# A data model for metals without false equivalence

This is a planning model. Collection/normalization belongs in **Investor**; schema and migrations in **bayesforce-data**.

## 1. The instrument and specification come before the value

| Entity | Essential fields | Reason |
| --- | --- | --- |
| Metal/material | Element, ore/concentrate/refined/scrap form, alloy, grade/purity, Fe %, impurities, moisture and unit | “Copper” and “iron ore” are not complete specifications. |
| Market/venue | Publisher, exchange or assessment agency, country, trading calendar, time zone and licence | A traded COMEX future, LME official price and Platts assessment are different observations. |
| Physical benchmark | Grade, deliverable brand, incoterm, port/warehouse, delivery window, tax and currency | Basis and freight are part of the price. |
| Listed contract | Exchange product code, contract month, expiry, lot size, tick, settlement, delivery and currency | Daily bars and volume attach to an **actual contract**, not “copper” generally. |
| Price observation | Source record, bid/ask/trade/fix/settlement/assessment flag, price, unit, currency, reference/as-of/published/retrieved timestamps, quality and location | One value needs a type and timestamp. An assessed settlement is not a transaction. |
| Bar | Open, high, low, close, volume, OI, interval, session, contract ID and build method | One-minute, daily and monthly grains must remain distinct. |
| Curve/continuous series | Prompt or delivery date; for derived continuous series, roll date/rule and adjustment | Prevent silent jumps and incorrect backtests. |
| Supply/demand observation | Country, production stage, mine/refinery/smelter/recycled, quantity, unit, calendar/fiscal period, estimate/revision | Global mine tonnes, refined tonnes and demand tonnes answer different questions. |
| Trade flow | Reporter, partner, HS version/code, product form, net weight, value, currency, period | Exports can be re-exports and import unit value is not the benchmark spot price. |
| Inventory | Warehouse system, on/off-warrant, registered/eligible, location, grade, stock/flow and as-of date | Exchange-deliverable stock is a subset of global inventory. |
| Licence/entitlement | Contract owner, provider, instrument classes, display/redistribution, latency, history retention, derived-data rights and expiry | A working API key does not grant every product right. |

For every row keep `source_url`, `source_record_id`, `source_revision`, `retrieved_at`, `published_at`, `as_of`, original unit and text, parse version, and licence. Revisions from [USGS](https://pubs.usgs.gov/publication/mcs2026) or [worldsteel](https://worldsteel.org/data/about-our-data/) should create a new vintage rather than overwrite what was known at a prior date.

## 2. Normalize arithmetic only after preserving the raw quote

- **Currency:** joining with [folder 03 FX](../03-foreign-exchange/README.md) creates a derived local-currency series with its own FX timestamp and rate type. It does not create a local physical quote.
- **Mass:** metric tonne = 1,000 kg; troy ounce = 31.1034768 grams. Record whether source “oz” means troy or avoirdupois. Preserve dry versus wet tonne and iron-content basis.
- **Price basis:** `USD/t`, `USD/lb`, `INR/10g`, `JPY/g`, `CNY/kg` can be converted mathematically only when grade, tax, time and delivery terms also match. Otherwise store an explicit **basis differential**, not an “equal” price.
- **Futures:** store exchange, contract and expiration. A generic `GC1`/`HG1` feed requires a documented roll rule; `nearby` is not a permanent security. Open interest is a stock and volume a flow.
- **Physical:** mine output, metal content, refined output and saleable ore must be separate measures. [USGS 2026](https://www.sciencebase.gov/catalog/item/696a75d5d4be0228872d3bf8) uses all of these categories.

## 3. Reconciliation and useful derived views

An apparent copper shortage should be tested against **mine production, scrap, smelter/refinery output, imports/exports, use and inventory changes** in compatible units and periods. A warehouse stock draw is not automatically consumption. For gold, distinguish above-ground official holdings, ETF holdings, jewellery/technology demand, recycling and new mine supply. For iron ore, compare usable ore and Fe content, then connect ore price to freight, grade premiums and steel output; do not substitute a steel price for ore.

Build comparison pages as *named benchmark* + *local basis* + *FX translation* with each component independently sourced. Preserve point-in-time methodology changes, especially the [2026 IODEX baseline change to 61% Fe](https://www.spglobal.com/commodity-insights/en/pricing-benchmarks/our-methodology/subscriber-notes/070125-platts-to-update-iodex-quality-specifications-to-reflect-61-fe-effective-jan-2-2026) and the [LME's announced 2027 data-access change](https://www.lme.com/news/press-releases/2026/lme-introduces-new-standardised-market-data-licensing-framework).
