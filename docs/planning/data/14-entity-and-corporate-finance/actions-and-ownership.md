# Actions, management evidence and ownership

## Capital actions need several dates and terms

| Event | Terms | Historical consequence |
| --- | --- | --- |
| Dividend | Amount/share, currency, declared/ex/record/payment dates, ordinary/special, final status. | Total-return adjustment depends on tax and reinvestment convention; raw close remains raw. |
| Split/consolidation/bonus | Ratio, class, ex/effective date, fractions. | Adjust per-share quantities in a derived series, preserving raw prints. |
| Rights | Subscription ratio/price, ex/record, rights trading, take-up. | Value moves between share and right; simple split factor may fail. |
| Buyback/tender | Authorization, execution, treasury shares versus retirement. | Authorization is not completed share reduction. |
| Spin-off/demerger | Parent/child IDs, distribution ratio, cash in lieu, legal/listing dates. | Preserve successor securities and explicit combined-history method. |
| M&A/delisting | Consideration, election, approvals, final trade, cancellation and successor. | Missing prices after delisting are not zero return; record exit consideration. |

[SEC filings](https://www.sec.gov/search-filings/edgar-application-programming-interfaces), [Euronext notices](https://www.euronext.com/en/products-services/cash-market-notices), [ASX ReferencePoint](https://www.asx.com.au/connectivity-and-data/information-services/reference-data.html), [SGX historical/reference](https://www.sgx.com/data-connectivity/historical-data) and [India's SEBI filing directory](https://www.sebi.gov.in/curation/corporate_filings.html) offer different action terms. Reconcile issuer announcement with exchange operational date.

## Contracts, litigation and calls

Capture counterparties, product/segment, geography, amount, term and cancellation conditions only when the filing states them. Material contracts may be redacted; nonmaterial contracts may never be disclosed. A lawsuit allegation is not a finding. Keep court docket, parties and outcomes separately from issuer summaries.

For earnings calls, retain speaker, questioner, page/audio timestamp and fiscal period. Classify actual result, guidance, aspiration, explanation, analyst question and management answer. A target needs metric, unit, target date, scope, scenario and assumptions; track reaffirmation, revision or withdrawal. IR sites sometimes publish free decks and recordings, but no uniform global archive exists. Third-party transcript text may have recognition errors, revisions and redistribution restrictions.

Japan has a specific [JPX/SCRIPTS Asia Investor Transcript Service](https://www.jpx.co.jp/english/equities/listed-co/services/ir/) for Japanese and English event transcripts and audio, including Q&A. It is a service to evaluate for rights and coverage, not evidence that every issuer call is freely available.

## Ownership comprises different measures

| Dataset | Observable | Cannot infer |
| --- | --- | --- |
| Promoter/large-holder filings | Periodic positions, threshold crossings and pledges; [SEBI directory](https://www.sebi.gov.in/curation/corporate_filings.html), [NSE shareholding](https://betanseapi.nseindia.com/companies-listing/corporate-filings-shareholding-pattern). | All underlying beneficial holders continuously. |
| Insider filings | Reported officer/director dealings, with lag; e.g. SEC Forms 3/4/5. | All linked trades or immediate intent. |
| Institutional portfolios | US 13F and other filing snapshots. | Exact intraperiod trades, short books or real-time owner changes. |
| Aggregate foreign/domestic flows | Market/sector flows, for example [NSDL FPI reports](https://pilot.fpi.nsdl.co.in/Reports/ReportsListing.aspx). | Company-specific FPI/DII holdings without separate company-level evidence. |
| LEI parent data | Reported direct/ultimate accounting-consolidation parents. | Complete economic control or every subsidiary. [GLEIF](https://www.gleif.org/en/lei-data/lei-search/more-about-lei-search) |

Store shares, percent, as-of date, filing date, holder/security IDs, direct/beneficial/nominee basis, pledge units and disclosure threshold. A register position is a **stock**; foreign investor purchases during a month are a **flow**. Missing holder identity remains unknown.
