# Access and cost ladder for government-bond data

Reviewed **19 December 2026**. The most valuable **issuance and fiscal facts** are often free from the legal issuer. The main purchase decision arises when Investor needs a cross-market **bond master, history of every security, evaluated prices or trade/quote feeds** with product display rights. A yield curve or debt aggregate is not a substitute for those feeds. Native prices and billing periods below are authoritative; the INR illustration uses the [18 December 2026 FX conversion in the OHLCV study](../../ohlcv-data-sources.md#price-conversion), USD 1 ≈ ₹92.3141.

## ₹0: official and public data

| Source class | Granularity and freshness | Scope and practical payload | Use-right or data limit |
| --- | --- | --- | --- |
| National treasury/debt office calendars, auctions, terms and stock | Event-level auction/settlement; usually same day or per national release | Often all national issues through HTML/CSV/Excel/PDF; U.S. [FiscalData API](https://fiscaldata.treasury.gov/datasets/treasury-securities-auctions-data/treasury-securities-auctions-data) supports paged JSON, UK [DMO](https://www.dmo.gov.uk/data/) has report/XML routes, Japan [MOF](https://www.mof.go.jp/english/policy/jgbs/auction/past_auction_results/) provides Excel | No universal national API quota or machine-readable completeness; rights differ |
| [World Bank/IMF QPSD](https://www.worldbank.org/en/programs/debt-statistics/qpsd) and [BIS DSS](https://data.bis.org/topics/DSS) | Quarterly/annual aggregate positions and flows | QPSD API/bulk; BIS entire 64.4 MB compressed topic in measured sample, or 4,500 selected-series export | No ISIN-level rows; voluntary/restricted country coverage |
| Budget, borrowing plan, cash/financing and allocation reports | Annual plan plus monthly/quarterly outturn and special reports | Publisher PDF/Excel/API; match programme/document dates | General budget cannot prove use of a specific bond's cash |
| National evaluated prices and yield curves | Often daily EOD or benchmark tenors | [CCIL](https://www.ccilindia.com/mtm-prices), [DMO](https://www.dmo.gov.uk/data/), [U.S. Treasury par yields](https://home.treasury.gov/resource-center/data-chart-center/interest-rates) | Price method and public-display rights need checking; curves do not supply every bond price |
| [FINRA TRACE U.S. Treasury public view](https://www.finra.org/sites/default/files/2024-03/Regulatory_Notice_24-06.pdf) | Next-day, selected on-the-run nominal coupon transactions for nonprofessionals | Website view; [aggregate API](https://developer.finra.org/node/1171) gives market totals | Personal/noncommercial use; not an Investor product feed |
| [EMMA municipal disclosures](https://www.msrb.org/Official-Statements) | Issue-level official statements and ongoing filings; selected trade data | Search by state/issuer/CUSIP; free public website | State/local debt, not federal Treasuries; API/bulk rights separate |
| [OpenFIGI identifier mapping](https://www.openfigi.com/api/documentation) | Security-code crosswalk, not bond terms or prices | Keyless **25 requests/min, 10 jobs/request**; free key **25 requests/6 sec, 100 jobs/request** | [FIGIs are freely reusable](https://www.openfigi.com/docs/terms-of-service); match quality and underlying third-party identifier rights still matter; no outstanding-face or auction completeness |
| [ANNA ISIN Lookup](https://www.annaservice.com/isinlookup/displayLicense) | Registered individual ISIN/reference-data lookup | Up to **1,000 active records/day** export under cited agreement | Internal-use restrictions prevent treating it as a public product master |

## Published professional transaction-data prices

| Price, sorted by effective monthly cost | Product | Resolution, coverage and delay | Payload, billing and remaining check | Evidence |
| --- | --- | --- | --- | --- |
| **USD 2,000/calendar year** (≈ **₹15,385.68/month** equivalent), plus **USD 2,000 one-time setup** | FINRA Historic TRACE Treasury data set | U.S. Treasury transaction-level historical data, released about six months after the trade; current history and exact included security classes require confirmation | Annual prepayment and agreement; per-quarter historical files, not live. Verify present fees and redistribution rights before purchase | [FINRA regulatory notice](https://www.finra.org/sites/default/files/2024-03/Regulatory_Notice_24-06.pdf) |
| **USD 750/month** (≈ **₹69,235.58/month**) | FINRA Treasury End-of-Day TRACE Transaction File for professional subscribers | U.S. Treasury transaction-level file after trading day, subject to dataset coverage and reporting rules | One data-set subscription, file delivery and contract; use/display entitlements check | [FINRA 2026 delivery guide](https://www.finra.org/sites/default/files/2026-03/FINRA_Data_Delivery_User_Guide_version_18.0.pdf) |

The lower FINRA prices sometimes shown for **qualifying tax-exempt organizations** are not assumed applicable to Investor. These products are for trades; they do not replace Treasury's free official auction and fiscal records. Recheck the current FINRA schedule and contract before budgeting.

## Quote-based institutional layer

| Need | Candidate route | Contract question |
| --- | --- | --- |
| Global security master, new-issue feed, terms and corporate actions | Issuer/depository feeds, [LSEG](https://www.lseg.com/en/data-analytics), [Bloomberg](https://www.bloomberg.com/professional/products/data/), [ICE](https://www.ice.com/market-data), [Cbonds](https://cbonds.com/) | Which sovereigns, local markets, ISIN histories, reopening/redemption events and use-of-proceeds tags are actually delivered? |
| EOD evaluated pricing across thinly traded bonds | ICE/LSEG/Bloomberg, local CSD/clearing houses and exchanges | Model vs trade hierarchy, bid/ask vs midpoint, stale-price flags, historical revisions and per-ISIN pricing |
| Live executable quotes, depth or transaction tape | Venue and trading-platform contracts, regulated dissemination feed where one exists | Venue scope, delay, fair use, simultaneous users, public screen display, derived data and history retention |
| Portfolio analytics and yield curves | Licensed curves/index publishers and evaluated-price services | Currency conventions, curve methodology, index licence and calculation rights |

No reliable universal published list price covers all sovereigns, all ISINs, live quotes, full history and redistribution. Request a **sample for the exact six starter markets** before committing to an institutional vendor. Compare its delivered issue count and stock reconciliation with official sources; quote coverage and rights separately for sovereign, state/local, inflation-linked and labelled debt.
