# Cross-border capital, remittances and logistics

## Capital: transactions versus positions

| Dataset | Unit of observation | Frequency | Correct use |
| --- | --- | --- | --- |
| [IMF BOP](https://data.imf.org/Datasets/BOP) | Resident–nonresident **transactions**, by account/instrument | Quarterly/annual | Measure direct/portfolio/other-investment flows and reserve transactions. |
| [IMF DIP, formerly CDIS](https://data.imf.org/en/Datasets/DIP) | Bilateral inward/outward direct investment **position** by immediate counterparty | Annual | Map investor exposure; distinguish immediate from ultimate owner. |
| [IMF PIP, formerly CPIS](https://data.imf.org/en/datasets/IMF.STA%3APIP) | Bilateral portfolio **holdings** by security type and issuer economy | Annual/half-yearly | Map cross-border securities exposure; submission is voluntary. |
| [BIS LBS](https://www.bis.org/statistics/locbankstatsguide/by_country.pdf) | International bank claim/liability **position** and adjusted change | Quarterly | Map bank claims by residence and approximate underlying changes using BIS adjustments. |
| [World Bank WDI remittances](https://api.worldbank.org/v2/) | Country aggregate **received remittance flow** | Annual | Compare transfer dependence; not a bilateral corridor matrix. |
| [World Bank Remittance Prices](https://remittanceprices.worldbank.org/) | **Transfer cost** on selected corridors | Quarterly | Price/friction signal, never flow volume. |

The PIP and DIP positions change with transactions **and** valuation/other changes. A simple end-of-period difference is not a BoP flow. Portfolio and direct investment are different instruments; bank claims also have a reporting-bank residence and intragroup component. Store asset/liability side, counterparty basis, instrument, currency and any confidentiality suppression.

## Goods in transit: fast signals with a different denominator

[IMF PortWatch](https://portwatch.imf.org/) offers public daily port and maritime activity and monthly trade nowcasts. Port calls, vessel tonnage and estimated shipments can reveal disruption before customs releases. They do not see all land/air trade, final buyer or every transfer of ownership. Distinguish observed AIS event, aggregated port estimate and modelled country nowcast. If a vendor offers bill-of-lading or container records, evaluate [ImportGenius](https://w3.importgenius.com/pricing), [Descartes Datamyne](https://www.datamyne.com/our-product/datamyne-pricing/) or [Panjiva](https://www.spglobal.com/market-intelligence/en/solutions/panjiva-supply-chain-intelligence) only when shipper/consignee visibility matters; no shipment sample is a complete national merchandise account.

## What to build first

Start with country current account, goods/services balance, annual FDI/remittances and quarterly banking/portfolio/direct positions for exposed countries. Add bilateral product trade and PortWatch disruption separately. A good question is “Which external counterparty and product are a country exposed to?” The answer should show **which source reported trade**, **which source measured a financial position**, **what arrived most recently**, and **which gaps remain**.
