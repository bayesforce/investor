# Free-first collection sequence for Investor

## 1. A useful baseline without a market-data contract

1. In **Investor**, download the [World Bank monthly and annual Pink Sheet workbooks](https://www.worldbank.org/en/research/commodity-markets) after each scheduled publication. Keep workbook hash, update date, original series name/unit, every original month and revision. Map **gold, silver, copper, aluminium, zinc and iron ore** first; add lead, nickel, tin and platinum from the same file.
2. Obtain annual [USGS MCS CSV](https://www.sciencebase.gov/catalog/item/696a75d5d4be0228872d3bf8), [BGS country mineral series](https://www.bgs.ac.uk/mineralsuk/statistics/world-mineral-statistics/world-mineral-statistics-data-download/) and relevant national mining offices. Build separate mine, smelter/refinery, reserve and capacity measures with original units and estimation flags.
3. Add [UN Comtrade](https://uncomtrade.org/docs/subscriptions/) ore/concentrate/refined/scrap flows for the six priority countries. Preserve HS revision, reporting country, partner, re-export and unit; schedule only as fast as each country reports.
4. Add free official context: [World Gold Council reserves and demand](https://www.gold.org/goldhub/data/gold-reserves-by-country), [ICSG copper Factbook](https://icsg.org/copper-factbook/), [IAI aluminium production](https://international-aluminium.org/statistics-overview/), [worldsteel](https://worldsteel.org/data/) and [Silver Institute survey](https://www.silverinstitute.org/wp-content/uploads/2026/04/World-Silver-Survey-2026.pdf). Each answers a different flow or stock question.
5. For daily **research** views, inventory the exact public exchange reports: CME/COMEX, LME, MCX, SHFE/SGE, SGX, JPX and B3. Save terms and sample output/field definitions first. Do not ingest a personal-use page into a commercial feature until rights are established.

## 2. Decide which paid feed answers an actual product need

| Product requirement | First purchase/verification candidate | Acceptance test |
| --- | --- | --- |
| Long-history, one daily official LME metal benchmark | [$85 per contract/year/report historical file](https://www.lme.com/en/market-data/accessing-market-data/historical-data) | Match copper/aluminium/zinc dates, prompt, unit and revisions; confirm Investor display rights separately. |
| Daily official COMEX metals settlements delivered as files | [CME DataMine End of Market tiers](https://www.cmegroup.com/articles/faqs/access-to-cme-group-settlement-data-faq.html) | Confirm selected COMEX package, contract coverage, payload, time and external-use fee. |
| User-facing gold/silver live indicative quote | Cheapest [API ladder](price-ladder.md) with a written commercial-use licence | Sample XAU/XAG source/time, compare to named benchmark, test stale/failure days and screen rights. |
| Iron-ore physical assessment by grade/location | Quote from [Platts](https://www.spglobal.com/energy/en/pricing-benchmarks/assessments/metals/iron-ore-index-iodex-price-explained) and another PRA | Specify Fe %, impurities, CFR/FOB location, assessment time, historical methodology and redistribution. |
| Live futures ticks/order book | Exchange or authorized data vendor | Contract count, latency, tick/depth coverage, history, user count, derived-data and display rights. |

The free baseline supports macro analysis and many daily research comparisons. It does **not** promise subsecond prices or benchmark redistribution. Record the need and acceptance sample before buying a higher tier merely because its advertised quota is large.
