# What does “the price of a metal” mean?

## 1. One metal can have several valid prices

| Observation | What it represents | Example and trap |
| --- | --- | --- |
| Physical spot quote | A bid, offer or completed trade for specified grade, location, size, incoterm and payment/delivery terms | Copper delivered in Shanghai is not necessarily London-deliverable copper at the same price. Quotes may be indicative. |
| Benchmark fixing | A governed reference price at a stated auction/fixing time | [LBMA Gold/Silver Price](https://www.lbma.org.uk/articles/lbma-benchmark-prices-data-tables-are-moving) is a London bullion benchmark, not every retail dealer's live price. |
| Exchange official cash/settlement | A venue-defined price for a defined prompt date and contract | [LME cash settlement](https://www.lme.com/about/faqs/market-data-faqs) refers to the official cash seller's offer for delivery two business days later. |
| Futures trade/settlement | An identified exchange contract and delivery month | COMEX gold, MCX gold and SHFE gold use different currencies, lot sizes and delivery rules. “Front month” changes with time. |
| Price-reporting agency assessment | Method-based estimate of tradeable physical value from market evidence | [Platts IODEX](https://www.spglobal.com/energy/en/pricing-benchmarks/assessments/metals/iron-ore-index-iodex-price-explained) is a specific iron-ore fines grade on a CFR-China basis. Its baseline changed to **61% Fe in January 2026**; a 62% series is not silently identical. |
| Monthly statistical average | A compiled reference series, normally published after the month | The [World Bank Pink Sheet](https://www.worldbank.org/en/research/commodity-markets) is useful for macro comparison; it cannot reconstruct daily OHLCV. |

**Gold/silver** are often per **troy ounce** (31.1034768 g) and may be quoted in USD, local currency, grams or kilograms; purity and tax matter. **Base metals** are commonly quoted per metric tonne on LME, while a COMEX copper future is quoted per pound. **Iron ore** requires grade (Fe %, impurities), form (fines/lump/pellet), moisture, dry/wet tonne, loading/delivery location and freight basis. A unit conversion cannot erase those quality/location differences.

## 2. The market chain behind the price

`ore or scrap → mine/recovery → concentrate → smelter/refinery → exchange deliverable or industrial grade → fabrication/consumer`

USGS distinguishes [copper mine and refinery production](https://pubs.usgs.gov/publication/mcs2026), [aluminium smelter production](https://www.usgs.gov/data/mineral-commodity-summaries-2026-data-release), and [iron-ore usable ore versus iron content](https://www.usgs.gov/data/mineral-commodity-summaries-2026-data-release). Those are not alternate labels for the same tonnes. Copper concentrate treatment/refining charges, aluminium alumina and power costs, zinc concentrate availability, and iron-ore shipping/steel demand are separate drivers. A country may mine little metal yet refine or consume a great deal; trade value and local quoted price still need their own records.

## 3. Time resolution, freshness and contract identity

An **EOD close** is one price for one contract/session. Daily OHLCV requires four prices plus volume; it is not present in a monthly average. A **one-minute bar** requires timestamped trades or reliable venue bars and can be absent for an illiquid contract. A **continuous futures series** is a constructed view, not a listed security: record the exact contracts used, roll rule, adjustment method and original prices. Preserve the spot/fixing, cash, 3-month, nearby and dated-future curves separately.

The exchange website's delay refers to **when a user can view it**. API delivery, history length and commercial use are distinct. [CME says](https://www.cmegroup.com/articles/faqs/access-to-cme-group-settlement-data-faq.html) its free website settlement display follows midnight CT, while its delayed licensed stream is about ten minutes behind real time; [SGX's recent futures files](https://www.sgx.com/research-education/derivatives) are for personal/noncommercial use. Snapshot a market page only under its terms, and tag every observation with trade/assessment/publication and retrieval time.

## 4. Physical availability is a different dataset

Exchange warehouse stock, registered warrants, off-warrant stock, central-bank bullion, mine output and above-ground inventory are **different populations**. [CME's warehouse reports](https://www.cmegroup.com/clearing/operations-and-deliveries/registrar-reports.html) cover deliverable gold, silver, copper, aluminium and zinc at its approved facilities; [LME warehouse data](https://www.lme.com/en/Market-data/Reports-and-data/Warehouse-and-stocks-reports/Warehouse-and-queue-data) cover its own system. Neither equals all metal physically stored in the world. The [World Gold Council reserve files](https://www.gold.org/goldhub/data/gold-reserves-by-country) describe reported official holdings with lag, not current mine supply. A warehouse drawdown can be transfer/reclassification rather than end-user consumption.
