# Free-first collection plan

## Stage 1: international baseline for the 199-country roster

1. Maintain the geography crosswalk (ISO3, M49, Comtrade customs area, WTO/WITS codes and national territories). Validate old and current codes; India `699` and US `842` are immediate test cases.
2. Ingest WDI annual goods totals, goods/services exports, current account, FDI inflows, remittances and tariff averages. The [sample extract](evidence/wdi-trade-external-tariffs-latest.csv) proves availability and last nonblank year, not current precision.
3. Query UN Comtrade availability, then use the registered free API for reporter–partner–HS6 monthly/annual goods by batches that fit **100,000 rows/call**, **500 calls/day**, **1/sec**. The keyless HS2 sample is only a connector check. Download CEPII BACI separately for annual, reconciled bilateral history.
4. Collect IMF BOP and, where available, DIP/PIP plus BIS LBS. Add OECD–WTO BaTIS for annual bilateral services and OECD TiVA for structural value-added exposure. Preserve reported versus estimated services and position versus transaction semantics.
5. Collect WITS/UNCTAD tariff schedules and WTO TTD STANDARD tariff actions. Do not present a WDI average as a shipment duty.

## Stage 2: six national markets

| Country | Goods first | External account first | Dated tariff first |
| --- | --- | --- | --- |
| India | DGCI&S monthly HS8/partner | RBI DBIE quarterly BoP | CBIC schedule plus effective notices |
| US | Census/USITC monthly HTS10/partner | BEA ITA and IIP | USITC HTS and duty programs |
| China | GACC public trade statistics | SAFE quarterly BoP | GACC tariff query/MOF dated measures |
| UK | HMRC UK Trade Info API CN8 | ONS quarterly BoP | HMRC Trade Tariff API |
| Japan | MOF/Japan Customs monthly | BoJ monthly BoP | Japan Customs dated schedule |
| Brazil | MDIC Comex Stat open CSV NCM8 | BCB monthly external accounts | Receita NCM/TEC and exceptions |

For each, record exact release date, last period, HS version, product count, partner count, units, source license and any disclosure suppression. Confirm a full downloadable payload and its rate limit before treating a portal homepage as a working ingestion route. National official monthly releases should take precedence for timely domestic tracking; international datasets support comparison and gaps.

## Stage 3: cross-border risk views

Calculate import/export concentration by partner and HS product; compare same-source time series and unit values. Add an **external-financing panel** (goods, services, income, current account, financial account, reserves) and a **tariff scenario panel** (dated measure × imports × origin). Use IMF PortWatch as a separately labeled early disruption signal. Preserve estimates and assumptions in the result.

## When to pay

- **Comtrade Premium Individual** when the free registered quota or lack of bulk/async demonstrably blocks a useful workload, and only for internal analysis under the published plan.
- **For-profit institutional/redistribution rights** when Investor intends to embed or serve Comtrade-derived records to customers; obtain written terms before publication.
- **Shipment/company intelligence** only when specific cargo, shipper or consignee visibility changes an investment decision. A bill of lading product does not improve BoP or official HS aggregate accounting.

Read the [ascending price ladder](price-ladder.md) for verified list prices and quotas. Collection/scheduling code goes in Investor; data-model migrations go in bayesforce-data.
