# Tariffs and country/commodity exposure

## A tariff is a rule with a date and an origin

The usable observation is `(importing customs territory, originating country/eligibility, national tariff line, effective-from/to date, measure type, duty formula, legal source)`. MFN, preferential, temporary, safeguard, anti-dumping, countervailing, tariff-rate quota and exemption measures can overlap. A **bound** WTO rate is a ceiling commitment, not necessarily the applied rate. An HS6 average cannot price a specific national 8–10-digit line or prove that a trade agreement preference was claimed.

## Free layers

1. [WDI simple and weighted applied averages](../evidence/wdi-trade-external-tariffs-latest.csv) provide annual country context only. Trade-weighted rates depend on the import basket and may hide very high duties on goods that are barely imported.
2. [WITS/UNCTAD TRAINS](https://wits.worldbank.org/witsapiintro.aspx) exposes harmonized HS6 MFN and preferential tariff schedules. All products for one importer–partner–year can be requested as documented; validate tariff-year coverage, rate type and any AVE estimate.
3. [WTO TTD STANDARD](https://ttd.wto.org/en/api-docs/ttd-standard) supplies dated tariff actions, HS6 actions, bound CTS and availability lists, with **15/min, 150/hour, 2,500/month**. [WTO downloads](https://ttd.wto.org/en/download-api) offer other data with their own access terms. WTO PLUS's detailed IDB API is restricted to eligible organizations ([access note](https://ttd.wto.org/en/news-blog/accessing-ttd-data-through-the-new-ttd-api)).
4. Use the importing country's **current legal schedule** for an actual decision: [India CBIC](https://www.cbic.gov.in/entities/cbic-content-mst/MTEyMDY%3D), [US HTS/USITC](https://dataweb.usitc.gov/), [China GACC/MOF dated notices](https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251229_3980625.htm), [UK HMRC Tariff API](https://hub.trade-tariff.service.gov.uk/), [Japan Customs schedule](https://www.customs.go.jp/english/tariff/index.htm), [Brazil Receita NCM/TEC](https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/classificacao-fiscal-de-mercadorias/ncm). Record the exact publication and effective date.

## A defensible exposure calculation

For each importing market and product, join a prior-period **import value** to the tariff line or HS6 treatment and origin. Start with `potential duty change ≈ import customs value × change in ad-valorem rate`; report it as a scenario, not observed tax. For specific duties, use quantity and duty unit; for quotas, split in-quota/out-of-quota; for trade agreements, require origin eligibility and preference utilization. Re-run under alternate trade bases because the tariff itself can change sourcing and import volume. Aggregate by importer, exporter, HS chapter, sector and exposed company inputs, always retaining the underlying product and legal measure.

**Do not equate announced policy with realized exposure.** Exclusions, implementation delays, retaliation, routing through a third country, preferential origin and classification disputes can change the amount. Keep announced, in-force and expired measures separate.
