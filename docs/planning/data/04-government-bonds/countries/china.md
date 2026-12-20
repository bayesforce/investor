# China — national treasury bonds and local-government special bonds

Reviewed **19 December 2026**. Distinguish the **Ministry of Finance's national treasury bonds** from bonds issued by local governments, policy banks, state-owned firms and the central bank. A local *special* bond can carry project-level disclosure that an ordinary national treasury bond does not.

## 1. Observed international baseline

| Source | Result | Interpretation |
| --- | --- | --- |
| [QPSD central-government securities](../evidence/world-bank-qpsd-country-coverage.csv) | **2009Q4–2026Q1**, 46 non-null quarters; selected general-government series returned no value | Central stock sample does not cover every local obligation |
| [BIS DSS central-government security positions](../evidence/bis-dss-country-coverage.csv) | Annual **2011–2025**, 15 filtered rows; no quarterly row under the strict `S1311`/`F3` position filter | The BIS filter is narrow; absence of a quarterly row says nothing about individual CGBs |

## 2. Acquire bond and market records

| Stage | Public route | Fields | Boundary / access issue |
| --- | --- | --- | --- |
| National issuance | Ministry of Finance auction/calendar releases and [ChinaMoney treasury bond pages](https://www.chinamoney.com.cn/english/bdInfoMessage/?bondDefinedCode=adcji60015) | Issuer, bond code, ISIN, issue/reissue date, planned/actual amount, coupon and maturity | The shown [2026 treasury example](https://www.chinamoney.com.cn/english/bdInfoMessage/?bondDefinedCode=adcji60015) has code `260015` and ISIN `CND1000BFS91`; it proves a public detail page, not a bulk entitlement |
| Registration and cash-flow events | Central depository/clearing and ChinaMoney disclosures | Outstanding amount, registration, coupon payment, redemption, reopened principal | Legal/market publication routes and full historic machine access require separate tests |
| Interbank prices | [CFETS ChinaMoney bond market](https://www.chinamoney.com.cn/english/prdbmkcbt/) | Selected quote/trade/yield data, session and instrument | Venue data and redistribution are licensed; do not treat a public screen as an unrestricted feed |
| Local-government issues | [China Local Government Bond Information Disclosure Platform](https://www.celma.org.cn/) | Local issuer, general/special bond, offering notice, project information, rating and use changes | Separate issuer and purpose model; public documents may be PDF/ZIP/RAR and Chinese-language only |

The [ChinaMoney example](https://www.chinamoney.com.cn/english/bdInfoMessage/?bondDefinedCode=adcji60015) reports **2026 issue and reissue events for one ISIN**. Count those as multiple issuance events for one security, not separate bonds. Preserve onshore CNY denomination and classify policy-bank or corporate bonds away from the Ministry of Finance's obligations.

## 3. Purpose: where China has unusually granular disclosure

Ordinary national treasury issuance should be explained through central budget, financing and debt-management documents; the security master alone does not identify a project. Local **special-purpose bonds** can be more specific: a [Shenzhen 2026 disclosure](https://www.celma.org.cn/fxqgg/71501.jhtml) lists project information and financing material, while a [Chongqing amendment notice](https://www.celma.org.cn/zdsxpl/61255.jhtml) shows that planned project use may later change. Store the initial programme, each project allocation and each amended disclosure with date and source. A local general bond may still be broadly budget-financing; do not infer every local bond is earmarked.

## 4. Immediate collection sequence

1. Build a national CGB security master from MOF and ChinaMoney terms, comparing code, ISIN and reopening history.
2. Record auction/placement and settlement separately; reconcile outstanding stock with depository/MOF totals.
3. Treat CFETS secondary data as a separate licensed price source.
4. For local special bonds, parse disclosure attachments and subsequent amendments, retaining the named local issuer and project ledger.

[Source catalogue](../source-catalogue.md) · [State/local issuer guide](../subnational-bonds.md) · [Data model](../data-model.md) · [Companion fiscal profile](../../02-monetary-fiscal-and-sovereign/china.md).
