# Operating model and bottleneck diagnosis

## 1. Start from a physical and financial flow

For each sector, define the **unit** (tonne, MWh, vehicle, prescription, room-night, transaction, active seat), the **asset** or channel producing it, and the **time window**. Then map demand, committed orders, production or service throughput, inventory, deliveries, recognized revenue and cash. Revenue is usually **volume × realized price × mix**, adjusted for returns, currency and accounting policy. Different stages can move in opposite directions: orders may rise while shipments fall because a plant or port is constrained.

| Variable | Useful measure | Interpretation and traps |
| --- | --- | --- |
| End demand | Final sales/consumption, active users, utilization of downstream product | Separate actual use from bookings, signups, channel purchases and advertising impressions. |
| Orders and backlog | New orders, cancellations, unfilled orders, delivery dates | Backlog can rise from demand or delayed supply. Check age and conversion to shipped units. |
| Installed capacity | Rated annual or hourly output by facility and product | Nameplate capacity is not sellable capacity. Maintenance, yield, product mix, permits and inputs matter. |
| Effective capacity | Output possible under current labor, input, energy, equipment and rules | Usually estimated; annotate the binding assumption and confidence. |
| Throughput | Actual quantity processed, shipped or served per period | Must use the same unit and population as the capacity denominator. |
| Utilization | Throughput ÷ effective or nameplate capacity | Specify denominator. Greater utilization can signal tight supply or temporary catch-up. |
| Inventory | Raw material, work in progress, finished goods, in transit, channel stock | Rising stock can signal overproduction, delayed transport or deliberate buffering. Avoid double counting across nodes. |
| Lead time and queues | Order-to-delivery, ship dwell, port wait, interconnection or permit queue | A queue is an operational constraint only if it persists and materially affects the relevant route or product. |
| Unit economics | Realized price, input cost, yield/scrap, energy per unit, freight per unit | Distinguish commodity benchmark price from the company's contracted price and hedges. |

Operational accounting needs conservation checks. For a consistent scope and period, **closing inventory = opening inventory + receipts or production − shipments or consumption ± adjustments**. A material mismatch can mean unit conversion, double counted transfers, bad coverage or reporting revisions. Inventory days should use a compatible flow denominator and be compared with seasonality.

## 2. Locate the binding constraint

A bottleneck is the factor that currently limits a measurable output or makes extra output uneconomic. It can migrate. A factory may first lack chips, then have chips but lack skilled technicians, then face customer demand weakness. Asking “what is the bottleneck?” requires a dated hypothesis and a counterfactual: **if this constraint were removed, how much more could the system deliver, at what cost and when?**

| Constraint class | Evidence to seek | What would weaken the hypothesis |
| --- | --- | --- |
| Demand | Falling final sales, rising finished stock, cancellations, discounting | Full order books and persistent delivery queues with stable prices |
| Materials | Supplier shortages, input import gaps, rising input lead times, halted lines | Adequate inventories at affected plants and normal input deliveries |
| Plant/equipment | High utilization, scheduled outages, yield losses, delayed ramp | Spare qualified lines and normal production despite outage claims |
| Power, water, land | Grid curtailment, water restrictions, site permits, utility load | Facility has redundant supply or restriction outside its actual site |
| Labor and skills | Vacancy persistence, pay pressure, training/certification shortage | Stable staffed shifts and falling vacancies with unchanged throughput |
| Logistics | Port/rail/road congestion, vessel dwell, container scarcity, lane cost | Alternative routes with spare capacity and no delivery delays |
| Regulation and quality | Inspection findings, certification, trial, permit, customs hold | Approval already granted and validated commercial shipments |
| Capital | Financing covenants, capex cancellations, working-capital strain | Funded project, committed financing and on-time build progress |

The distinction between **industry constraint** and **company advantage** is crucial. An industry shortage raises prices only if buyers cannot substitute and supply cannot respond quickly. A company captures that upside only if it has relevant spare capacity, access to inputs, marketable product, distribution and acceptable contracts. A shortage can instead damage the company if it is a downstream consumer of the scarce input.

## 3. A worked inference chain

Suppose official industrial orders and a sector association show stronger demand for industrial pumps. Company A reports an order backlog and lists a new factory. Job ads for commissioning engineers rise near that facility; a regulator posts the operating permit; satellite imagery shows construction completion. The defensible conclusion is **the capacity ramp is becoming more plausible**. It is not yet proof of sellable output. Confirm power connection, trial production, yield, commercial delivery, customer acceptance and reported segment revenue. A delayed permit or no hiring would challenge the original timeline.

For a maritime example, a rise in AIS-observed tankers near a port should be combined with port call records, berth capacity, customs tonnage and a company's disclosed refinery intake. AIS positions cannot identify the oil grade, owner of cargo, trade value, refinery run rate or final buyer without additional evidence. See [God's Eye View and physical-world feeds](gods-eye-view-and-physical-world-feeds.md).

## 4. Measure signal quality and relevance

Every candidate signal should answer four tests before it becomes an alert:

1. **Relevance:** Does it cover the company's actual products, sites, routes or customers? Record the exposure path and estimated revenue/capacity share.
2. **Timeliness:** When did the event occur, when was it published, and when did we receive it? Use as-of histories to avoid look-ahead bias.
3. **Coverage:** What fraction of the population is observed? Does coverage change as sensors, apps, payment rails or recruitment channels gain share?
4. **Calibration:** Does the signal historically move with a comparable official series or the company's later reported KPI? Backtest out of sample, with revisions and missing periods preserved.

Use a confidence record, not false precision: source quality, scope match, entity-match quality, stability of measurement, corroboration and model error. An alert should carry the evidence that could falsify it. If a job posting count rises because a recruiter reposted one role, deduplication matters more than an AI narrative.

## 5. Separate observations, hypotheses and decisions

A signal may be **leading** (new orders, permits), **coincident** (current output, grid load) or **lagging** (filings, annual accounts). Its position depends on the question. Published demand forecasts, consultant market sizes and management targets are assertions; store them as dated claims with authors, assumptions and later outcomes. Investment decisions require multiple lines of evidence and must account for valuation, financing, governance and the market's existing expectations in other folders.

Public examples of the underlying measurements include the US [Census M3 survey](https://www.census.gov/manufacturing/m3/index.html) of shipments, inventories and orders, the Federal Reserve's [G.17 capacity and utilization series](https://fred.stlouisfed.org/series/TCU), and India's RBI [OBICUS survey](https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=63063), which collects orders, inventory and installed capacity from sampled manufacturers. These are **aggregate** observations, not plant-by-plant facts for a named stock.
