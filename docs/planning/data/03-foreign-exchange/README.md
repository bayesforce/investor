# Foreign exchange data for Investor

Research snapshot: **19 December 2026**. This is folder 03 in the [country-data plan](../README.md). It covers currency codes, exchange-rate observations, FX market quotations, histories and access costs for the same **199 countries and separately reported economies** as folders 01 and 02. The [OHLCV research](../../ohlcv-data-sources.md) supplies the comparison pattern: begin at ₹0, then move up the price ladder while spelling out frequency, publication lag, request allowances, maximum payload and use rights.

## Read in this order

1. [What the FX observations mean](fx-data-model.md) distinguishes an official fixing, daily reference rate, indicative midpoint, executable bid/ask, quote-derived bar, forward and effective exchange-rate index.
2. [Free-first collection plan](free-first-collection-plan.md) shows how to assemble the most useful historical, daily and high-resolution data at ₹0.
3. [Worldwide free and paid price ladder](price-ladder.md) compares sources by advertised subscription price. Every price point uses the same table columns. Check the original billing currency and annual prepayment.
4. [Source and acquisition catalogue](source-catalogue.md) describes official bulk archives, central-bank routes, brokers, independent APIs, institutional feeds and access rights.
5. [Coverage and method](coverage-and-method.md) says what was downloaded and counted. The country pages inherit this evidence rather than claiming every vendor pair was tested.

The six markets from the OHLCV study have [deeper country pages](countries/README.md): [India](countries/india.md), [United States](countries/united-states.md), [China](countries/china.md), [United Kingdom](countries/united-kingdom.md), [Japan](countries/japan.md) and [Brazil](countries/brazil.md). Their pages add the local official route and a compact price ladder for the main currency. Every other country page records the current currency crosswalk, measured BIS series and the free worldwide route. Follow the companion monetary/fiscal page for the national monetary authority.

## What the free layer can do

The strongest no-subscription combination is [BIS bilateral rates](https://data.bis.org/topics/XRU) for long USD-based history, [BIS effective rates](https://data.bis.org/topics/EER) for trade-weighted indices where covered, [ECB daily EUR reference rates](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html), national central-bank fixings, and [Frankfurter v2](https://frankfurter.dev/) for one-call cross-rate discovery and bulk daily history. Free intraday research can add [Massive's EOD-released minute bars](https://massive.com/pricing?product=currencies), [Twelve Data's rate-limited live forex API](https://twelvedata.com/pricing), and downloadable broker/quote archives. Their timestamps, market scope and data rights differ. See the [₹0 table](price-ladder.md#zero-subscription-cost) before using one as a substitute for another.

The downloaded BIS USD archive contained **192 reporting-area identifiers**, with **82 daily area series** and monthly/quarterly/annual history for 192. Of the 199 project geographies, **184 matched a BIS area**, including **80 with daily series**. The downloaded BIS effective-rate archive had **64 areas**. These are observed archive counts, not a guarantee of current or directly traded pairs. [Coverage evidence](evidence/bis-bilateral-series.csv) · [Method](coverage-and-method.md).

## Country index

The [coverage CSV](evidence/country-currency-coverage.csv) is the compact searchable index. It includes ISO 4217 currency codes, the actual BIS result, the presence of each currency in the sampled Frankfurter catalogue, and the country-page path. The 199 country pages are in [`countries/`](countries/). Use the companion files in folder 02 to locate each national central bank and public-statistics office.

## Boundary of this pass

Spot and reference FX rates, quoted bid/ask, price bars, forward points/rates, NDFs, FX volatility surfaces and FX turnover are relevant here. The latter three are inventoried where free data or licensed products are identifiable, but individual derivative contracts, full trade/order-book archives and venue-level entitlements need separate procurement and product design. Currency futures/options on exchanges belong in a later derivatives folder. Macroeconomic reserves and balance-of-payments totals remain in [folder 02](../02-monetary-fiscal-and-sovereign/README.md), while [government bond instruments](../04-government-bonds/README.md) are covered in folder 04.

An FX observation is not a country-exclusive security. Shared currencies, dollarization, pegs, multiple exchange rates and changes in legal currency make a one-country-to-one-pair assumption unsafe. [ISO 4217 current codes](https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html) and the provider's own pair inventory should be stored alongside every series.
