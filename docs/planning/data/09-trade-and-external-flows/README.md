# Trade, external accounts, tariffs and cross-border flows

Research snapshot: **19 December 2026**. This is folder 09 of the [Investor country-data plan](../README.md). It asks what each country **buys and sells across borders**, who its counterparties are, how the external accounts are financed, which import duties apply, and which physical or financial flows may change before the official statistics arrive.

## Read in this order

1. [Primer](trade-and-external-primer.md) separates customs declarations, national accounts, balance-of-payments transactions, investment positions and shipping proxies.
2. [Source catalogue](source-catalogue.md) gives international and national routes, access, granularity and known limits.
3. [Price ladder](price-ladder.md) sorts the verifiable free and published-price options; contract-only products appear separately.
4. Subject guides cover [merchandise trade](subjects/merchandise-trade.md), [balance of payments](subjects/balance-of-payments.md), [tariffs and exposure](subjects/tariffs-and-exposure.md), and [financial and physical cross-border flows](subjects/cross-border-flows.md).
5. [Country index](countries/README.md) links 199 measured country/economy routes. The six starting markets have specific national sources.
6. [Coverage and method](coverage-and-method.md), [data model](data-model.md) and [free-first collection plan](free-first-collection-plan.md) turn the research into collection choices.

## What can be obtained free

| Question | Strong free route | Usual timing | Important limit |
| --- | --- | --- | --- |
| Which country trades a product with which partner? | [UN Comtrade](https://comtrade.un.org/en/api-docs), [CEPII BACI](https://www.economie-internationale.fr/CEPII/fr/bdd_modele/bdd_modele_item.asp?id=37), national customs offices | Monthly where reported; BACI annual | Comtrade's keyless preview is 500 rows. A free registered key permits 100,000 rows/call and 500 calls/day. BACI is reconciled history, not a live release. |
| Does the country earn or spend foreign exchange? | [IMF BOP](https://data.imf.org/Datasets/BOP), central banks, WDI | Quarterly/annual internationally; some national series monthly | BoP goods differ from customs goods. Current account, financial account and reserves need sign/definition care. |
| Which partner buys a country's services? | [OECD–WTO BaTIS](https://www.wto.org/english/res_e/statis_e/gstdh_batis_e.htm) | Annual, 26 EBOPS service categories | Many bilateral cells are reconciled estimates; keep those flags. |
| What tariff might a product face? | [WTO TTD](https://ttd.wto.org/en/api-docs/ttd-standard), [WITS/UNCTAD TRAINS](https://wits.worldbank.org/witsapiintro.aspx), national tariff schedules | Annual schedule plus dated changes | Average tariffs do not price a particular shipment. Origin, classification, preference, quota and effective date matter. |
| Where are foreign assets and liabilities concentrated? | [IMF DIP/CDIS](https://data.imf.org/en/Datasets/DIP), [PIP/CPIS](https://data.imf.org/en/datasets/IMF.STA%3APIP), [BIS LBS](https://www.bis.org/statistics/locbankstatsguide/by_country.pdf) | Annual/half-yearly/quarterly | Bilateral positions are stocks; their simple change is not a transaction flow. |
| Is shipping or trade disruption changing now? | [IMF PortWatch](https://portwatch.imf.org/) | Daily activity and monthly nowcasts | Vessel observations and modelled trade are proxies, not customs declarations. |

The [measured WDI extract](evidence/wdi-trade-external-tariffs-latest.csv) records latest nonblank annual trade, current-account, FDI, remittance and headline tariff values for the roster. The [six-market Comtrade extract](evidence/comtrade-six-market-hs2-2024.csv) is a **2024, annual, world-partner, HS2 preview sample**, not a full bilateral trade database. Its purpose is to prove the source query, country-code mapping and payload; operational collection should use the registered API or official bulk routes.

Folder [01](../01-real-economy-and-demographics/README.md) includes aggregate trade in GDP and folder [02](../02-monetary-fiscal-and-sovereign/README.md) includes external financing and policy. This folder follows **product, partner, external-account and tariff detail**. Folder [03](../03-foreign-exchange/README.md) covers currency prices, folder [04](../04-government-bonds/README.md) covers sovereign securities, and folders [05–07](../05-metals/README.md) cover physical commodity and energy markets. Collection and scheduling code belongs in **Investor**; database schema and migrations belong in **bayesforce-data**.
