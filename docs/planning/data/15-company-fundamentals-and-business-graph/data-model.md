# Fundamental facts and evidence model

## Financial fact

A single value needs: issuer/group ID, source filing/document, accounting taxonomy and original tag, metric, numeric value, unit/currency/scale, accounting standard, **instant versus duration**, fiscal year/quarter, period start/end, filing/publication timestamp, report version, standalone/consolidated scope, continuing/discontinued operations, segment/geography dimensions, audited/reviewed/unaudited status, and restatement link. A fact's **as-reported** value and a vendor-standardized value are separate records. A consolidated FY revenue and standalone quarterly revenue cannot share a single undifferentiated key.

Store fiscal-period end and calendar-quarter label separately: a February year-end company does not report the same fiscal quarter as a December year-end company. Quarterly cash-flow statements may be year-to-date; derive an isolated quarter only after checking prior cumulative figures and restatements. Currency conversion needs a chosen rate/date method and derived-value flag. EPS uses the disclosed diluted/basic denominator and weighted-average share count, not market-date outstanding shares.

## Operating fact

| Field | Purpose |
| --- | --- |
| Product/service and segment ID | Distinguish reportable segment from internally inferred product line. Preserve company taxonomy and mapping version. |
| Metric definition | Orders received, order backlog, shipments, production, capacity, utilization, subscribers, ARPU, same-store sales, reserves, realization or unit cost all require issuer definition. |
| Quantity, unit and basis | tonnes versus pounds, gross versus net, wet versus dry, booked versus delivered, installed versus usable capacity. |
| Geography/site | Source's reported region or exact facility, with location precision and ownership/operating-control basis. |
| Period and vintage | Operating KPIs may be monthly, quarterly, annual or point-in-time; record as-of/publication and revisions. |
| Attribution | Filing tag/page/table, management call quote or licensed dataset. A vendor reconstruction is marked derived. |

Reported order book is not guaranteed revenue: cancellation, timing, margins, FX and performance conditions matter. Unit cost may exclude depreciation, transport or by-products. A segment margin needs a segment profit definition and intersegment eliminations. Do not sum segment revenue into consolidated revenue without checking eliminations.

## Expectations and graph

An estimate record contains forecaster/analyst or issuer, metric/definition, target fiscal period, value/currency, **issue date**, update/withdrawal date, distribution/consensus method, sample size and source/rights. A price target has horizon and share class. Bond risk joins to a security ID, maturity, coupon, outstanding principal, currency, seniority, collateral, callability, covenants, observed price/yield and matched benchmark curve at the same timestamp. A debt note's face value is not the bond's live market price.

The [relationship model](business-and-supply-chain.md) is directed and dated. Every edge has source evidence and confidence: direct disclosure, counterparty disclosure, shipment observation, licensed inferred relationship or analytical hypothesis. An estimate of revenue exposed through a supplier/customer is a separate calculation with range, assumptions and model version. Unknown links remain unknown. Do not infer a customer from a co-mention in a press release.

All records are bitemporal: valid period/effective date and the time the market learned the fact. Corrections and amendments add versions. Querying “as known on 1 July” must exclude later restated values and revised analyst forecasts. Preserve original source files and permissions so a displayed fact can be audited.
