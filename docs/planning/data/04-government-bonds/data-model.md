# Bond-level data model and reconciliation

This is a planning schema. Implement collection and normalization in **Investor**; put database migrations and DB infrastructure in **bayesforce-data**, as the parent [data plan](../README.md) requires.

## 1. Separate entities that publishers often combine

| Entity | Stable identity and necessary fields | Why it exists |
| --- | --- | --- |
| Sovereign or subnational **issuer** | Legal name, jurisdiction, government tier, parent, treasury/debt-office role, guarantee, source IDs, name history | An authority that auctions a security can be an agent for a different legal obligor; state debt is not national debt |
| **Security** | ISIN, CUSIP/local code, issuer, currency, instrument family, original dated date, maturity, governing law, denomination, settlement system, callable/putable/restructuring terms | One tradable liability and its legal cash-flow rules; codes can change or be absent |
| **Tranche / reopening** | Security ID, operation ID, issue date, additional face, price, accrued interest, cash proceeds and status | A reopening increases an existing security's stock; one ISIN can have many auctions |
| **Issuance plan / calendar** | Publisher, plan version, intended tenor/amount/window, release date, replacement/amendment | Plans are forecasts; do not count them as issued debt |
| **Auction or syndication event** | Announcement, bid close, result and settlement timestamps; offered/awarded amounts, bid-to-cover, stop-out price/yield, allocation, dealer vs noncompetitive, fees | What actually occurred in the primary market |
| **Cash-flow rule and events** | Coupon dates/rate formula, index fixings, principal schedule, actual payment, missed/deferred payment, call, buyback, switch, exchange, default, restructuring | Project liability and verify realized repayment |
| **Outstanding balance snapshot** | As-of date, face, inflation-adjusted principal, market value, treasury-held amount, source and definition | Reconcile issuance and redemption without confusing face and value |
| **Secondary observation** | ISIN, timestamp/time zone, venue/contributor, trade/firm quote/indicative/evaluated flag, bid/ask, clean/dirty price, yield convention, size, currency, licence | An auction result is not a live price; an evaluated price is not a trade |
| **Holder/exposure aggregate** | As-of, holding sector, residency, custodian/settlement scope, face/market value, source | Holders are usually disclosed in aggregate; beneficial owners are not globally public |
| **Funding-purpose claim** | General budget, deficit, refinancing, cash buffer, legally dedicated purpose or labelled framework; cited document, claim time, certainty | Prevent a normal treasury issue from being falsely mapped to one project |
| **Allocation/outcome** | Programme/project ID, eligible category, committed, allocated, spent, disbursed, unallocated, period, audit/review and impact measure | A labelled issue may have traceable equivalent proceeds but allocation and delivered results are distinct |

Use **source-scoped IDs** in addition to standard identifiers. U.S. Treasuries commonly expose CUSIPs in [FiscalData auction records](https://fiscaldata.treasury.gov/datasets/treasury-securities-auctions-data/treasury-securities-auctions-data); the [UK DMO](https://www.dmo.gov.uk/data/) publishes gilt issue and auction records; [CFETS](https://www.chinamoney.com.cn/english/bdInfoMessage/?bondDefinedCode=adcji60015) can show both a Chinese bond code and ISIN. Do not derive issuer country solely from the first two ISIN letters: global/international issuance and numbering agency conventions can differ from residence.

For cross-provider matches, preserve the input identifier, identifier type, candidate security, match status and evidence. [OpenFIGI](https://www.openfigi.com/api/documentation) is a free mapping aid; it does not verify legal terms. [ANNA's free ISIN lookup](https://www.annaservice.com/isinlookup/displayLicense) has narrow internal-use terms, so do not assume its returned reference data can be republished in Investor.

## 2. Minimum schema for a source record

Store the **raw payload or document reference** alongside normalized rows. Every observation needs `source_url`, `publisher`, `retrieved_at`, `published_at` if given, `effective_at`/`as_of`, `source_record_id`, `source_revision`, `licence_or_terms`, and a parsing/version hash. For PDFs, keep the page/table/paragraph citation and extraction method. A changed auction result or budget document is a revision event, not a silent overwrite. Preserve the source language and translated text where applicable.

The security master must express currency redenomination, benchmark replacement, index/base-year changes, calendar conventions and legal amendments with effective dates. It should allow **many identifiers per security** and an explicit relationship between old and new issues after a switch or restructuring. A derived yield curve or synthetic cross-currency valuation is stored separately from the original publisher's facts.

## 3. Amounts that must reconcile

For a plain nominal instrument, the approximate face-value roll-forward is:

`closing face = opening face + newly settled face + reopened face − scheduled redemptions − buybacks/calls − face exchanged out ± documented adjustments`

This is **not** the government's net borrowing in cash. Cash proceeds depend on issue price, accrued interest, fees and settlement. An exchange can retire old face and create new face without the same cash effect as a sale. Inflation-linked principal, FX conversion and market-value changes belong in separate valuation columns. Compare the sum of security-level positions with the national debt-office stock report only after matching issuer tier, domestic/international scope, date, currency and face/market-value definition.

At the fiscal layer, `cash financing from debt` is one component of `cash sources − cash uses`. It does not by itself identify a project. Link the bond to a **financing programme**, then to budget appropriations and fiscal outturns, and only then to named projects where a legal/programmatic or labelled-bond allocation report actually makes that link. See the [evidence ladder](use-of-proceeds-and-fiscal-tracing.md#2-evidence-ladder-for-purpose-and-use-of-proceeds).

## 4. Analyses this model should support

- Upcoming auctions, issuance surprise versus plan, bid-to-cover and primary-market demand by tenor/issuer.
- Outstanding debt and maturity wall by currency, tenor, coupon type, creditor residence and domestic/international market.
- Coupon and principal payment calendars, refinancing risk and interest-cost exposure to rates, inflation and FX.
- State/local versus national debt, guarantees, agency obligations and cross-tier obligations without double counting.
- Sovereign yield curves and spreads, with a clear distinction between observed security prices and curve interpolation.
- Financing-plan versus budget-outturn reconciliation, and labelled-bond allocation/impact tracking.
- Vintage-aware alerts when auctions, terms, allocation reports or debt statistics are revised.

Do not build a universal bond-pricing function before collecting issuer-specific conventions and security terms. A zero-coupon bill, inflation-linked bond, callable retail instrument and local-currency floating-rate note need different cash-flow logic.
