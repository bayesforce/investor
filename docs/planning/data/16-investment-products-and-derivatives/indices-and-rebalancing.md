# Indices, benchmarks and rebalancing

Research snapshot: **19 December 2026**. An index is a calculated benchmark. It has a methodology, constituent universe, weighting, divisor and event calendar. An index level can be free to view while constituent weights, corporate-action adjustments, history and reuse rights are sold separately.

## Separate the layers

| Layer | Capture | Common error |
| --- | --- | --- |
| Identity and variant | Provider, index ID, base currency, price return versus gross/net total return, hedged/unhedged, cap/free-float/equal/factor weighting. | Comparing an ETF's reinvested return with a price-only index. |
| Methodology | Eligibility, liquidity/float screens, selection, concentration caps, reconstitution frequency, buffer rules, treatment of mergers and spinoffs. | Assuming a constituent change signals an analyst's judgement. |
| Announcement | Provider notice, publication time, affected securities, estimated or final weights, reasons and official effective date. | Using the future membership to explain a trade before the announcement. |
| Daily calculation | Close level, constituent prices, shares/float factors, divisor, FX/fixing, extraordinary adjustments and correction version. | Treating a displayed index level as a downloadable historical constituent dataset. |
| Tracker link | Fund share class, stated primary benchmark, tracking method (full replication, sampling, synthetic), rebalance execution and tracking difference. | Assuming the fund holds every constituent at the exact index weight. |

Reconstitution is the periodic selection/weighting review. Rebalancing also occurs after corporate actions, float updates and price changes according to methodology. Keep reference date, notice date, cutoff and effective session separately. A tracked fund can trade before or after the index effective date, use cash/futures or sample less liquid names. That is why the estimated *index demand* from a weight change is a scenario, not observed buying.

## Source routes

| Provider/market | What is visible free | What usually needs a product or licence |
| --- | --- | --- |
| [NSE Indices](https://www.niftyindices.com/resources/index-rebalancing-schedule), India | Index methodology, review calendar, announcements and selected constituent/factsheet views. The Nifty 50 is scheduled for semiannual reviews in March and September. | [Index data subscription](https://niftyindices.com/offerings/data-subscription) supplies EOD constituent identifiers, weights, prices and related datasets; historical/reuse terms require a quote. |
| [S&P Dow Jones Indices](https://www.spglobal.com/spdji/en/research-insights/index-literacy/methodology-matters/) | Methodology, factsheets, selected review notices and headline levels. | Constituents/weights, historical point-in-time files, event delivery and commercial use through [index data services](https://www.spglobal.com/spdji/en/landing/professional-resources/institutional-investors/). |
| [MSCI](https://www.msci.com/indexes/index-resources) | Index resources, methodologies, current/selected constituent views and review communications. | Full historical constituent and factor data, weights and redistribution under product terms. |
| [FTSE Russell](https://research.ftserussell.com/ResearchPortal) | Public methodology, factsheets and some index changes. | Client portal/data feeds for comprehensive weights, changes and historical data; [constituent-weight views](https://research.ftserussell.com/analytics/factsheets/home/constituentsweights) must be checked for scope and delay. |
| [JPX indices](https://www.jpx.co.jp/english/markets/indices/) and [B3 indices](https://www.b3.com.br/en_us/market-data-and-indices/indices/) | Index levels, methodology and review notices for Japanese and Brazilian benchmarks. | Complete point-in-time weights, corporate-action history and API/redistribution rights differ by index family. |

Add STOXX, Euronext, Hang Seng, CSI/SSE/SZSE, KRX, TWSE, ASX and other regional providers after checking each index family's official file, history and commercial terms. A global provider's country classification can differ from a local exchange or a fund's own classification. Store the provider taxonomy rather than silently replacing it.

## Analytical uses

1. **Look-through exposure:** combine the latest fund portfolio with benchmark weights, preserving both dates. Report actual holding, benchmark weight and active weight separately.
2. **Rebalance event study:** compare price, turnover, borrow and derivatives activity around announcement and effective dates; include a control and avoid hindsight membership.
3. **Concentration and crowding:** identify issuers held across index trackers and active funds, but do not sum percentages from overlapping fund-of-funds as independent assets.
4. **Tracking:** decompose the fund-index gap into fees, cash, sampling, tax, FX, distributions, securities lending and stale NAV timing where those components are observable.

An index change can create demand in multiple trackers, but the magnitude depends on each tracker's AUM, current holdings, cash, implementation and exchange liquidity. Record the assumptions and uncertainty for every derived demand estimate.
