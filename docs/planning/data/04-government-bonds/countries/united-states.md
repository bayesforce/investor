# United States — federal Treasuries and state/local municipal debt

Reviewed **19 December 2026**. Federal **Treasury bills, notes, bonds, TIPS and floating-rate notes** are obligations of the United States Treasury. States, cities and other municipal issuers have separate obligations, terms and disclosures; [EMMA](https://www.msrb.org/Transparency-and-Technology/About-EMMA) is the free municipal discovery route.

## 1. Observed international baseline

| Source | Result | Interpretation |
| --- | --- | --- |
| [QPSD central and general debt securities](../evidence/world-bank-qpsd-country-coverage.csv) | Both **1995Q1–2026Q2**, 126 non-null quarters each | Aggregate debt-securities stock, not auction count or proceeds |
| [BIS DSS central-government securities](../evidence/bis-dss-country-coverage.csv) | Quarterly **1952-Q1–2026-Q2**, 1,788 filtered rows; annual **1952–2025**, 210 rows | Several valuations/breakdowns; inspect definition before comparing with FiscalData |

## 2. Acquire each federal security

| Stage | Free official route | What to take | Caveat |
| --- | --- | --- | --- |
| Borrowing plan | [Treasury quarterly refunding](https://home.treasury.gov/policy-issues/financing-the-government/quarterly-refunding) and [TreasuryDirect auction schedule](https://www.treasurydirect.gov/auctions/announcements-data-results/) | Borrowing estimate, intended bill/coupon sizes and schedule version | Forecast/plan; not final cash received |
| Auction announcement and result | [FiscalData Treasury Securities Auctions API](https://fiscaldata.treasury.gov/datasets/treasury-securities-auctions-data/treasury-securities-auctions-data), [TreasuryDirect press releases](https://www.treasurydirect.gov/auctions/announcements-data-results/announcement-results-press-releases/) | CUSIP, security type, auction/issue/maturity dates, amount, coupon, stop-out yield/price, bid-to-cover, accepted classes, reopening | An open API query returned a **1979** historical record. The updated API table begins Oct 2026 with older backfill pending; retain versioned endpoints. [Transition note](https://fiscaldata.treasury.gov/featured-content/treasury-auctions-data-updates-enhancements/). |
| Debt stock, cash and payments | [FiscalData](https://fiscaldata.treasury.gov/), [Treasury marketable securities](https://home.treasury.gov/policy-issues/financing-the-government/treasury-marketable-and-non-marketable-securities) | Public debt transactions, outstanding amounts, Daily Treasury Statement and payment data | Match CUSIP/date/stock definition; some new fields are not fully backfilled |
| Buybacks and early retirement | [TreasuryDirect buyback FAQ](https://treasurydirect.gov/help-center/faqs/buyback-faqs/) and Treasury operations | CUSIP, operation, repurchased par and settlement | Treasury can redeem unmatured securities through a buyback; do not treat stated maturity as an immutable stock path |
| Secondary prices/trades | [Treasury par yield curves](https://home.treasury.gov/resource-center/data-chart-center/interest-rates), [FINRA Treasury aggregate API](https://developer.finra.org/node/1171) and [TRACE data terms](https://www.finra.org/sites/default/files/2024-03/Regulatory_Notice_24-06.pdf) | Curve tenor, transaction category, timestamps, trade size and source | Curve ≠ every CUSIP price; next-day public TRACE view has nonprofessional/noncommercial limits. Professional transaction files are paid. |

The [FiscalData API](https://fiscaldata.treasury.gov/api-documentation/) is free, keyless and permits commercial reuse of its own data. This does not confer rights to FINRA trade files or third-party prices. Use pagination and the dataset's actual data dictionary rather than assuming every named field is present in all vintages.

## 3. Purpose and issuer tier

Federal auction proceeds are part of **general government financing**. The refunding statement, federal budget and [FiscalData cash/debt statements](https://fiscaldata.treasury.gov/) can explain deficit, maturity refinancing and cash needs; they do not tell which individual note paid for which federal programme. A buyback reduces outstanding par before maturity and must be included in the roll-forward.

For **state and local** issues, [EMMA official statements](https://www.msrb.org/Official-Statements) often identify bond purpose, pledged repayment source, covenants and optional redemption terms. [EMMA continuing disclosures](https://www.msrb.org/Continuing-Disclosure) can update financial and event information. These documents may support a project-specific claim, but the state/city legal issuer, revenue pledge, tax status and CUSIP must be tracked separately from federal Treasury securities.

## 4. Immediate collection sequence

1. Backfill Treasury auctions from the older FiscalData endpoint and cross-check the version-2 fields from Oct 2026 onward; group reopenings under the same CUSIP.
2. Join stock and buyback/redemption events, then reconcile with federal debt reports.
3. Attach borrowing/refunding context at the programme period; attach EMMA purpose only to the matching municipal legal issuer/security.
4. Add yield curves and TRACE observations as separate price products with entitlement flags.

[Source catalogue](../source-catalogue.md) · [State/local issuer guide](../subnational-bonds.md) · [Data model](../data-model.md) · [Companion fiscal profile](../../02-monetary-fiscal-and-sovereign/united-states.md).
