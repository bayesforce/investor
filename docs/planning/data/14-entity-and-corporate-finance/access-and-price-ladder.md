# Entity, action and filing access ladder

Research snapshot: **19 December 2026**. Prices are native monthly invoices before tax and venue/business-use fees. A public document, an API and a licensed redistributed feed are different products. This is an ascending list of **evidenced prices**; it does not invent empty brackets or imply that a monthly subscription grants all countries.

## Zero subscription cost

| Route | Coverage / freshness | Quota / payload | What is still missing |
| --- | --- | --- | --- |
| [SEC EDGAR APIs and nightly bulk](https://www.sec.gov/search-filings/edgar-application-programming-interfaces) | US filer submissions and tagged facts in near-real time, nightly bulk archives. | [10 requests/sec fair access](https://www.sec.gov/about/developer-resources); use ZIP for scale. | Global issuers outside SEC filing population, normalized event extraction and all exhibits. |
| [GLEIF Golden Copy/deltas](https://www.gleif.org/en/lei-data/gleif-golden-copy/download-the-golden-copy/) | Global LEI identity and reported Level-2 parents; bulk files. | Free download; no fixed API rate asserted here. | Not all firms have LEIs; direct/ultimate accounting parent is not full beneficial ownership. |
| [OpenFIGI](https://www.openfigi.com/api/documentation) | FIGI/security mapping and identifier crosswalk. | Mapping 25/min × 10 jobs without key, 250/min × 100 jobs with key; up to 15,000 results/job. | Full issuer action/filing history and a guaranteed delisted search without query options. |
| Official national filing portals | [CVM CSV](https://dados.cvm.gov.br/pages/novidades), [OpenDART](https://opendart.fss.or.kr/intro/main.do), [EDINET](https://disclosure2dl.edinet-fsa.go.jp/guide/static/disclosure/download/ESE140206.pdf), [FCA NSM](https://www.fca.org.uk/markets/primary-markets/regulatory-disclosures/national-storage-mechanism), [HKEXnews](https://www3.hkexnews.hk/search/eps/EPSSearch.html), [KAP](https://www.borsaistanbul.com/en/companies/public-disclosure-platform) and others in [catalogue](source-catalogue.md). | Portal, file, registration or API-specific. US/UK limits cannot be applied to other regulators. | Machine-readable full-text, older archives and redistribution vary; test each. |
| [Companies House API](https://developer.company-information.service.gov.uk/get-started) | UK legal registry, officers, persons with significant control and filings. | [600 requests/5 min](https://developer.company-information.service.gov.uk/developer-guidelines) with account/API key. | Exchange-listed security identity, RNS event history and all economic ownership. |

## JPY 70,000/month plus document-volume charge: legacy JPX TDnet API

| Scope | Entitlement and charge | Use condition |
| --- | --- | --- |
| Japan timely issuer-disclosure index and PDF/XBRL, past five years. | [Legacy tariff](https://www.jpx.co.jp/english/markets/paid-info-listing/tdnet/02.html): JPY 70,000 base; first 300 documents/month included, 301–2,000 adds JPY 50,000, higher brackets add more. | Site describes potential third-party redistribution; contract and current channel choice must be checked. |

## Quoted / negotiated

| Route | Incremental value | Price status |
| --- | --- | --- |
| [J-Quants Pro TDnet API](https://www.jpx.co.jp/english/corporate/news/news-releases/6020/20261117-01.html) | Corporate Japan disclosure access with fixed-price five-year document history and higher retrieval capacity. | Current fixed price and redistribution options require inquiry; compare against legacy fee at expected volume. |
| [ASX ComNews](https://www.asx.com.au/connectivity-and-data/information-services/company-news), [Bursa all-company CAG](https://www.bursamalaysia.com/sites/5d809dcf39fba22790cad230/assets/6440f97839fba259236ba5ba/ISLA_Guidelines_V1.1_01_Apr_2023.pdf), [Euronext notices SFTP](https://www.euronext.com/en/products-services/cash-market-notices), [SGX history](https://www.sgx.com/data-connectivity/historical-data) | Timely/full-market delivery, machine metadata, corrections or historical archives. | Obtain quote, contract and display/non-display rights by venue. |
| [FactSet Global Filings](https://developer.factset.com/api-catalog/global-filings-api), [LSEG Filings](https://developers.lseg.com/en/api-catalog/refinitiv-data-platform/filings-API) | Multi-jurisdiction indexing, documents and normalization. | Enterprise quote and reuse rights; source filing remains authoritative. |

The operational cost of free filings is nonzero: discovery, language/OCR, document versioning, entity resolution and review. Measure those costs per 1,000 filings before deciding a paid normalizer is cheaper. Collect original source IDs and terms in every trial.
