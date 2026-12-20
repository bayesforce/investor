# United Arab Emirates — foreign exchange data

Reviewed **19 December 2026**. Geography key **ARE**; ISO-2/BIS candidate area **AE**. Current snapshot currency code(s): **AED**. This is a currency crosswalk, not a claim that every currency pair trades in this country or that the code applied throughout its history.

## 1. Currency and evidence

The first bilateral comparison is **USD/AED**. Compute a reciprocal or cross only when quote time and units match. For monetary/fiscal context, see the [companion country page](../../02-monetary-fiscal-and-sovereign/united-arab-emirates.md).

## 2. Zero subscription cost

| Vendor / product | Pair or currency coverage | Resolution and historical depth | Freshness / publication | Quota / concurrency | Maximum per request or file | Access, licence and billing conditions | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BIS bilateral USD rates | BIS area AE; current code(s) AED; check any older currency regime | Frequencies in area: D, M, Q, A. Daily: AED 1994-01-03–2026-12-14 (10,636 observations). Monthly average: AED 1966-01–2026-11 | Public bulk file reviewed 17 Dec 2026; weekly dataset update | No public API key or stable day quota established | One complete topic ZIP (10.4 MB compressed in sample); SDMX filtered requests | Free historical/statistical use under BIS terms; no minute prices | [Area series](../evidence/bis-bilateral-series.csv) · [BIS](https://data.bis.org/topics/XRU) |
| BIS effective exchange-rate index | Area AE; trade-weighted basket, not a bilateral pair | D, M; daily N/B 1996-04-11–2026-12-15 | Public bulk reviewed 17 Dec 2026 | No numeric API quota published | Whole-topic ZIP, 6.7 MB compressed in sample | Preserve nominal/real and broad/narrow basket | [Series](../evidence/bis-effective-series.csv) · [BIS EER](https://data.bis.org/topics/EER) |
| Frankfurter v2 | AED present in sampled fiat currency catalogue | Daily reference-rate metadata start dates: AED: 1992-03-25; actual pair start may be later | Official source releases during day; no continuous FX stream | No monthly/daily cap; abuse throttle unspecified | One base/date or period to all selected quotes; NDJSON supported | Free API; underlying provider rights and pegged/derived-rate attribution matter | [API](https://frankfurter.dev/) · [currency list](https://api.frankfurter.dev/v2/currencies) |

The exact national FX dataset and higher-frequency pair history have not been inspected for United Arab Emirates. [Folder 02](../../02-monetary-fiscal-and-sovereign/united-arab-emirates.md) locates national monetary/statistical publishers. [Worldwide free comparison](../price-ladder.md#zero-subscription-cost) includes official, no-key, broker and minute-bar alternatives; the currency-specific availability and right to display must still be checked.

## 3. Paid price points

The [worldwide ascending price ladder](../price-ladder.md#paid-price-points-ascending) lists 36 published plan/billing options from low-cost reference snapshots to enterprise services. No paid pair entitlement for **AED** was authenticated in this pass. Check vendor symbol inventory, country restrictions, oldest date, update cadence, response cap and client display rights before assigning a provider-specific price to this currency.

## 4. Acquisition and unresolved checks

1. Select an explicit pair and quotation direction, for example `USD/AED`. Record any peg, dual currency, redenomination, parallel market or offshore/onshore split.
2. Download the relevant BIS series using the [CSV evidence](../evidence/bis-bilateral-series.csv), retaining `FREQ`, `CURRENCY`, `COLLECTION`, source/area and period. Check the original source notes and latest release date.
3. Get an official national fixing if available, preserving publication time, methodology and licence. Compare it with one source-attributed worldwide daily observation at a matching timestamp.
4. For minute or tick data, ask the vendor for an authenticated sample of the exact pair, first/last timestamp, missing-bar policy, quote side, maximum rows and product use rights.

[Companion monetary/fiscal page](../../02-monetary-fiscal-and-sovereign/united-arab-emirates.md) · [FX country index](../README.md) · [Methods](../coverage-and-method.md).
