# How a government bond works

## 1. Who owes the money?

The investor lends to the **legal issuer** named in the security terms. A central treasury's bond is national sovereign debt. A province, state, city or other local authority may issue its own debt, subject to its country's law. Government agencies, policy banks and state-owned companies can issue debt under different legal obligations; an explicit sovereign guarantee is a separate claim to record, not a reason to merge their bonds with treasury issues. See the [IMF/World Bank QPSD institutional sectors](https://www.worldbank.org/en/programs/debt-statistics/qpsd): budgetary central government, central government, general government and broader public sector can have different debt totals.

India is a direct example of the distinction: the [RBI publishes State Government Securities auction results](https://www.rbi.org.in/scripts/FS_PressRelease.aspx?fn=2757) beside Government of India securities. In the U.S., [EMMA](https://www.msrb.org/Transparency-and-Technology/About-EMMA) documents state and local municipal securities. [China's local-government bond disclosure platform](https://www.celma.org.cn/) publishes a distinct local market. Their obligations and spending records cannot be inferred from the national yield curve.

## 2. What is issued?

| Instrument | Typical promise | Fields that change the analysis |
| --- | --- | --- |
| Treasury bill | Pay face value at maturity after issue at a discount | Discount basis, issue price, short tenor, cash-management vs regular bill |
| Fixed-rate note or bond | Periodic coupon plus principal at maturity | Coupon calendar, day count, ex-coupon rules, reopening, redemption conditions |
| Floating-rate bond | Coupon resets against a named benchmark plus spread | Benchmark, observation/reset lag, spread, caps/floors, replacement fallback |
| Inflation-linked bond | Principal or coupon adjusts with a price index | Index, lag, base index, floor, publication revision and deflation treatment |
| Retail/nonmarketable savings security | Contractual interest and redemption schedule | Eligibility, transfer restrictions, early redemption penalty or option |
| Green, social, sustainable or transition bond | A debt promise with an additional financing framework or target | Eligible expenditure categories, allocation period, unallocated balance, impact reporting and independent review |
| Sukuk or other structured sovereign financing | Cash flows and asset/beneficial-interest structure specified in documents | Legal vehicle, underlying assets, purchase undertaking and governing law |

Maturity is a promise under the security's terms, **not a guarantee that the same bond remains outstanding untouched until that date**. Sovereigns can buy back bonds, exchange old issues for new ones, reopen existing issues, use a contractual call option where included, redeem retail instruments early under their rules, or restructure/default. [U.S. Treasury's buyback rules](https://treasurydirect.gov/help-center/faqs/buyback-faqs/) expressly permit repurchases/redemptions before maturity. An investor who owns a particular bond is still governed by its specific terms and law; a treasury cannot simply erase an ordinary payable at will.

## 3. The lifecycle to follow

```mermaid
flowchart LR
 A[Budget and borrowing need] --> B[Debt strategy and issuance calendar]
 B --> C[Announcement and final terms]
 C --> D[Auction or syndication result]
 D --> E[Settlement and cash received]
 E --> F[Outstanding issue, coupons and market trading]
 F --> G{Lifecycle event}
 G --> H[Reopening or exchange]
 G --> I[Buyback, call or other early redemption]
 G --> J[Scheduled maturity and final payment]
 H --> F
```

An **auction announcement** says what the issuer intends to sell; the **result** says what was awarded and at which price/yield; **settlement** creates the delivered security and cash movement. A reopening usually adds principal to an existing security rather than creating an economically unrelated bond. The outstanding face amount later changes through reopenings, buybacks, exchanges, indexation and redemptions. [U.S. Treasury's auction guide](https://treasurydirect.gov/auctions/how-auctions-work/) provides an official example of announcement, auction, issue and maturity dates.

## 4. Price and yield are separate from the debt amount

**Face/par value** is the principal schedule. **Cash proceeds** are what the issuer receives at sale after issue price, accrued interest and fees. **Clean price** excludes accrued interest; **dirty price** includes it. **Coupon** is a contractual cash-flow rule; **yield to maturity** is a return calculated from the current price and assumed future payments. A higher market yield generally means a lower price for an existing fixed-rate bond. Auction cut-off yield, latest trade yield, evaluated yield and benchmark 10-year yield must keep distinct source and timestamps.

For a plain fixed-rate bond, the basic valuation is the present value of future coupons and redemption under a chosen discount curve. Real bonds need day-count rules, coupon schedules, accrued-interest conventions, business-day adjustments, settlement date and options/indexation. Duration describes interest-rate sensitivity; credit, currency, liquidity, inflation and legal/restructuring risks remain. A sovereign may repay by issuing new bonds, so a bond maturity is also part of the **refinancing calendar**.

## 5. What borrowing tells us about spending

Treasuries commonly issue into a **general financing pool** to cover a fiscal deficit, refinance maturities and manage cash. The bond label alone rarely identifies a school, road or defence project. Read the [financing plan and budget accounts](use-of-proceeds-and-fiscal-tracing.md) to explain the government's stated borrowing need. An earmarked green or project bond can support a more direct expenditure link, but the framework, allocation report and spending outturn must be checked; a planned allocation is not proof of completed expenditure or impact.
