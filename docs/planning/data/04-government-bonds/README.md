# Government bonds: from issuance to repayment

Research snapshot: **19 December 2026**. This is folder 04 of the [Investor country-data plan](../README.md). It asks: **Who borrowed, under what instrument and terms, how much was raised, what happened to the liability, and what evidence links the borrowing to public spending?** The folder starts with national governments, then identifies state and local debt separately. It uses the same 199 country/economy roster as folders 01–03.

## Read in this order

1. [Bond-market primer](bond-market-primer.md): issuer types, issuance, re-openings, cash flows, early retirement, prices and risk.
2. [Data model and lifecycle](data-model.md): the exact records and keys needed to track one security from plan through auction, secondary trading and final redemption.
3. [Use of proceeds and fiscal tracing](use-of-proceeds-and-fiscal-tracing.md): what can be known about *why* a bond was issued and where its proceeds went.
4. [State and local debt](subnational-bonds.md): which other governments borrow, how their guarantees and spending purposes differ, and where to look.
5. [Free source catalogue](source-catalogue.md): international aggregates, official national issuer records, identifiers, market prices and documents.
6. [Access and price ladder](access-ladder.md): the public baseline, a published U.S. trade-data price, and the fields that need a commercial quote.
7. [Coverage and method](coverage-and-method.md): measured data and unresolved country-level checks.

The [country index](countries/README.md) links to all **199 country pages**. [India](countries/india.md), [United States](countries/united-states.md), [China](countries/china.md), [United Kingdom](countries/united-kingdom.md), [Japan](countries/japan.md) and [Brazil](countries/brazil.md) have detailed issuer and source maps. Other pages show measured aggregate coverage and the existing national monetary/fiscal source route. They do **not** claim a bond-by-bond national inventory was downloaded for every country.

## The central distinction

| Question | Appropriate evidence | What it does not prove |
| --- | --- | --- |
| How much government debt is outstanding? | [World Bank/IMF QPSD](https://www.worldbank.org/en/programs/debt-statistics/qpsd), [BIS DSS](https://data.bis.org/topics/DSS), national debt reports | Which individual bond caused the change, or which project received its cash |
| Which bonds exist and when were they issued? | Issuer auction notices/results, security master, debt-office register, depository/market records | Why the sovereign chose that exact bond or the final use of proceeds |
| What are the terms and current liability? | Final terms, ISIN/CUSIP/local code, reopening and outstanding-stock records, cash-flow schedule | A current tradeable price or complete holders list |
| Why borrow and where did money go? | Borrowing plan, budget/appropriation, financing statement, cash and spending accounts; for earmarked debt, framework and allocation/impact reports | A one-to-one project link for a normal general-fund bond |
| What is it worth today? | An identified trade, dealer quote, official evaluated price or yield curve, with timestamp and rights | The amount the government originally received or the remaining face value |

The measured public baseline in this pass found non-null World Bank QPSD **central-government debt-securities aggregates for 96/199** roster geographies and **general-government aggregates for 73/199**. A filtered BIS DSS bulk scan found central-government debt-security *position* observations for **49/199 quarterly** and **55/199 annual** geographies. These are different source definitions and vintages; the results are in [coverage evidence](evidence/). Missing aggregate rows do not mean a country has no bonds. Neither archive supplies a public global ISIN-level master. [Method](coverage-and-method.md).

## Practical scope

The core object is a **marketable debt security issued by a national treasury or legally equivalent sovereign issuer**: bills, notes, bonds, inflation-linked and floating-rate securities, and labelled green/sustainable/transition issues. Domestic and foreign-currency, local and international issuance are separate dimensions. Retail/nonmarketable savings instruments are recorded as a distinct class, because their transfer, price and redemption rules differ. Subnational bonds—India's State Government Securities/State Development Loans, U.S. municipal bonds, China's local-government bonds and comparable issues elsewhere—are a second issuer layer, not the national issuer's own debt.

The [folder 02 aggregate fiscal data](../02-monetary-fiscal-and-sovereign/README.md) remains the context for deficits, appropriations, debt stocks, interest costs and debt sustainability. Folder 04 resolves individual instruments and issuance events. A government guarantee, agency issue, central-bank bill, state-owned-enterprise bond or multilateral bond must keep its own legal issuer; it should not be relabelled sovereign merely because the public sector is involved.
