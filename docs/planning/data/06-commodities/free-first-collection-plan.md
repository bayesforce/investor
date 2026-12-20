# Free-first commodity collection sequence

## 1. Establish product identities and release evidence

Start with a small product registry: wheat US HRW/SRW, cotton lint, rice Thai 5%, maize, soybeans, Arabica/Robusta coffee, cocoa, sugar world, palm oil, Brent/WTI, gas, urea. Record source codes, units, region and whether each is a **physical benchmark, futures contract, quantity or forecast**. The [Pink Sheet inventory](evidence/world-bank-pink-sheet-nonmetal-coverage.csv) and [FAOSTAT extract](evidence/faostat-qcl-latest-selected-production.csv) give the first verifiable scope.

## 2. Collect free international history

1. Download the Pink Sheet monthly workbook on a release schedule. Store raw file, hash, retrieval time, workbook last-modified time and parsed series. Detect late revisions and a series that stopped updating rather than silently carrying its last value.
2. Download the FAOSTAT QCL bulk release. Extract product item/element codes, country codes, years, units, values and flags. Compare revised prior years with earlier vintages.
3. Add USDA PSD/WASDE for major grain/oilseed market-year balances and forecasts. Store each release vintage, country and marketing year. Add AMIS and specialist agencies where a product has better domain coverage.
4. Add UN Comtrade product trade with a versioned HS crosswalk; never substitute it for production or a cash price.
5. Add [FAO's Food Price Index](https://www.fao.org/worldfoodsituation/foodpricesindex) as a global group-level inflation signal, [USDA weekly Export Sales](https://apps.fas.usda.gov/opendatawebV2/) as commitments, and [CFTC positioning](https://www.cftc.gov/MarketReports/CommitmentsofTraders/index.htm) as an exchange-market participation signal. Keep all three separate from realized physical prices.

## 3. Add local markets in the six initial countries

| Country | First local route | Verification before scheduling |
| --- | --- | --- |
| India | AGMARKNET/OGD mandi exports; NCDEX/MCX contract and spot reports | Actual resource export/API, crop variety, mandi, unit, exchange contract activity and rules. |
| United States | USDA NASS/AMS, CME public settlement reports | API key, report selector, exchange EOD time, data reuse permission. |
| China | NBS production, DCE/ZCE daily market pages | Product code, Chinese-language fields, files, timezone and legal access. |
| United Kingdom | AHDB delivered wheat and futures pages | Location/basis, two-year export limit and underlying exchange rights. |
| Japan | MAFF output/market tables | Japanese product/grade definitions and download format. |
| Brazil | CONAB crop and price data, B3 public hub | Crop year/region, file retention and distribution rights. |

The [country index](countries/README.md) includes baseline production observations for all 199 roster geographies, so local routes can be extended in order of product importance.

## 4. Set a quality gate before any paid contract

For each desired series, write one test query and keep its returned instrument list, oldest/newest non-null point, exact interval, maximum records per response, release delay, correction behavior and a screenshot or text of relevant commercial rights. Compare at least two vendors against the same named contract and official settlement. Get an explicit right to **store and show** the data if Investor is a user-facing product. A broker account or personal-use plan is unsuitable for that purpose without additional permission.

## 5. Monitor operational gaps

Alert for missing monthly updates, new contract specifications, suspended contracts, source field changes and disagreement between national and international estimates. Preserve raw releases for audit. Do not manufacture observations by forward-filling historical prices or treating an absent country's product row as zero.
