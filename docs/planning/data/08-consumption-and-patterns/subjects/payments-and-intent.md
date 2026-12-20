# Payments, search and other high-frequency proxies

Payment networks and behavioral signals can arrive much sooner than national accounts or household surveys. They show **activity in their own channel**, not the complete consumption of residents. Use them to detect a change worth checking against official spending and sector data.

| Signal | Free route or paid route | What it actually measures | Failure mode |
| --- | --- | --- | --- |
| UPI transactions | [NPCI monthly volume/value](https://www.npci.org.in/product/upi/product-statistics?financialYear=2026-27), [RBI payments](https://rbi.org.in/Scripts/PSIUserView.aspx?Id=64) | Payments on a rail, including person-to-person and business transfers | Digital adoption can grow while total consumption is flat; gross transfer value is not final household outlay. |
| Pix transactions | [Brazil BCB open dataset](https://dadosabertos.bcb.gov.br/dataset/pix) | Instant-payment value/number, including transfers | Pix substitution from cash/TED/cards and non-retail use distort spending inference. |
| Card payments | [ECB payment statistics](https://www.ecb.europa.eu/stats/payments_and_markets/payments_statistics/html/index.en.html), national central banks; licensed network panels | Card network value and count by published category/geography | Excludes cash/other rails, cross-border allocation varies; refunds and merchant codes change. |
| Online search | [Google Trends](https://support.google.com/trends/answer/4365533) | Relative search interest scaled 0–100 in a chosen query/geography/time window | Not search count, order count or revenue; rescales when the window changes. |
| Site/app traffic, footfall | Public company disclosure or paid [Similarweb](https://www.similarweb.com/)/[Placer.ai](https://www.placer.ai/) | Visits or sampled device presence | Conversion rate, sampling and geography can change independently of sales. |
| Consumer confidence | National statistical offices, OECD consumer survey datasets | Reported expectations/attitudes | Sentiment need not predict immediate spend and can differ by demographic group. |

For a card or payment panel, record the **merchant category**, resident versus visitor cardholder, merchant location, online versus store, credit/debit, transaction date, refunds and reversals, sample coverage, weighting method and contract rights. A national all-rail payment count can include investment transfers, business purchases and bill payments. A merchant sales series can include tourists. Neither should be labeled “household consumption” without a validated mapping.

When testing a nowcast, freeze the version of the signal available **before** the official retail/PCE release. Backtest changes in coverage, payment adoption and merchant-category mappings. Use the official observation as the evaluation target and show uncertainty; do not convert a search spike into a spending estimate without calibration.
