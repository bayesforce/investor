# Retail sales, services and online demand

Retail is a faster read on demand, but its boundary is the **seller or channel**, not every item consumed by resident households. A retail-sales **value** index is nominal. A **volume** index adjusts for prices. A posted month can be revised; store the original and revised release.

| Market | Free first route | What is available | Boundary and gap |
| --- | --- | --- | --- |
| US | [Census Advance Monthly Retail and Food Services](https://www.census.gov/retail/sales.html), [BEA PCE](https://www.bea.gov/data/consumer-spending/main) | Monthly retail/food-service sales by seller category, adjusted/unadjusted; PCE services and product detail | Advance seller survey excludes many services; nominal retail is not real PCE. Census [e-commerce statistics](https://www.census.gov/retail/index.html) need separate online/total definitions. |
| India | MoSPI PFCE and sector releases; [HCES](https://esankhyiki.mospi.gov.in/catalogue-main/catalogue?product=HCES) for structural mix | Quarterly/annual national household consumption; detailed survey wave | No verified single free national monthly all-retail index/API comparable to US Census. UPI/GST/vehicle data are partial proxies. |
| China | [NBS monthly retail](https://www.stats.gov.cn/sj/zxfbhjd/202612/t20261215_1966080.html) | Consumer-goods retail total, goods, catering, urban/rural, online goods/services and selected product groups | An above-designated-size breakdown is a subset. Online goods are within relevant retail totals, so do not sum them again. |
| UK | [ONS Retail Sales Index](https://www.ons.gov.uk/businessindustryandtrade/retailindustry/datasets/retailsales/current) | Monthly value and volume, adjusted/unadjusted, online share by broad seller group | Coverage is **Great Britain**, while Family Spending is UK. Retail excludes much non-retail service consumption. |
| Japan | [METI commerce statistics](https://www.meti.go.jp/english/statistics/), Statistics Bureau household purchases | Monthly commercial activity and survey-based family outlay | Trade survey industry classification differs from FIES purchase items. |
| Brazil | [IBGE PMC](https://www.ibge.gov.br/en/statistics/economic/trade/18159-monthly-survey-of-trade.html), [SIDRA](https://sidra.ibge.gov.br/) | Monthly nominal revenue and volume by retail activity/region | Basic and expanded retail differ; PMC does not measure all household services or informal trade. |

The downloaded [World Bank GEM retail extract](../evidence/world-bank-gem-retail-latest.csv) contains **28** mapped monthly seasonally adjusted index series. It provides a quick comparable *trend check* where available, but the index's numerical level should not be compared across countries. The archive was collected before the research snapshot; check the newest national release for current monitoring.

## Online, services and sector demand

Record the denominator when reporting “online share”: online goods divided by goods retail, internet sales divided by all retail, or online goods plus services divided by a larger consumption total. Those are different ratios. China NBS reports online goods and services separately; UK ONS reports internet sales in its retail population. A marketplace's gross merchandise value, a seller's recognized revenue and the payment network's settled value also differ through returns, shipping, marketplace fees and timing.

For sectors important to listed companies, add official unit/activity series alongside monetary spending: vehicle registrations, domestic travel nights, airline passengers, telecom usage, restaurant receipts, housing transactions and utility consumption. Each sector has its own regulator or industry publisher. Treat them as **demand indicators**, not automatically as household spending. Match each to the company's sales geography and fiscal calendar before drawing a revenue inference.

## Operational test

For each market choose one headline retail level, one real-volume measure and one category. Retrieve full history, observation dates and revision markers. Check whether a March estimate is released in April, whether prior months changed and whether the series switches base year or classification. Preserve the exchange/currency conversion *after* the original local-currency observation; never compare nominal national retail levels as though they were physical units.
