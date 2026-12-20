# How to read an energy observation

An energy system turns **primary resources → fuels → electricity and useful energy**. Numbers at different steps cannot be interchanged. A refinery's crude intake is not its gasoline output; natural-gas production is not LNG imports; installed electricity capacity (MW) is not energy generated (MWh); and an electricity spot price is specific to a bidding zone and delivery interval.

## The four core tracks

| Track | Physical data | Market data | Key dimensions |
| --- | --- | --- | --- |
| Oil | Crude/condensate/NGL extraction, trade, stocks, refinery runs, refined-product output and demand | WTI/Brent/Dubai reference prices, crude grade differentials, gasoline/diesel/jet prices, futures | Grade, API gravity/sulfur where available, terminal, delivery basis, product, flow, period and revision. |
| Natural gas | Production, pipeline imports/exports, LNG cargoes, regasification, storage and demand | Henry Hub, TTF, NBP, JKM, local hub/contract prices | Gas hub, standard volume/energy basis, gross/net calorific value, LNG tonnage and delivery point. |
| Electricity | Installed capacity, generation by fuel, demand/load, cross-border flows, outages, reserves and emissions | Day-ahead, intraday, real-time/balancing and retail tariffs | Bidding zone/node, market, settlement interval, local time with daylight-saving change, currency/MWh, forecast vintage. |
| Refining | Feedstock input, utilization, product yields/output, stocks, plant capacity and shutdowns | Crack spreads, product spot/futures/assessments | Refinery, distillation capacity, input type, output product, blending and mass/volume convention. |

## Quantities, units and balances

- **Oil production:** Crude oil, condensate, NGL and “total liquids” are different aggregates. The [JODI item-name guide](https://www.jodidata.org/_resources/files/downloads/oil-data/jodi-oil-wdb-item-names-ver2017.pdf) identifies `CRUDEOIL`, `NGL`, `OTHERCRUDE` and `TOTCRUDE`. Preserve the source's product code. The OWID baseline expresses fossil-fuel production in **TWh energy equivalent**, while JODI oil reports thousand barrels/day or other physical units. A barrel-to-tonne conversion depends on density.
- **Refinery intake:** JODI `REFINOBS` is observed primary-product input to a refinery; it is not a shipment arriving at the gate. `REFGROUT` in the **secondary-products** file is refinery output. Gasoline, gas/diesel, jet/kerosene and LPG are components of the total product row. Do not sum a total and its components.
- **Refinery utilization:** `actual crude input ÷ operable atmospheric distillation capacity` needs matching time bases. A weekly estimate and a monthly capacity revision can move the ratio without a plant changing its physical run; the [EIA weekly methodology](https://www.eia.gov/petroleum/supply/weekly/pdf/wpsr-methodology.pdf) discusses this.
- **Gas:** JODI's `M3` unit means **million cubic metres at defined conditions**; `TJ` is energy and LNG tonnes are mass. Conversion needs a calorific value. LNG imports are already a subset of total imports. Storage is a **stock at end of period**, while imports/production are **flows during period**.
- **Electricity:** Power is MW/GW, energy is MWh/GWh/TWh. Generation, imports and demand reconcile only after losses, storage charging, behind-the-meter production and source-specific conventions. A source-reported zero remains zero; an absent country/metric remains missing.

## Price and time semantics

An oil reference price can be a monthly average while an exchange “front month” price is a dated futures contract. Electricity has no single national spot price in a zonal or nodal market. A Brazilian CCEE PLD, Indian IEX DAM MCP, Japanese JEPX area price, GB imbalance price and European day-ahead bidding-zone price are different products. A retail tariff is a regulated/customer price and cannot replace wholesale market clearing price.

Keep **delivery date and interval**, **market publication time**, **retrieval time**, **time zone**, **preliminary/final revision status** and, for a forecast, **issue time**. A day-ahead price released today applies to a later delivery interval. Some days have 23 or 25 local hours because of daylight-saving transitions. Volume-weighted and simple monthly averages differ.

## Why the data can disagree

JODI is nationally submitted monthly data; OWID harmonizes annual data from multiple producers; national agencies can publish a faster provisional series; vendors may show indicative prices. They have different coverage and revision calendars. For example, the downloaded JODI 2026 file gives India **positive crude production and product output but zero total-primary production and refinery intake** in March, all with assessment code 3 (not assessed). Keep the raw observations, flag the inconsistency and use [PPAC's current reports](https://ppac.gov.in/production/crude-processing) for operational analysis until the series is reconciled. See [method](coverage-and-method.md).
