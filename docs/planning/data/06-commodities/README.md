# Commodities: crops, fibres, food, energy and physical markets

Research snapshot: **19 December 2026**. This is folder 06 of the [Investor country-data plan](../README.md). It extends the metals work to wheat, cotton, rice, maize, soybeans, coffee, cocoa, sugar, palm oil, livestock, rubber, timber, oil, gas, coal and fertilizers. The central question is **what was produced, traded, stored or priced, for which product and place, when, and with what rights to reuse the observation?**

For detailed oil and gas supply, refinery runs and output, electricity generation and power markets, see [folder 07 Energy](../07-energy/README.md). This folder retains cross-commodity price comparisons.

## Read in this order

1. [Commodity primer](commodity-primer.md) explains price types, grades, units, crop years, futures and the difference between a reference price and local cash price.
2. [Source catalogue](source-catalogue.md) maps international datasets, national agencies, exchanges, brokers and commercial providers.
3. [Price ladder](price-ladder.md) starts at zero and moves through published subscription prices, including frequency, quotas, payload and rights.
4. [Commodity guides](commodities/README.md) give product-specific routes, beginning with wheat and cotton.
5. [Country index](countries/README.md) has **199 country/economy pages**. India, the US, China, the UK, Japan and Brazil include national and exchange routes; every page states its measured FAOSTAT rows or a genuine coverage gap.
6. [Data model](data-model.md), [free-first collection plan](free-first-collection-plan.md), and [coverage and method](coverage-and-method.md) define how to build on this research.

## What is actually available at zero price?

The downloaded [World Bank Pink Sheet monthly workbook](https://www.worldbank.org/en/research/commodity-markets) yielded **61 nonmetal price series** in the [measured inventory](evidence/world-bank-pink-sheet-nonmetal-coverage.csv); **57 reach November 2026** and four end earlier. These are monthly reference prices for specified benchmarks. Wheat, cotton, maize, rice, soybeans, coffee, cocoa, sugar, palm oil and energy products are represented, but this file does **not** provide daily bars, every grade, every country or each futures expiry.

The downloaded [FAOSTAT crops and livestock bulk file](https://www.fao.org/faostat/en/#data/QCL) yielded [1,990 latest nonblank production rows](evidence/faostat-qcl-latest-selected-production.csv) for **15 selected products** across named areas and aggregates, with observed years **2022–2024**. The country roster maps **1,537** of those rows to 199 pages. Production is an annual physical quantity, not a price. The FAOSTAT flag identifies official, estimated, imputed or external-source values. Some products, such as ginned cotton and palm oil, last appear in 2023 in this downloaded release.

More current official routes include [USDA PSD](https://apps.fas.usda.gov/opendataweb/home) supply/use balances and forecasts, [USDA Quick Stats](https://quickstats.nass.usda.gov/api) for US production, national market/mandi reports, [NCDEX](https://ncdex.com/index.php/markets/bhavcopy) and [CME](https://www.cmegroup.com/articles/2026/update-to-our-market-data-online-access-policy.hideRightRail.hideHeader.hideSubnav.hideFooter.hideAddThisExt.html) public exchange pages. Each has a different product, frequency, delay and reuse regime. A free page is not necessarily an automated API or a commercial-display licence.

## The practical scope

Build a free research baseline from international reference prices, production, supply/use, trade, national wholesale prices and exchange-published settlements. A paid market-data contract becomes relevant for reliable historical daily contract curves, intraday candles, tick/order-book data, commercial redistribution and specialist physical assessments. The price of an API subscription alone may not grant exchange or benchmark rights.

Collection, normalization and scheduling code belongs in **Investor**. Database schema, migrations and database infrastructure belong in **bayesforce-data**. This folder contains planning documents and compact research evidence.
