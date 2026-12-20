# How to read trade and external-flow data

The same shipment can enter several datasets at different times and with different valuations. Choose the accounting question first, then the data series.

## 1. Goods crossing a customs border

Customs-based merchandise trade records a reported good, its classification and a trading partner. Monthly national releases and [UN Comtrade](https://comtrade.un.org/en/api-docs) can break this down by Harmonized System (HS) product and partner. Common measures are trade value, net weight and a product-specific quantity unit. Exports are generally valued **FOB**; imports often **CIF**, including freight and insurance. A partner can mean origin, consignment or final destination depending on the flow and source. Re-exports and transit must be identified before inferring domestic production or consumption. [CEPII BACI](https://www.cepii.fr/PDF_PUB/panorama/pa2022-02_en.pdf) reconciles reporters' bilateral HS6 values and expresses them on an FOB basis, so its estimates should not be mixed silently with raw customs totals.

The HS has versions. A six-digit international HS code is more comparable than a national 8–10-digit tariff line, but even HS6 definitions change between revisions. Store the **version and code together**; use explicit concordances and mark splits/merges. Keep value and physical quantity separate, because unit-value changes combine price, grade and composition shifts.

## 2. Output and external-income accounting

National-accounts exports/imports of **goods and services** are components of GDP. Balance of payments (BoP) instead records **resident–nonresident transactions** under an IMF manual such as BPM6. The [IMF BOP dataset](https://data.imf.org/Datasets/BOP) organizes the **current account** (goods, services, primary income, secondary income), **capital account** and **financial account**. Customs goods require adjustments for coverage, valuation and change of economic ownership; cross-border movement without ownership change is not necessarily a BoP goods transaction. A services export has no customs HS line. [HMRC's methodology](https://www.gov.uk/government/statistics/overseas-trade-statistics-methodologies/overseas-trade-in-goods-statistics-methodology-and-quality-report--3) explicitly notes UK customs-to-BoP adjustments.

Useful identities are `goods balance = goods credits − goods debits` and `current account = goods + services + primary income + secondary income balances`. Financial-account presentations and reserve-asset signs vary by publisher; preserve each publisher's accounting convention and validate the full published identity before deriving a “financing gap.” A trade deficit does **not** alone tell us that the country is losing reserves: services, income, remittances, investment and other financing also matter.

## 3. Tariffs and exposure

A customs tariff is an **importer–origin–product–date** rule, not a single country percentage. Distinguish MFN applied, preferential, bound commitment, tariff-rate quota, safeguard, anti-dumping/countervailing duty, specific or compound duty, exemption and tax outside the customs duty. Some rates have an ad-valorem equivalent that depends on unit value. [WITS/UNCTAD TRAINS](https://wits.worldbank.org/witsapiintro.aspx) supplies harmonized HS6 MFN and preferential histories; [WTO TTD](https://ttd.wto.org/en/api-docs/ttd-standard) supplies tariff actions and bound schedules. National tariff schedules and dated legal changes determine the operative line-level rule. Trade-weighted averages can underweight prohibitive tariffs because imports under those lines are already small.

For portfolio exposure, start with **reported bilateral product flows** and join to **importing-market tariff schedules** by HS version and effective date. Report the tariffed share, value at risk and concentration by importer/partner/product. Label this an *exposure estimate*: actual duties depend on product classification, origin proofs, quotas, exemptions, customs valuation and contracts. A broad tariff announcement is not the same as an applied duty collected on every shipment.

## 4. Cross-border financial and physical movement

FDI and portfolio **transactions** belong to the BoP financial account. [IMF DIP/CDIS](https://data.imf.org/en/Datasets/DIP) and [PIP/CPIS](https://data.imf.org/en/datasets/IMF.STA%3APIP) give bilateral **positions** (stocks), including immediate counterpart rather than always the ultimate investor. [BIS locational banking statistics](https://www.bis.org/statistics/locbankstatsguide/by_country.pdf) give cross-border bank positions and adjusted changes that approximate flows. A change in positions also reflects currency and price revaluation, write-offs and classification changes; do not label a raw difference a capital inflow.

Port calls, vessel paths and container/tonnage activity can be faster than customs releases. [IMF PortWatch](https://portwatch.imf.org/) provides daily maritime activity and modelled trade nowcasts. The sample is maritime and the country nowcast is an estimate; it cannot replace official all-mode trade, determine a product's final owner or prove an investment transaction.

## 5. Questions to keep attached to every observation

- **Who reports it?** Exporter, importer, customs authority, central bank or harmonizer; mirror statistics can disagree.
- **What exactly moves?** Physical goods, ownership, money, asset stock, vessel or a model estimate.
- **Which side and territory?** Reporter, partner, origin, destination, customs territory and residency may differ; India's current UN Comtrade reporter is `699`, the US is `842`, while their M49 codes are `356` and `840` ([UN code crosswalk](https://comtradewiki.azurewebsites.net/docs/reporter-country-codes-and-their-custom-areas/)).
- **When?** Trade period, effective tariff date, publication date, revision and retrieval date are different clocks.
- **How measured?** Currency, USD conversion, FOB/CIF, net/gross weight, HS version, seasonal adjustment, price basis, estimate/provisional/confidential flag.
- **Can Investor display or redistribute it?** A free analysis/download right is not automatically a commercial redistribution right; verify each license and subscription before shipping data in a product.
