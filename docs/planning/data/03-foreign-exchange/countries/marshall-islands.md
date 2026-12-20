# Marshall Islands — foreign exchange data

Reviewed **19 December 2026**. Geography key **MHL**; ISO-2/BIS candidate area **MH**. Current snapshot currency code(s): **USD**. This is a currency crosswalk, not a claim that every currency pair trades in this country or that the code applied throughout its history.

## 1. Currency and evidence

This economy uses **USD**; use a pair such as USD/EUR when a foreign-currency comparison is needed. USD/USD is an identity, not a market quote. Compute a reciprocal or cross only when quote time and units match. For monetary/fiscal context, see the [companion country page](../../02-monetary-fiscal-and-sovereign/marshall-islands.md).

## 2. Zero subscription cost

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BIS bilateral USD rates | No MH area row in the downloaded archive | No measured BIS area series here | Archive dated 17 Dec 2026 | Not applicable | Whole-topic archive checked | This does not prove the currency has no official rate elsewhere | [Full count](../evidence/bis-bilateral-series.csv) |
| BIS effective exchange-rate index | No MH area row in downloaded EER archive | No measured index here | Archive dated 17 Dec 2026 | Not applicable | Whole-topic archive checked | No conclusion about other effective-index producers | [Full count](../evidence/bis-effective-series.csv) |
| Frankfurter v2 | USD present in sampled fiat currency catalogue | Daily reference-rate metadata start dates: USD: 1948-06-21; actual pair start may be later | Official source releases during day; no continuous FX stream | No monthly/daily cap; abuse throttle unspecified | One base/date or period to all selected quotes; NDJSON supported | Free API; underlying provider rights and pegged/derived-rate attribution matter | [API](https://frankfurter.dev/) · [currency list](https://api.frankfurter.dev/v2/currencies) |

The exact national FX dataset and higher-frequency pair history have not been inspected for Marshall Islands. [Folder 02](../../02-monetary-fiscal-and-sovereign/marshall-islands.md) locates national monetary/statistical publishers. [Worldwide free comparison](../price-ladder.md#zero-subscription-cost) includes official, no-key, broker and minute-bar alternatives; the currency-specific availability and right to display must still be checked.

## 3. Paid price points

The [worldwide ascending price ladder](../price-ladder.md#paid-price-points-ascending) lists 36 published plan/billing options from low-cost reference snapshots to enterprise services. No paid pair entitlement for **USD** was authenticated in this pass. Check vendor symbol inventory, country restrictions, oldest date, update cadence, response cap and client display rights before assigning a provider-specific price to this currency.

## 4. Acquisition and unresolved checks

1. Select an explicit pair and quotation direction, for example `USD/EUR`. Record any peg, dual currency, redenomination, parallel market or offshore/onshore split.
2. Download the relevant BIS series using the [CSV evidence](../evidence/bis-bilateral-series.csv), retaining `FREQ`, `CURRENCY`, `COLLECTION`, source/area and period. Check the original source notes and latest release date.
3. Get an official national fixing if available, preserving publication time, methodology and licence. Compare it with one source-attributed worldwide daily observation at a matching timestamp.
4. For minute or tick data, ask the vendor for an authenticated sample of the exact pair, first/last timestamp, missing-bar policy, quote side, maximum rows and product use rights.

[Companion monetary/fiscal page](../../02-monetary-fiscal-and-sovereign/marshall-islands.md) · [FX country index](../README.md) · [Methods](../coverage-and-method.md).
