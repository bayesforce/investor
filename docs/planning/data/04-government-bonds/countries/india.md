# India — Government of India securities and state debt

Reviewed **19 December 2026**. The **Government of India** is the central issuer. The [Reserve Bank of India](https://www.rbi.org.in/scripts/FS_PressRelease.aspx?fn=2757) is the debt manager/auction agent and publishes central and state auctions. Each state that issues a State Government Security/State Development Loan (SGS/SDL) is a separate subnational obligor. Do not combine SGS with Government of India dated stock, Treasury bills or a government-guaranteed agency issue.

## 1. Observed international baseline

| Source | Result for this snapshot | Interpretation |
| --- | --- | --- |
| [World Bank QPSD central/general debt securities](../evidence/world-bank-qpsd-country-coverage.csv) | Neither of the two sampled indicators returned a non-null India value | A QPSD reporting gap in these series, not absence of Indian government bonds |
| [BIS DSS central-government security positions](../evidence/bis-dss-country-coverage.csv) | Quarterly **1998-Q4–2026-Q2**, 1,658 numeric breakdown rows; annual **1995–2025**, 148 rows | Multiple dimension combinations, not 1,658 securities. Match valuation and issuer scope before using an aggregate |

## 2. Acquire the bond-level record

| Stage | Public primary route | Fields and frequency | Remaining check |
| --- | --- | --- | --- |
| Borrowing programme | [Union Budget](https://www.indiabudget.gov.in/), Department of Economic Affairs financing releases, [RBI press releases](https://www.rbi.org.in/scripts/FS_PressRelease.aspx?fn=2757) | Fiscal deficit/borrowing plan, half-year calendars, auction notification and switch/buyback notices | Version of each calendar, gross versus net borrowing and financing assumptions |
| Announcement and auction result | [RBI banker/debt-manager government-securities index](https://www.rbi.org.in/scripts/FS_PressRelease.aspx?fn=2757) | Government Stock and T-bill results, notified/accepted amounts, cut-off yield/price, bid demand, dated issue terms; public index shows 2026 notices | Extract actual security code/ISIN and all reissues; no stable bulk API quota verified |
| State issuance | [RBI SGS auction notices/results](https://rbi.org.in/scripts/FS_PressRelease.aspx?fn=2757) and [state finance statistics](https://www.rbi.org.in/Scripts/StateStatisticsFinances.aspx) | State name, tenor/reissue, amount, cutoff yield and price. A [2026 result](https://rbi.org.in/scripts/FS_PressRelease.aspx?fn=2757&prid=63910) lists Andhra Pradesh and Delhi securities separately | Track state-specific fiscal limits, liabilities and outturns, not one generic India SDL issuer |
| Outstanding and debt service | [RBI Public Debt Statistics](https://www.rbi.org.in/scripts/FS_PDS.aspx), [DBIE](https://data.rbi.org.in/) and security master/market watch | Stock, coupon/maturity and ownership reports by their publication frequency | Reconcile named ISINs with aggregate Centre/State debt; export/API availability per table |
| EOD price and market | [CCIL MTM](https://www.ccilindia.com/mtm-prices), [NDS-OM market-by-price](https://www.ccilindia.com/market-by-price), [RBI Retail Direct](https://rbiretaildirect.org.in/) | CCIL daily clean prices, with last qualifying trade preferred and model valuation for less-traded securities | Differentiate trade from evaluated price; contract needed for product display/bulk market data |

[CCIL's method](https://www.ccilindia.com/mtm-prices) explicitly falls back to a valuation model where a suitable trade is missing. A daily `MTM` row therefore cannot be labelled an executable bid or a completed trade. Reopenings and switches change face outstanding; preserve the original bond identity and the operation event.

## 3. Why the government borrowed

Normal central and state auction proceeds support general financing and debt management. Read the Union or relevant state **budget, revised estimate, actual accounts, debt statements and cash financing** before explaining the period's need; do not assign one ordinary G-Sec to a particular project. The [RBI's state-borrowing description](https://www.rbi.org.in/commonman/Upload/English/Content/PDFs/RIA160609.pdf) explains that the RBI consults states and the central government on SDL timing, tenor and amount.

For **Sovereign Green Bonds**, the [Government of India framework](https://dea.gov.in/files/policy_and_guidelines_document/FrameworkSovereignGreenBonds.pdf) defines eligible expenditures and reporting. Its [allocation report](https://dea.gov.in/index.php/other-reports/sovereign-green-bond-allocation-report-2023-24) and [impact report](https://dea.gov.in/files/other_reports_documents/Impact%20Report%2022-23%20Spread%20%2818-02-2026%29-Final.pdf) provide a stronger project/category trail. Record equivalent net proceeds, allocation period, remaining unallocated amount, expenditure and reported impact separately.

## 4. Immediate collection sequence

1. Compile RBI central G-Sec/T-bill and state SGS announcements, results, switches and buybacks by date; distinguish new issue from reopening.
2. Build terms and cash-flow records for each security; reconcile current face with RBI/DBIE debt stock.
3. Join fiscal-year gross issuance and redemption to Union/state budget and actual financing, preserving separate issuer tiers.
4. Add CCIL price observations with valuation method and rights; enrich only the green-bond subset with allocation/impact evidence.

[Source catalogue](../source-catalogue.md) · [State/local issuer guide](../subnational-bonds.md) · [Data model](../data-model.md) · [Companion fiscal profile](../../02-monetary-fiscal-and-sovereign/india.md).
