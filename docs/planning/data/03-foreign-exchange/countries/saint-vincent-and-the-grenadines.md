# Saint Vincent and the Grenadines — foreign exchange data

Reviewed **19 December 2026**. Geography key **VCT**; ISO-2/BIS candidate area **VC**. Current snapshot currency code(s): **XCD**. This is a currency crosswalk, not a claim that every currency pair trades in this country or that the code applied throughout its history.

## 1. Currency and evidence

The first bilateral comparison is **USD/XCD**. Compute a reciprocal or cross only when quote time and units match. For monetary/fiscal context, see the [companion country page](../../02-monetary-fiscal-and-sovereign/saint-vincent-and-the-grenadines.md).

## 2. Zero subscription cost

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BIS bilateral USD rates | BIS area VC; current code(s) XCD; check any older currency regime | Frequencies in area: M, Q, A. Daily: No daily current-currency row in downloaded file. Monthly average: XCD 1957-01–2026-10 | Public bulk file reviewed 17 Dec 2026; weekly dataset update | No public API key or stable day quota established | One complete topic ZIP (10.4 MB compressed in sample); SDMX filtered requests | Free historical/statistical use under BIS terms; no minute prices | [Area series](../evidence/bis-bilateral-series.csv) · [BIS](https://data.bis.org/topics/XRU) |
| BIS effective exchange-rate index | No VC area row in downloaded EER archive | No measured index here | Archive dated 17 Dec 2026 | Not applicable | Whole-topic archive checked | No conclusion about other effective-index producers | [Full count](../evidence/bis-effective-series.csv) |
| Frankfurter v2 | XCD present in sampled fiat currency catalogue | Daily reference-rate metadata start dates: XCD: 1999-01-04; actual pair start may be later | Official source releases during day; no continuous FX stream | No monthly/daily cap; abuse throttle unspecified | One base/date or period to all selected quotes; NDJSON supported | Free API; underlying provider rights and pegged/derived-rate attribution matter | [API](https://frankfurter.dev/) · [currency list](https://api.frankfurter.dev/v2/currencies) |

The exact national FX dataset and higher-frequency pair history have not been inspected for Saint Vincent and the Grenadines. [Folder 02](../../02-monetary-fiscal-and-sovereign/saint-vincent-and-the-grenadines.md) locates national monetary/statistical publishers. [Worldwide free comparison](../price-ladder.md#zero-subscription-cost) includes official, no-key, broker and minute-bar alternatives; the currency-specific availability and right to display must still be checked.

## 3. Paid price points

The [worldwide ascending price ladder](../price-ladder.md#paid-price-points-ascending) lists 36 published plan/billing options from low-cost reference snapshots to enterprise services. No paid pair entitlement for **XCD** was authenticated in this pass. Check vendor symbol inventory, country restrictions, oldest date, update cadence, response cap and client display rights before assigning a provider-specific price to this currency.

## 4. Acquisition and unresolved checks

1. Select an explicit pair and quotation direction, for example `USD/XCD`. Record any peg, dual currency, redenomination, parallel market or offshore/onshore split.
2. Download the relevant BIS series using the [CSV evidence](../evidence/bis-bilateral-series.csv), retaining `FREQ`, `CURRENCY`, `COLLECTION`, source/area and period. Check the original source notes and latest release date.
3. Get an official national fixing if available, preserving publication time, methodology and licence. Compare it with one source-attributed worldwide daily observation at a matching timestamp.
4. For minute or tick data, ask the vendor for an authenticated sample of the exact pair, first/last timestamp, missing-bar policy, quote side, maximum rows and product use rights.

[Companion monetary/fiscal page](../../02-monetary-fiscal-and-sovereign/saint-vincent-and-the-grenadines.md) · [FX country index](../README.md) · [Methods](../coverage-and-method.md).
