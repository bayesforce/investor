# Equity observations, sessions and corrections

## Identity and time

Key a bar by `listing_id + venue_id + interval + session_date + bar_start_utc + session_phase + price_basis + source_id + version`. A listing points to a security and legal issuer through [folder 14](../14-entity-and-corporate-finance/data-model.md). A ticker is a dated alias; ADRs, local shares, multiple share classes, dual listings, ETFs and depositary receipts are separate instruments. Preserve the provider symbol and mapping validity interval.

Keep `exchange_timestamp`, `vendor_published_at`, `retrieved_at`, `as_of_at` and `corrected_at`. Session date uses the venue timezone; UTC timestamps support cross-market joins. A close can be official auction close, last trade or vendor calculated close. Keep the method. Track currency and units (shares, lots, contracts), adjusted/unadjusted basis, lot size, board/market segment, primary/alternative venue, and any eligibility flags. The [WFE definitions manual](https://focus.world-exchanges.org/storage/app/media/statistics/WFE%20Statistics%20Definitions%20Manual%202024%20May.pdf) is useful when comparing market statistics across exchanges.

## Raw and derived records

| Record | Required fields / treatment |
| --- | --- |
| Trade or quote | Event ID, trade/quote timestamp, venue, currency, price, size, condition code, source, cancellation/correction link. Do not infer a trade from a quote. |
| Bar | Interval, OHLC, share volume, monetary turnover if supplied, trade count if supplied, auction/continuous flag, raw/adjusted flag and data-version state. No-trade intervals may be absent or explicit zero-volume bars; retain that distinction. |
| Session | Official calendar ID, local opening/closing phases, holiday/half-day/emergency closure, auction/lunch periods, halt intervals and scheduled version. |
| Share count / market cap | Shares outstanding/listed/free-float as separately sourced facts, effective date and price timestamp. Vendor market cap is another observation, not a value to silently recompute. |
| Adjustment factor | Action ID, effective/ex date, factor, cash-dividend policy, source and application version. Preserve both raw and adjusted series. |
| Quality report | Expected instruments and bars, missing/duplicate/zero-volume/outlier counts, comparison vendor, reconciliation status and explicit data gaps. |

## Validation and repairs

For every market day, reconcile the exchange's instrument list with bars and record suspended, halted, newly listed and delisted securities. Check `high ≥ max(open, close, low)` and `low ≤ min(open, close, high)` for ordinary bars, nonnegative volume and sensible currency units; exceptions may reflect source corrections or bad mapping. Compare raw close to official price on sampled dates. A split can make a large raw return valid; test action linkage before deleting it as an outlier. Re-pull recent dates after exchange revisions, version rather than overwrite observations, and quarantine contradictory sources. Use an official exchange calendar before flagging an absent weekend or holiday as missing data.

Liquidity calculations need an explicit coverage window and venue: `average daily traded value` and turnover ratio are coarse signals; effective spread and depth require quotes/order book; market impact needs trade and order context. A regional composite or vendor feed cannot be relabeled as a primary-exchange print. Market cap and enterprise value need the dated share count, debt/cash definitions and share-class treatment from folder 15.
