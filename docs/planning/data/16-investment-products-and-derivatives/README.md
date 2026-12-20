# 16. Investment products, portfolios and derivatives

Research snapshot: **19 December 2026**. This folder asks who owns a security through a fund or investment vehicle, how that vehicle is priced and managed, which benchmark it follows, and what listed derivatives reveal about risk transfer and positioning. It connects [equity prices](../13-equity-market-data/README.md), [issuer identity and actions](../14-entity-and-corporate-finance/README.md), [company economics](../15-company-fundamentals-and-business-graph/README.md), [bonds](../04-government-bonds/README.md), [FX](../03-foreign-exchange/README.md) and [commodities](../06-commodities/README.md).

## What to read

| Document | Question |
| --- | --- |
| [Funds, ETFs and holdings](funds-etfs-and-holdings.md) | What is the vehicle's NAV, portfolio, manager, mandate, flow and observable change in ownership? |
| [Indices and rebalancing](indices-and-rebalancing.md) | What precisely does a benchmark represent, when did its rules or constituents change, and which funds follow it? |
| [Derivatives and positioning](derivatives-and-positioning.md) | What do futures, options and other contracts trade or settle at, and what can open interest and public positions actually imply? |
| [Source catalogue](source-catalogue.md) | Which official systems cover the six initial markets and other important venues? |
| [Access and price ladder](access-and-price-ladder.md) | Which records are free, which require registration, and where does a paid licence add value? |
| [Data model and collection plan](data-model-and-collection-plan.md) | How should Investor join products, holdings, benchmarks and contracts without time leakage or false inference? |

## The product universe

| Family | Core observations | Critical distinction |
| --- | --- | --- |
| Open-end mutual funds and money-market funds | Daily or periodic NAV per share class, net assets, subscriptions/redemptions where published, holdings, cash, manager, fees and mandate. | NAV is a valuation at a stated time; an investor's personal account balance is private. |
| ETFs and other exchange-traded products | Exchange price and volume, NAV/iNAV, premium/discount, creations/redemptions, holdings or creation basket, benchmark and tracking difference. | A creation basket/portfolio composition file can differ from the fund's full legal holdings. |
| Closed-end funds, investment trusts, REITs/InvITs, listed partnerships, ETNs/ETCs | Market price, NAV or net tangible assets where applicable, assets, distributions, sponsor/issuer credit and leverage. | ETNs are issuer obligations; trusts and property vehicles have different look-through and valuation rules from open-end funds. |
| Index benchmarks | Level, price versus total return, currency, constituent weights, methodology, event and rebalance calendar. | An index is a rule-based calculation, not a portfolio owned by an investor. |
| Pension, insurer and sovereign pools | Public aggregate asset allocation, managers, annual reports and sometimes security holdings. | Disclosure cadence and asset detail vary sharply; private mandates cannot be reconstructed from an aggregate allocation. |
| Futures, options and listed volatility products | Contract terms, prices, settlement, volume, open interest, strike/expiry, option surface, positions and clearing events. | A derivative's notional, premium, open interest and net exposure are different quantities. |
| Forwards, swaps and other OTC derivatives | Public aggregate notional, reporting-repository statistics and selected benchmark rates. | Bilateral contract books are rarely public; absence of a disclosed position is not zero exposure. |
| Structured products and private funds | Issuance terms, issuer disclosures and occasional regulatory reports. | Payoff is contract-specific; hedge-fund and family-office books are often opaque. |

## What Investor should be able to explain

Suppose a stock rises sharply before an index review. Investor should show the **dated index announcement**, the current and proposed index weights, ETFs or mutual funds that explicitly track that index, each fund's last disclosed holdings and disclosure lag, changes in shares outstanding or reported fund flows, and unusual futures/options volume or open interest. The output should distinguish observed trading from a *scenario estimate* of forced buying. An active manager's published letter may express conviction; a passive fund's weight usually reflects index rules and tracking constraints rather than a manager's independent thesis.

The same graph supports questions such as: Which public funds hold an issuer? How much of a fund's NAV is in one sector or country? Did a benchmark rebalance shift exposure? Is an ETF trading at a premium to reported NAV? Are hedgers or managed-money categories building positions in a related futures market? Did option-implied volatility rise even though spot price was flat? Each answer needs its source, as-of date, publication time and rights for use in Investor.

## Boundaries of what can be known

Public NAVs can be daily while full portfolios are monthly, quarterly or only periodically published. US institutional 13F filings identify certain manager positions, not every mutual-fund holding or all positions of a firm. Many firms disclose top holdings but not a complete portfolio; some holdings are masked or delayed. Index constituents and histories can be licensed even when an index level is visible for free. Exchange open interest is the count of outstanding contracts and has equal long and short sides; it does not by itself identify who is bullish. These constraints are part of the data model, not caveats to hide in a footnote.

Collection and normalization scripts belong in **Investor**. Schema and migrations belong in **bayesforce-data**. This folder is the acquisition and interpretation plan, not a claim that the data has already been ingested.
