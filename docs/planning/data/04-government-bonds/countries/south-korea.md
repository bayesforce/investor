# South Korea — government bonds

Reviewed **19 December 2026**. Geography key **KOR**; current currency crosswalk **KRW**. Currency does not identify the legal bond issuer. This page records observed aggregate coverage and a path to the national issuer; it does not assert an exhaustive national bond list.

## 1. What the public aggregate sample returned

| Source and definition | Observed coverage |
| --- | --- |
| [World Bank QPSD central-government debt securities](https://api.worldbank.org/v2/country/KOR/indicator/DP.DOD.DLDS.CR.CG.CD?source=20&format=json&per_page=20000) · nominal USD, quarterly | 2011Q4–2024Q4; 14 non-null periods |
| [World Bank QPSD general-government debt securities](https://api.worldbank.org/v2/country/KOR/indicator/DP.DOD.DLDS.CR.GG.CD?source=20&format=json&per_page=20000) · nominal USD, quarterly | 2011Q4–2024Q4; 14 non-null periods |
| [BIS DSS central-government debt-security positions](https://data.bis.org/topics/DSS) · quarterly | 2018-Q1–2026-Q2; 1484 numeric rows across 44 dimension combinations |
| [BIS DSS central-government debt-security positions](https://data.bis.org/topics/DSS) · annual | 1997–2025; 134 numeric rows across 5 dimension combinations |

The BIS counts include multiple currency, maturity, valuation and other variants. Neither source identifies individual ISINs, auctions or projects. Missing observations can reflect reporting gaps. [Exact filter and request method](../coverage-and-method.md).

## 2. Find the national issue record

- Identify the **legal national treasury/debt management office** and its auction or placement agent. Search its borrowing plan, issue calendar, results, security terms/ISIN register, stock and redemption reports. The national issuer route has **not yet been independently validated** for this page.
- [Bank of Korea](https://www.bok.or.kr/eng/main/main.do) is the existing monetary-authority route; it may publish auctions as a fiscal agent or market statistics, but it is **not presumed to be the legal debt issuer**. Previous reachability check: HTTP 200 page; dataset payload not validated.
- The [IMF-registered national summary data page](https://kostat.go.kr/imfDsbbArcPage.es?mid=a20302010000&page_code=EIDN001) is a fiscal/debt statistics directory; a bond-by-bond register is not inferred from it.
- [ADB AsianBondsOnline](https://asianbondsonline.adb.org/index.php) is an additional regional route for local-currency government bond issuance, maturity, yield and investor indicators where this market is covered. Check each indicator’s dates and download terms.
- The [companion monetary/fiscal country file](../../02-monetary-fiscal-and-sovereign/south-korea.md) provides annual debt, fiscal and national-source context. Its homepage checks are not bond-data payload tests.

## 3. Complete this country’s bond inventory

1. Confirm whether the national government issues marketable bills/bonds, foreign-market sovereign bonds, nonmarketable savings securities or uses other financing; record negative findings with an official source rather than inferring them from missing QPSD data.
2. For each actual issue, collect ISIN/local code, issuer, currency, announcement, auction/syndication result, settlement, coupon, maturity, reopenings, outstanding face and redemption/buyback events.
3. Reconcile security-level face with the national debt report and the available QPSD/BIS aggregates after matching date, issuer tier and valuation.
4. Link borrowing to the fiscal plan and actual sources/uses of cash. Record a project claim only when a law, labelled-bond framework and allocation/outturn reports support it.
5. Add state/local securities as a separate issuer tier if the jurisdiction permits them; do not fold their obligations into the national security master.

[Source catalogue](../source-catalogue.md) · [Data model](../data-model.md) · [Purpose evidence](../use-of-proceeds-and-fiscal-tracing.md) · [Country index](README.md).
