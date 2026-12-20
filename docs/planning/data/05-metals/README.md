# Metals: prices, markets, production and physical flows

Research snapshot: **19 December 2026**. This is folder 05 of the [Investor country-data plan](../README.md). It covers **gold, silver, copper, aluminium, zinc and iron ore** first, then extends the same model to lead, nickel, tin, platinum and other metals. The question is broader than “what is the metal price?”: **which physical grade and location, which contract and delivery date, what quantity was produced or stored, and what rights permit Investor to use the data?**

## Read in this order

1. [What a metals price means](metals-primer.md): spot/benchmark/assessment/futures, grades, units, locations, contract rolls and inventories.
2. [Source catalogue](source-catalogue.md): free international files, exchanges, specialist production/trade data, commercial routes and licensing.
3. [Access and price ladder](price-ladder.md): free baseline and ascending published prices, with the precise quota and payload where disclosed.
4. [Metal-by-metal routes](metals/README.md): the six first metals and the adjacent metals that share their sources.
5. [Country index](countries/README.md): 199 country/economy pages. India, the United States, China, the United Kingdom, Japan and Brazil have detailed local routes; the other pages show the selected USGS production rows actually observed.
6. [Data model](data-model.md), [free-first collection sequence](free-first-collection-plan.md) and [coverage/method](coverage-and-method.md).

## What is already measurable for free?

I downloaded the [World Bank Pink Sheet monthly workbook](https://www.worldbank.org/en/research/commodity-markets) and checked its raw cells. All six requested prices, plus lead, nickel, tin and platinum, have **803 non-null monthly observations from January 1960 through November 2026** in that workbook. They are **one monthly reference price per metal**, not one-minute bars, local retail quotes or every futures contract. The [measured series inventory](evidence/world-bank-pink-sheet-metal-coverage.csv) preserves names, units and dates.

I also downloaded the [2026 USGS Mineral Commodity Summaries CSV](https://www.sciencebase.gov/catalog/item/696a75d5d4be0228872d3bf8) and extracted **234 selected 2024–2025 production rows** across the six metals and their relevant stages. These are annual country data; USGS lists individual countries selectively and groups the rest as “Other countries”. See [evidence](evidence/usgs-mcs2026-selected-production.csv) and [method](coverage-and-method.md). The [BGS World Mineral Statistics archive/API](https://www.bgs.ac.uk/mineralsuk/statistics/world-mineral-statistics/world-mineral-statistics-data-download/) provides a separate longer country-production route.

The cheapest useful **daily exchange** routes differ by market: [CME](https://www.cmegroup.com/articles/faqs/access-to-cme-group-settlement-data-faq.html) displays metal-futures settlements after midnight CT; [MCX](https://classic.mcxindia.com/market-data/bhavcopy) publishes contract-wise bhavcopy; [SHFE](https://www.shfe.cn/eng/reports/index.html) reports daily contracts and weekly inventory; [SGX](https://www.sgx.com/research-education/derivatives) offers recent iron-ore futures files for personal/noncommercial use; and [LME](https://www.lme.com/en/market-data/accessing-market-data/historical-data) has current-year next-day reports. **A visible website figure is not automatically a bulk API or a licence for Investor to display it to users.**

## The decision boundary

For long-horizon research, start with World Bank prices, USGS/BGS production, official exchange EOD pages, central-bank gold reserves, trade flows and warehouse reports. Pay when the product needs **licensed historical daily curves, high-frequency candles, tick/order-book data, physical price assessments, broad API delivery, or commercial display/redistribution**. The [price ladder](price-ladder.md) separates data fees from exchange and benchmark entitlements.

Collection and scheduling code belongs in **Investor**. Database schema and migrations belong in **bayesforce-data**, following the [parent plan](../README.md). This folder records research and compact evidence, not a production ingestion pipeline.
