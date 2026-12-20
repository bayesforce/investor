# Japan — JGBs, Treasury Discount Bills and climate transition bonds

Reviewed **19 December 2026**. The Ministry of Finance (MOF) is the primary debt-management source for **Japanese Government Bonds (JGBs)** and Treasury Discount Bills. The Bank of Japan is involved in auction/settlement and later market operations; it is not the legal issuer of ordinary MOF JGBs.

## 1. Observed international baseline

| Source | Result | Interpretation |
| --- | --- | --- |
| [QPSD central-government debt securities](../evidence/world-bank-qpsd-country-coverage.csv) | **1997Q4–2026Q2**, 115 non-null quarters | Aggregate nominal USD stock |
| [QPSD general-government debt securities](../evidence/world-bank-qpsd-country-coverage.csv) | **2005Q1–2026Q2**, 86 non-null quarters | Different issuer perimeter from central government |
| [BIS DSS central-government positions](../evidence/bis-dss-country-coverage.csv) | Quarterly **2012-Q1–2026-Q2**, 2,824 filtered rows; annual **2012–2025**, 28 rows | Variant rows, not security count |

## 2. Primary data trail

| Stage | Free MOF source | What to record | Limit |
| --- | --- | --- | --- |
| Issuance programme | [MOF JGB portal](https://www.mof.go.jp/english/policy/jgbs/): annual plan, amendments and auction calendar | Fiscal-year planned amount by bond family and tenor, refunding/supplementary changes | Plan/approval is not a settled bond |
| Announcement and results | [Historical auction-result Excel](https://www.mof.go.jp/english/policy/jgbs/auction/past_auction_results/), with separate files for JGBs, T-bills and liquidity enhancement | Security, auction date, offered/allotted amount, price/yield, bids and type of auction | Excel exports are public; exact oldest date and field schema must be parsed before claiming completeness |
| Security terms and stock | MOF JGB detail and outstanding reports linked from [JGB portal](https://www.mof.go.jp/english/policy/jgbs/) | Original issue, reissue, coupon, maturity and outstanding face | Reopening and liquidity-enhancement operations can add to existing lines |
| Secondary pricing | National market/dealer/BOJ data and statistical yield curves | Trade vs quote vs curve, time, clean price, yield | Venue-level or comprehensive ISIN-level prices may require a licence |

T-bills have discount cash flows; fixed JGBs have coupons; inflation-linked JGBs need index factors. Keep programme calendar, each auction operation and each underlying security separate. MOF's [auction-history page](https://www.mof.go.jp/english/policy/jgbs/auction/past_auction_results/) is a strong public backfill route, but a complete ISIN inventory still needs a stock/terms reconciliation.

## 3. Why borrowed

MOF issuance plans sit alongside the budget, deficit and refinancing programme. An ordinary JGB auction does not disclose a unique recipient project. [Japan Climate Transition Bonds](https://www.mof.go.jp/english/policy/jgbs/topics/JapanClimateTransitionBonds/index.html) are a stronger exception: the MOF publishes the framework, potential allocation projects, auction schedule/results, allocation reports and impact reporting. Preserve the **issue fiscal year**, eligible category, planned/actual allocation, later revision and any independent review. Do not replace the financial debt-service record with the environmental claim.

## 4. Immediate collection sequence

1. Parse the MOF's three auction-result Excel histories, preserving Japanese/English document variants and publication dates.
2. Match auctions and liquidity-enhancement sales to a JGB/T-bill security master; project cash flows using instrument-specific conventions.
3. Reconcile face outstanding and scheduled redemptions with MOF debt reports and aggregate QPSD/BIS.
4. Add climate-transition framework and allocation/impact documents as dated evidence for the labelled subset.

[Source catalogue](../source-catalogue.md) · [State/local issuer guide](../subnational-bonds.md) · [Data model](../data-model.md) · [Companion fiscal profile](../../02-monetary-fiscal-and-sovereign/japan.md).
