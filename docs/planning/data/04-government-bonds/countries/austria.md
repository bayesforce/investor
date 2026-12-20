# Austria — government bonds

Reviewed **19 December 2026**. Geography key **AUT**; current currency crosswalk **EUR**. Currency does not identify the legal bond issuer. This page records observed aggregate coverage and a path to the national issuer; it does not assert an exhaustive national bond list.

## 1. What the public aggregate sample returned

| Source and definition | Observed coverage |
| --- | --- |
| [World Bank QPSD central-government debt securities](https://api.worldbank.org/v2/country/AUT/indicator/DP.DOD.DLDS.CR.CG.CD?source=20&format=json&per_page=20000) · nominal USD, quarterly | 2000Q1–2026Q2; 106 non-null periods |
| [World Bank QPSD general-government debt securities](https://api.worldbank.org/v2/country/AUT/indicator/DP.DOD.DLDS.CR.GG.CD?source=20&format=json&per_page=20000) · nominal USD, quarterly | 2000Q1–2026Q2; 106 non-null periods |
| [BIS DSS central-government debt-security positions](https://data.bis.org/topics/DSS) · quarterly | 1989-Q4–2026-Q2; 4920 numeric rows across 160 dimension combinations |
| [BIS DSS central-government debt-security positions](https://data.bis.org/topics/DSS) · annual | 1989–2025; 74 numeric rows across 2 dimension combinations |

The BIS counts include multiple currency, maturity, valuation and other variants. Neither source identifies individual ISINs, auctions or projects. Missing observations can reflect reporting gaps. [Exact filter and request method](../coverage-and-method.md).

## 2. Find the national issue record

- The [Austrian Federal Financing Agency](https://www.oebfa.at/en) is a named debt-office route from an [official debt-agency directory](https://www.dmo.gov.uk/help/useful-links/links/). Locate its current auction calendar, results, securities in issue, redemption schedule, stock report and annual borrowing strategy; specific datasets and limits remain untested here.
- [Central Bank of the Republic of Austria](https://www.oenb.at/en) is the existing monetary-authority route; it may publish auctions as a fiscal agent or market statistics, but it is **not presumed to be the legal debt issuer**. Previous reachability check: HTTP 200 page; dataset payload not validated.
- The [IMF-registered national summary data page](https://www.oenb.at/en/daten-und-forschung/individuelle-datenabfrage/sdds-plus/national-summary-data-page.html) is a fiscal/debt statistics directory; a bond-by-bond register is not inferred from it.
- [Eurostat government-finance data](https://ec.europa.eu/eurostat/web/government-finance-statistics) and [ECB securities-issues aggregates](https://www.ecb.europa.eu/stats/financial_markets_and_interest_rates/securities/html/index.en.html) add EU-comparable instrument/sector data. They do not replace the national auction and ISIN register.
- The [companion monetary/fiscal country file](../../02-monetary-fiscal-and-sovereign/austria.md) provides annual debt, fiscal and national-source context. Its homepage checks are not bond-data payload tests.
- Euro use does not make this country’s bonds a joint euro-area liability. Keep its national treasury separate from EU-level issuers and other euro-area treasuries.

## 3. Complete this country’s bond inventory

1. Confirm whether the national government issues marketable bills/bonds, foreign-market sovereign bonds, nonmarketable savings securities or uses other financing; record negative findings with an official source rather than inferring them from missing QPSD data.
2. For each actual issue, collect ISIN/local code, issuer, currency, announcement, auction/syndication result, settlement, coupon, maturity, reopenings, outstanding face and redemption/buyback events.
3. Reconcile security-level face with the national debt report and the available QPSD/BIS aggregates after matching date, issuer tier and valuation.
4. Link borrowing to the fiscal plan and actual sources/uses of cash. Record a project claim only when a law, labelled-bond framework and allocation/outturn reports support it.
5. Add state/local securities as a separate issuer tier if the jurisdiction permits them; do not fold their obligations into the national security master.

[Source catalogue](../source-catalogue.md) · [Data model](../data-model.md) · [Purpose evidence](../use-of-proceeds-and-fiscal-tracing.md) · [Country index](README.md).
