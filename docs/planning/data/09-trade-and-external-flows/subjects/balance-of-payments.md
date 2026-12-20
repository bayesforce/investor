# Balance of payments and external financing

## Account map

| Account | What to collect | Investor question |
| --- | --- | --- |
| Current: goods and services | Credit, debit and balance by component | Is the country earning from products or services? |
| Current: primary/secondary income | Investment income, compensation, remittances and other transfers where separately published | Is trade offset by foreign income or transfers? |
| Capital | Capital transfers and nonproduced assets | Is a one-off transaction affecting financing? |
| Financial | Direct, portfolio, derivatives, other investment and reserve-asset transactions by asset/liability | How are external imbalances financed? |
| IIP | Gross external assets, liabilities and net position by instrument | How much stock remains exposed to valuation and rollover risk? |

The [IMF BOP dataset](https://data.imf.org/Datasets/BOP) gives public quarterly/annual accounts. Use national releases when they arrive faster: [RBI](https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=62890) quarterly, [US BEA ITA/IIP](https://apps.bea.gov/API/signup/) quarterly and annual, [China SAFE](https://www.safe.gov.cn/en/BalanceofPayments/index.html) quarterly, [UK ONS](https://www.ons.gov.uk/economy/nationalaccounts/balanceofpayments/timeseries/hbop) quarterly, [Japan BoJ](https://www.stat-search.boj.or.jp/ssi/mtshtml/bp01_m_1_en.html) monthly, and [Brazil BCB SGS](https://opendata.bcb.gov.br/en/dataset/22707-balance-on-goods---balance-of-payments---monthly---net) monthly. [WDI current-account balance](../evidence/wdi-trade-external-tariffs-latest.csv) is a simple annual comparison, not the full component table.

For **who buys a country's services**, the [OECD–WTO BaTIS bulk dataset](https://www.wto.org/english/res_e/statis_e/gstdh_batis_e.htm) supplies annual bilateral flows in 26 EBOPS sectors for over 200 economies. It reconciles gaps with estimates and mirror data; retain whether each number is reported, adjusted/imputed or balanced. [OECD TiVA](https://data-explorer.oecd.org/vis?df%5Bag%5D=OECD.STI.PIE&df%5Bds%5D=StiDisseminateFinalDMZ&df%5Bid%5D=DSD_TIVA_MAINLV%40DF_MAINLV&df%5Bvs%5D=1.1&lc=en) answers a different question: where value added in traded goods and services originated, at industry level through 2022 in its checked edition.

## Method rules

Record the publisher's **BPM version**, credits/debits, net sign convention, unit, frequency, seasonality, original/revised release and reference quarter. A negative current account means a net outflow on the current account under the source's balance convention; it does not mechanically mean reserves fell. Show the financial account and errors/omissions alongside it. FDI “net inflows” is an aggregate concept and may be negative; a negative value is not missing.

Customs goods and BoP goods differ because BoP is organized around **ownership between residents and nonresidents**, with valuation and coverage adjustments. Services and income may dominate a country's external story even when the merchandise trade balance looks weak. For the US, [BEA's ITA tables](https://apps.bea.gov/iTable/?isuri=1&product=1&reqid=62&step=6&tablelist=52) explicitly include a BoP-adjustment table for goods. For the UK, [HMRC](https://www.gov.uk/government/statistics/overseas-trade-statistics-methodologies/overseas-trade-in-goods-statistics-methodology-and-quality-report--3) documents the OTS-to-BoP adjustment.

## First useful outputs

Track current account as a share of GDP, services and income offsets to the goods balance, net direct/portfolio/other investment transactions, reserve asset transactions and gross external liability composition. Compute ratios only after matching periods, currencies and vintages. Keep bilateral investment **positions** from [DIP/PIP](cross-border-flows.md) in a distinct panel; they cannot be inserted into a BoP transaction identity by differencing levels.
