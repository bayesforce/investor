# Coverage, measurement and limits

Research snapshot: **19 December 2026**. Source pages and tariffs change; revisit them before an implementation or purchase decision. “Measured” below means a file was downloaded and parsed, not merely discovered on a webpage.

## Files actually downloaded and parsed

| Source file | What was checked | Result and evidence |
| --- | --- | --- |
| [World Bank Pink Sheet monthly XLSX](https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/related/CMO-Historical-Data-Monthly.xlsx) | Header, units and every nonblank monthly price cell; last-modified **2 Dec 2026** | [61 nonmetal series](evidence/world-bank-pink-sheet-nonmetal-coverage.csv): 57 through Nov 2026. Barley and sorghum end Aug 2020; Mexican shrimp ends Oct 2023; US tobacco import unit value ends Sep 2026. |
| [FAOSTAT QCL normalized ZIP](https://bulks-faostat.fao.org/production/Production_Crops_Livestock_E_All_Data_(Normalized).zip) | Production element, 15 source product labels, each area’s latest nonblank 2022–2024 row, flags | [1,990 rows](evidence/faostat-qcl-latest-selected-production.csv), including source aggregates; 1,787 have 2024, 199 have 2023 and four have 2022. [2024-only extract](evidence/faostat-qcl-2024-selected-production.csv) is retained for reproducibility. |
| [Country pages](countries/README.md) | Match existing 199-economy roster to FAOSTAT area names | **1,537 selected production rows** mapped to 199 pages; **191** pages have at least one row. Eight pages have no matching row in this 15-product sample. |

The QCL ZIP inspected was 33.9 MB compressed and its normalized CSV about 545 MB (4,209,110 data rows). The downloaded file's server modification date was 31 December 2025; this does not imply that its observations run through 2025. The data selected here end in 2024 for most products. FAOSTAT flags (`A`, `E`, `I`, `X`) and notes are carried into the extract; these distinguish official, estimated, imputed and external values. We did not extrapolate gaps.

## Documented routes, not authenticated payload tests

USDA, national agencies, exchange pages, brokers, paid APIs, specialist bodies and assessor products are described from their published documentation. We did **not** run authenticated production payload tests for every route, sample every commodity symbol, verify all source licences with counsel, or obtain institutional quotes. An endpoint's advertised interval does not establish that a specific wheat or cotton series exists at that interval. A public webpage does not establish a supported bulk API.

Price quotations in the [ladder](price-ladder.md) reflect publisher pages where available. Some are annual products expressed as monthly equivalents only to sort brackets. Institutional direct feeds and redistribution arrangements need a vendor quote; a terminal's per-user fee is not an all-in company licence.

## Interpretation checks

- **Reference price versus cash price:** Pink Sheet's cotton A Index and wheat US HRW are international benchmarks. They do not indicate every Indian mandi, Chinese port or Brazilian region.
- **Production versus price:** FAOSTAT rows are tonnes of physical output. Their latest year is product/country specific. A missing row is unknown, not zero.
- **Forecast versus realized data:** USDA balances and WASDE estimates can be revised and use marketing years. Retain release vintage.
- **Contract restrictions:** NCDEX wheat futures/options are currently documented as suspended until **31 March 2027**; NCDEX spot wheat remains a separate observation. CME's December 2026 public display policy changes delay and logged-in access, which should be rechecked when collecting.
- **Rights:** Public data, personal brokerage API, internal-use subscription and commercial product redistribution are distinct. Record the signed entitlement before scheduling a feed for Investor users.

## Source references for key limits

[CME December 2026 website policy](https://www.cmegroup.com/articles/2026/update-to-our-market-data-online-access-policy.hideRightRail.hideHeader.hideSubnav.hideFooter.hideAddThisExt.html) · [API Ninjas endpoint](https://api-ninjas.com/api/commodityprice) and [pricing](https://api-ninjas.com/pricing) · [IGC services and prices](https://www.igc.int/en/public-site/publications.aspx) · [USDA NASS API](https://quickstats.nass.usda.gov/api) · [USDA AMS FAQ](https://mymarketnews.ams.usda.gov/faqs/what-my-market-news-account-and-what-are-benefits) · [FAOSTAT catalogue licence](https://data.fao.org/catalog/iso/d24a448b-3b62-4c09-8c1d-4a39bb599876).
