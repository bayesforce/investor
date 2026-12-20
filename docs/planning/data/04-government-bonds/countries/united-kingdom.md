# United Kingdom — gilts, Treasury bills and green gilts

Reviewed **19 December 2026**. The UK Debt Management Office (DMO) issues and manages **gilts** and Treasury bills for central-government financing. Conventional and index-linked gilts need different cash-flow models. The DMO publishes a particularly useful public set of security, auction, issuance and redemption reports.

## 1. Observed international baseline

| Source | Result | Interpretation |
| --- | --- | --- |
| [QPSD central/general government securities](../evidence/world-bank-qpsd-country-coverage.csv) | Both **1995Q1–2026Q2**, 126 non-null quarters | Aggregate stock only |
| [BIS DSS central-government security positions](../evidence/bis-dss-country-coverage.csv) | Quarterly **1963-Q1–2026-Q2**, 2,490 filtered rows; annual **1995–2025**, 119 rows | Multiple variants, not bond count |

## 2. DMO public data trail

| Stage | Report/route | Useful fields | Limit |
| --- | --- | --- | --- |
| Financing and calendar | [DMO gilt and bill data catalogue](https://www.dmo.gov.uk/data/) and annual financing remit | Planned gross sales, tenor/mix, outright issuance calendar and revisions | Remit is a plan; budget changes can alter it |
| Auction and syndication | [Gilt Auction Results (D2.1A)](https://www.dmo.gov.uk/data/) and syndication results | Security, operation date, cash/nominal awarded, price, yield and cover | Join each sale to the existing gilt identifier |
| Security master and stock | [Gilts in Issue (D1A)](https://www.dmo.gov.uk/data/gilt-market/gilts-in-issue/), [Gilt Issuance History (D2.1E)](https://www.dmo.gov.uk/data/) | First issue, maturity, nominal outstanding, each issuance date/method/price; XML advertised | Reopened gilt is one bond with repeated issuance events |
| Redemption and cash flow | DMO future redemption and redeemed-gilt reports; index-linked cash-flow/index-ratio reports in [data catalogue](https://www.dmo.gov.uk/data/) | Redemption schedule, accrued inflation and realised redemption | RPI lag/indexation, calendar and nominal-vs-market-hands scope matter |
| Daily price | [DMO gilt purchase/sale service prices](https://dmo.gov.uk/data/pdfdatareport?reportCode=D10B) and historical yields | Business-day service price, about 14:00 publication on the named report | Service quote/evaluated measure is not every market trade or executable depth |

The [DMO definition of gross and net issuance](https://dmo.gov.uk/data/gilt-market/gross-and-net-issuance-data/) subtracts redeemed or bought-back gilts from gross supply to obtain net supply. Keep both measures. Inflation-linked gilts require cash flows using the specified index ratio, not just face and coupon.

## 3. Why borrowed

Read the **Treasury budget forecast**, DMO financing remit, gross/net sales and actual fiscal accounts to explain financing and refinancing. The ordinary gilt auction is not evidence for a named project.

For labelled debt, [DMO Green Gilts](https://www.dmo.gov.uk/responsibilities/green-gilts) publishes security-level operations and the UK Green Financing Framework. The [2026 allocation and impact report](https://www.gov.uk/government/publications/uk-government-green-financing-allocation-and-impact-report-2026) reconciles proceeds with eligible spending categories and reported outcomes. It also covers retail green savings bonds; distinguish those from tradeable gilts and record an **equivalent-proceeds** allocation separately from raw auction cash.

## 4. Immediate collection sequence

1. Download DMO gilts-in-issue and issuance-history XML/reports, using security identifiers to consolidate reopenings.
2. Add auction and syndication results, upcoming calendar, redemptions and index-linked factors.
3. Reconcile nominal outstanding and market-hands stock with DMO reports and the aggregate BIS/QPSD series.
4. Attach financing remit to the programme and green allocation/impact reports only to the labelled programme.

[Source catalogue](../source-catalogue.md) · [State/local issuer guide](../subnational-bonds.md) · [Data model](../data-model.md) · [Companion fiscal profile](../../02-monetary-fiscal-and-sovereign/united-kingdom.md).
