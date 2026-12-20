# How to read consumption data

There is no single global “consumer spending” feed. Official statistics observe different units: the **national economy**, a **sampled household**, a **retail establishment**, a **payment network**, or a **food supply balance**. Their totals are not interchangeable. Start with the decision you want to make, then choose the unit and cadence.

| Question | Best measure | Typical cadence | Main boundary |
| --- | --- | --- | --- |
| Is household demand lifting GDP? | Household final consumption expenditure (HFCE) or personal consumption expenditures (PCE), in current and real currency | Quarterly/annual; monthly PCE in the US | May include NPISHs, imputed rent, services and goods supplied on behalf of households. |
| What is the basket? | COICOP household spending by purpose; national PCE product tables | Annual/quarterly/monthly by country | Classification version and household versus NPISH/government boundaries. |
| Which people spend? | Household budget survey microdata or weighted tables by income, region, age, urban/rural and household type | Survey waves, sometimes years apart | Sample weights, recall period, in-kind consumption and under-reporting. |
| Is spending changing this month? | Retail sales and food-service sales, transaction/card panels | Monthly official; daily/weekly private | Retail omits many services; nominal sales rise with prices. Card share and merchant mix change. |
| Are diets changing? | FAOSTAT Food Balances, nutrition surveys and food purchase diaries | Annual international; survey waves | Food *supply* is not food eaten; waste, tourism, stock estimates and nonmarket food matter. |
| Is intent changing? | Search interest, site/app traffic, footfall, consumer confidence | Daily/monthly | These are proxies, not realized purchases. |

## Define the numerator before comparing it

**Household final consumption** is expenditure on goods and services used for direct satisfaction. The WDI series used here is explicitly **households plus nonprofit institutions serving households (NPISHs)**. It includes estimated/imputed items under national accounts. **Actual individual consumption (AIC)** adds individually consumed services paid by government or NPISHs; it is useful for living-standard comparisons but is not household cash outlay. Government collective consumption is separate. The [ICP methodology](https://www.worldbank.org/en/programs/icp/methodology) lays out these boundaries.

**Current-price consumption** is nominal. **Real/constant-price** or a chain-volume index removes price change using the publisher's deflator and base/chain method. **PPP consumption** adjusts cross-country price levels for a reference comparison; it is not a current FX-converted market size. A nominal increase can reflect inflation rather than more units purchased. For category share, divide matched current-price category spend by matched total spend from the *same source, period and boundary*.

**Survey spending** represents sampled households after weighting. A household budget survey may record food consumed from own production, gifts and in-kind benefits as well as market purchases. Monthly per-capita consumption expenditure (MPCE) in India, average weekly household spend in the UK and annual per-consumer-unit spending in the US use different denominators. Preserve survey design, household size, weights, recall windows, imputation and error measures.

## Categories and comparability

[COICOP 2018](https://unstats.un.org/unsd/classifications/unsdclassifications/COICOP_2018_-_pre-edited_white_cover_version_-_2018-12-26.pdf) classifies household consumption by purpose: food and non-alcoholic beverages; alcohol/tobacco; clothing; housing/utilities; furnishings; health; transport; information and communication; recreation; education; restaurants/accommodation; insurance/financial services; and other goods/services in the 2018 revision. Earlier [COICOP 1999](https://ec.europa.eu/eurostat/databrowser/product/view/tec00134) uses 12 divisions and different allocations. The downloaded [Eurostat 2018](evidence/eurostat-consumption-shares-coicop2018-latest.csv) and [1999](evidence/eurostat-consumption-shares-coicop1999-latest.csv) files remain separate. Do not splice their category shares across the break without a documented concordance and a break flag.

Retail activity uses seller industries or product groups, not COICOP household purpose. Grocery turnover can include purchases by nonresidents; a consumer's restaurant bill is a service and may be outside a goods-only retail index. E-commerce shares depend on whether the denominator is goods retail, all retail, goods plus services or all household consumption.

## Timing and derived measures

Every observation needs a **reference period** (when spending occurred), **release timestamp** (when the publisher revealed it), **retrieval timestamp**, **revision vintage**, frequency, currency/unit, seasonal adjustment and source. A survey fieldwork year is not its publication year. An index level of 110 from one country is not necessarily 10% more spending than an index level of 100 in another; base periods can differ.

Useful derived measures include year-on-year nominal and real category growth, category budget share, per-capita spend, urban–rural and income-group gaps, discretionary versus essential share, and household demand contribution to GDP. Derive them only from compatible observations. Payment volume, Google Trends interest and food availability can corroborate a demand hypothesis; none independently proves household consumption growth.
