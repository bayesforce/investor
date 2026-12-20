# Data model and collection plan

Research snapshot: **19 December 2026**. Build a point-in-time graph before building a sentiment score. A fund holding, an index constituent and an option contract are different relationships with different time clocks.

## Entities and joins

| Entity / record | Identity and essential columns | Join or rule |
| --- | --- | --- |
| Fund vehicle and share class | Legal name, domicile, regulator ID, LEI when available, fund type, manager/AMC, share-class ISIN, currency, fee/distribution class, active/passive and lifecycle dates. | One fund may have several share classes; do not sum their portfolios as separate assets. |
| Exchange listing | Share-class/ETP ID, venue MIC, ticker history, trading currency, first/last listing dates. | One share class may list on several venues; connect to [security identity](../14-entity-and-corporate-finance/data-model.md). |
| NAV/price/flow observation | NAV, assets, units, exchange price, creation/redemption or flow estimate, unit, valuation time, publication time, correction vintage. | Fund NAV and exchange price are not synchronous. Flow estimate has method and confidence. |
| Holdings snapshot and line | Fund ID, as-of date, public release time, line ID, underlying security/issuer, quantity, market value, percent NAV, cash/derivative type, full/top-ten/basket flag. | Look through fund-of-funds with dated links. Unknown/masked lines stay unknown. |
| Manager and mandate event | Person/team, role, start/end, strategy text, benchmark link, fee/constraint/version, commentary document ID. | A manager name on a current page must not be applied retroactively. |
| Index family and variant | Provider ID, methodology version, currency, return type, weighting, divisor, calendar. | Price, gross and net total-return variants are distinct series. |
| Index constituent event/snapshot | Index variant, security ID, weight/shares/float, notice/reference/effective dates, source version. | Future effective membership cannot be joined to past prices without its public announcement date. |
| Derivative contract | Venue, contract ID, underlying, type, expiry/month, strike and call/put, multiplier, currency, settlement/exercise, tick, corporate-action adjustment, lifecycle. | Keep exact deliverable and multiplier through adjustments; a ticker-like root is insufficient. |
| Derivative observation | Quote/trade/settlement/OHLC, volume, OI, notional, IV/Greek model inputs, as-of and public time, prelim/final status. | Revisions and OI timing must remain visible. Store raw contract data before rolled series. |
| Public position aggregate | Report publisher, venue/contract group, trader category, long/short/spread, coverage, observation and release dates. | Do not convert a category total into an individual manager holding. |
| Source/product/rights | Publisher, URL/file/API, access method, licence, use scope, cost, quota, request/page/file size, earliest/latest date, checked-at time. | Missing/untested quota is unknown, not unlimited. |

Every record needs source URI or filing ID, retrieved-at timestamp, hash, parser version and observation status. Keep **as-of**, **published-at**, **effective-at** and **ingested-at** distinct. Store native values and units before converting currencies or percentages. Preserve corrections as new vintages, not overwrites. Track calendar/time zone and whether an endpoint represents trading date or valuation date. Define a missingness code: not reported, not yet published, not in universe, redacted, retrieval failed, discontinued.

## Derived measures and validation

| Derived view | Calculation and required check |
| --- | --- |
| ETF premium/discount | Aligned market price / per-share NAV minus one; mark stale NAV and use iNAV only when its methodology/coverage is known. |
| Fund exposure to company/sector/country | Sum market-value weights with common snapshot date; state whether cash, derivatives and look-through are included. Beware double counting nested funds. |
| Holdings change | Compare quantities with actions, splits, cash, FX and unit counts; weight change alone is not trade flow. |
| Active weight | Actual fund weight minus same-date and same-universe benchmark weight. If index data is delayed/unlicensed, mark unavailable. |
| Index-rebalance demand scenario | Weight delta × tracker assets adjusted for existing holdings, replication and execution uncertainty; publish assumption range rather than a single observed-buy claim. |
| Futures curve / basis | Contract settlements tied to expiry/delivery and spot reference, with roll/carry convention stated. |
| Option surface | Mid or executable bid/ask, underlying, dividends/rates, model and timestamp; filter stale/crossed/zero-bid quotes. |
| Positioning indicator | Normalize COT or other public category positions by OI and contract multiplier, with the publication lag and regime. Never infer net market-wide bullish contracts from OI alone. |

## Sequence for Investor

1. **Identity first:** extend folder 14's issuer/security master to fund vehicles, share classes, exchange listings, index variants and derivative contract masters. Establish a sample for one fund and one contract in each initial market.
2. **Free baseline:** ingest India AMFI NAV plus periodic portfolios, US SEC public holdings and N-MFP/13F as distinct datasets, Brazil CVM daily/CDA files, issuer ETF holdings for a small explicit universe, public index notices and CFTC/CME/OCC/NSE/B3/JPX reports. Each connector records dataset-specific lags and rights. No automated NSE page scraping.
3. **Reconcile:** compare issuer NAV/holdings to regulator file for sampled periods, verify fund/share-class mapping, check holdings weights against declared assets, validate option multiplier/expiry and preliminary-to-final revisions.
4. **Point-in-time product views:** show a fund page with latest NAV and holdings date, manager and mandate, benchmark and actual top positions; show an index review timeline; show a derivatives contract curve/chain with OI and public positioning release dates.
5. **Decision gate for paid data:** measure missing fund universe, missing historical weights, inaccessible full option chains, desired refresh and permitted commercial display. Obtain vendor sample payloads and legal terms before choosing a quote. Buy the narrowest missing product rather than replacing reliable official history wholesale.
6. **Analysis later:** add flow decomposition, crowded exposure and sentiment research only when dates, coverage and survivorship can be controlled. Keep rules and confidence transparent. A model's inferred manager motive or market sentiment must be labeled inference.

Collection and normalization code lives in **Investor**; persistent schema and migrations live in **bayesforce-data**. No production ingestion, vendor contract or complete coverage is claimed by this plan.
