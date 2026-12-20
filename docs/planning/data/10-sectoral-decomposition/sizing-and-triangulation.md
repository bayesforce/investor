# Sizing, triangulation and inference

## Start with the production identity

The comparable “size” of an industry in the economy is usually **gross value added (GVA) = output − intermediate consumption**. With value added at basic prices, **GDP at market/purchasers' prices = sum of industry GVA + taxes on products − subsidies on products** ([UN SNA](https://unstats.un.org/unsd/nationalaccount/issue11.asp), [World Bank explanation](https://datahelpdesk.worldbank.org/knowledgebase/articles/114948-what-is-the-difference-between-total-value-added-a)). Some country tables also have statistical discrepancies or other adjustments. Thus the primary/secondary/tertiary GVA percentages of *GDP* need not add to 100. **Manufacturing is a subset of industry**, and a quaternary overlay is already embedded in official industries. The unallocated percentage must never be labeled “knowledge economy.”

For each country, use one national-accounts **release and reference year**, record classification and valuation, and reconcile every child to its parent before comparing to GDP. Current-price GVA sizes the nominal economy. Real/chain-volume GVA and price deflators answer growth/volume questions; chained volumes often are **not additive**. Convert to USD only for a stated exchange-rate convention and date; local-currency shares are safer for structure. PPP is a separate comparison, not a substitute for a domestic market's cash revenue.

## Keep five related quantities separate

| Quantity | Meaning | Good source | Typical mistake |
| --- | --- | --- | --- |
| GVA | Production contribution net of purchased inputs | National accounts/industry tables | Calling a sector's gross sales its GDP contribution. |
| Gross output/turnover | Value of all sales or production before inputs | Industrial/business surveys | Adding producer + wholesaler + retailer sales and calling it one market. |
| Final expenditure | Household/government/investment spending on end products | National accounts, household surveys | Assuming it is identical to domestic industry revenue despite imports/exports. |
| Employment/hours | People or work time in the activity | Labour-force surveys, business surveys | Comparing jobs to output without coverage, hours or informality checks. |
| Physical/adoption measure | Tonnes, vehicles, beds, enrolments, connections, visits, accounts | Sector regulator and administrative data | Treating capacity, registrations or transactions as revenue. |

## Estimate a detailed sub-sector when no official GVA exists

1. **Define scope.** Geography, year, industry code/product, current/real price, domestic production versus domestic demand, formal/informal, and whether a market is producer sales, retail spend or GVA.
2. **Choose a benchmark.** Start with official parent GVA/output and any published child series. [UNIDO INDSTAT](https://stat.unido.org/data/database-descriptions), national industrial surveys and [OECD STAN](https://www.oecd.org/en/data/datasets/structural-analysis-database.html) can provide activity detail; [FAOSTAT](https://data.fao.org/catalog/dataset/b1a04191-c86f-4972-a9d7-28b23568deba), regulators and registries provide complementary output/stock counts.
3. **Triangulate independent signals.** For a factory niche: parent GVA, reported business survey output/GVA ratio, product tonnes × observed producer price, export/import trade, known firm disclosures and energy use. For services: official employment × productivity from a relevant survey, paid transactions/net fees, establishments and service use. Do not call two reprints of the same official table independent evidence.
4. **Reconcile.** A child estimate must fit the parent industry after allowing for statistical coverage and missing children. Track product flows across producer, importer, distributor and consumer, but do not sum the same good's full value at each stage. Record residual and inconsistent inputs rather than forcing perfect agreement.
5. **Publish an interval and status.** Show lower/base/upper scenario, source years, weighting method, sample coverage, adjustments and a confidence grade. Mark an estimate as a model, never an observed government statistic. Backtest against later official releases and preserve forecast vintages.

For an activity proxy such as India's monthly [NPCI UPI merchant-category table](https://www.npci.org.in/what-we-do/upi/upi-ecosystem-statistics), the denominator is **approved UPI payments for the published merchant categories**, not all Indian consumer spending. NPCI lists top MCCs plus an **“Others”** group, with merchant codes assigned by acquiring banks; category coverage changes as rankings change. A category absent from the monthly list is not zero. Payment value also includes transaction/channel shifts, B2B mixes and price changes. Anchor the proxy to official household/retail benchmarks before using it as a demand estimate.

## Move from sector to companies

Use the national business register/census for the **population and size distribution** of firms; company filings and regulator registers for named players; trade/contract/permit data for activity; and public/private market databases for financing and ownership. Match a firm's **domestic segment revenue** to the same product, geography and year as the market denominator. Consolidated global revenue, gross merchandise value and GVA cannot be substituted for one another. A producer may operate across several sectors; create firm-to-activity links with weights or documented segments. Record listed/private status and coverage gaps so “top players” does not mean only public companies.

VC and consulting reports can reveal vocabulary, business models and new entrants. Capture their methods and underlying sources; treat market-size figures without a disclosed denominator, sampling frame and dates as hypotheses to cross-check.
