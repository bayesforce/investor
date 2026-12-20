# Official issuer and event source catalogue

Research snapshot: **19 December 2026**. A source route establishes where a filing can be found, **not** that every historical filing has been downloaded or that Investor may redistribute it. Start with filing indexes, then documents, then normalized facts. When two sources differ, preserve both and resolve with filing/effective times.

## Shared identity, filings and paid normalization

| Route | What it provides | Access / limitation |
| --- | --- | --- |
| [GLEIF Global LEI Index](https://www.gleif.org/en/lei-data/lei-search/more-about-lei-search) | LEI and reported direct/ultimate accounting parents, status and exception reasons; Golden Copy and deltas. | Free; not a complete global beneficial ownership graph. [Terms](https://www.gleif.org/en/meta/lei-data-terms-of-use). |
| [OpenFIGI](https://www.openfigi.com/api/documentation) | Security identifiers, mapping across ticker/exchange/FIGI. | Free API quotas; explicitly include inactive/delisted searches where available. An identifier match is not proof of one legal entity. |
| [filings.xbrl.org](https://filings.xbrl.org/docs/api) | Searchable ESEF filing index and report links across participating European official storage mechanisms. | API page size max 1,000; bulk index recommended. [Coverage caveat](https://filings.xbrl.org/docs/about): federated submissions are not a guaranteed complete EU archive. |
| [FactSet Global Filings](https://developer.factset.com/api-catalog/global-filings-api), [LSEG Filings](https://developers.lseg.com/en/api-catalog/refinitiv-data-platform/filings-API) | Commercial cross-market indexing, document retrieval/metadata and normalization. | Contract, history and redistribution quote; source filing still needed for audit. |

## The first six markets

| Market | Official route and likely material | Practical acquisition / limit |
| --- | --- | --- |
| US | [SEC EDGAR submissions/XBRL APIs](https://www.sec.gov/search-filings/edgar-application-programming-interfaces): 10-K/10-Q, 8-K/exhibits, proxy, insider/large-holder filings, foreign issuer forms. | Free unauthenticated API and nightly bulk ZIPs; [fair access](https://www.sec.gov/about/developer-resources) max 10 requests/second and declared bot identity. Submissions index is a starting point, not the content of every exhibit. |
| India | [SEBI corporate filing directory](https://www.sebi.gov.in/curation/corporate_filings.html) links NSE/BSE results, events, governance, insider and shareholding filings; [NSE shareholding pattern](https://betanseapi.nseindia.com/companies-listing/corporate-filings-shareholding-pattern). | Public download/web routes; validate exchange-specific API/file access, reporting period, revised filing and terms. BSE and NSE may show the same issuer disclosure with different IDs. |
| Mainland China | [SSE listed-company announcements](https://english.sse.com.cn/markets/equities/announcements/) and [CNINFO](https://www.cninfo.com.cn/) disclosure search, operated by an SZSE-owned company; annual/interim and material-event filings. | Public portals, primarily Chinese full text. CNINFO's own page describes itself as the SZSE official disclosure website. Verify licensed bulk interface, announcement category, refile/cancellation and share class before automating. |
| UK | [FCA National Storage Mechanism](https://www.fca.org.uk/markets/primary-markets/regulatory-disclosures/national-storage-mechanism) stores regulated reports; [Companies House API](https://developer.company-information.service.gov.uk/get-started) for legal registry, officers and PSC. | NSM free view/download and CSV export; Companies House free API states [600 requests/5 minutes](https://developer.company-information.service.gov.uk/developer-guidelines). NSM, RNS/PIP dissemination and corporate registry are different systems. |
| Japan | [JPX TDnet](https://www.jpx.co.jp/english/equities/listing/disclosure/tdnet/) for timely disclosures; [FSA EDINET API v2](https://disclosure2dl.edinet-fsa.go.jp/guide/static/disclosure/download/ESE140206.pdf) for statutory reports/XBRL/PDF. | TDnet public view; [legacy TDnet API](https://www.jpx.co.jp/english/markets/paid-info-listing/tdnet/02.html) lists JPY 70,000/month base plus document-volume fees. The [new J-Quants Pro TDnet API](https://www.jpx.co.jp/english/corporate/news/news-releases/6020/20261117-01.html) launched Nov 2026 with fixed price and five-year documents; obtain current quote. EDINET needs API key; keep source identities separate. |
| Brazil | [CVM open data portal](https://dados.cvm.gov.br/pages/novidades) for periodic DFP/ITR, reference forms, auditor and insider datasets; B3 announcements/actions. | Open CSV files support batch acquisition; verify historical schema revisions and amended filings. B3 market notices are separate from CVM statement datasets. |

## Expanded markets: Americas and Europe

| Market | Official source | What to collect / unresolved |
| --- | --- | --- |
| Canada | [SEDAR+ document search](https://www.sedarplus.ca/csa-party/relay.html?target=csa-party&url=https%3A%2F%2Fwww.sedarplus.ca%2Fcsa-party%2Fservice%2Fcreate.html%3FtargetAppCode%3Dcsa-party%26service%3DsearchDocuments) and TMX notices. | Prospectuses, financial statements and continuous disclosure. Public search exists; bulk API, machine readability and redistribution unverified. |
| France | [Euronext company releases](https://live.euronext.com/en/markets/paris/company-news), [cash market notices](https://www.euronext.com/en/products-services/cash-market-notices), national official storage/ESEF. | Separate issuer press release, exchange action and statutory filing. Euronext machine-readable notice delivery is an SFTP add-on, quote needed. |
| Germany | [filings.xbrl.org ESEF index](https://filings.xbrl.org/docs/api), issuer IR and Deutsche Börse market notices. | ESEF annual statements do not cover all ad hoc events; identify German official disclosure mechanism and licensed bulk route before ingestion. |
| Netherlands | [Euronext releases/notices](https://live.euronext.com/en/listview/company-press-releases-by-mkt), ESEF index and issuer IR. | Check Dutch statutory filing route and whether each event is regulatory or merely a press release. |
| Switzerland | [SIX official notices](https://www.six-group.com/en/market-data/news-tools/official-notices.html), issuer ad hoc release pages. | [SIX ad hoc rules](https://handbooks.six-group.com/en/investor-relations/regulatorisches-umfeld-regelwerk-und-reporting-six/ad-hoc-publizitaet) require issuer website release; a centralized historical full-text feed is a separate rights question. |
| Spain | [CNMV issuer official registers](https://www.cnmv.es/portal/menu/registros-oficiales-emisores?lang=en), BME market notices, ESEF. | Regulated information, relevant events, annual accounts. Determine automated download method and revision semantics. |
| Italy | [Euronext notices](https://www.euronext.com/en/products-services/cash-market-notices), issuer filings/ESEF. | Separate Borsa Italiana operational notices from issuer statutory report. National filing/bulk interface needs further validation. |
| Sweden | [Nasdaq Nordic market notices](https://www.nasdaq.com/products/data/nordic-baltic/historicalview), issuer IR and national regulated disclosures. | HistoricalView is market-data history, not a complete free filing index; identify the issuer-disclosure feed and rights separately. |

## Expanded markets: Asia-Pacific, Middle East and Africa

| Market | Official source | What to collect / unresolved |
| --- | --- | --- |
| Hong Kong SAR | [HKEXnews listed-company search](https://www3.hkexnews.hk/search/eps/EPSSearch.html). | Annual/interim reports, announcements, shareholding and cancelled/reissued documents. Search guidance says use current and delisted securities; bulk API/licence unverified. |
| Taiwan | [TWSE description of MOPS](https://wwwc.twse.com.tw/en/about/company/service.html). | Material information, monthly revenue, statements, board/holder changes, governance and CSR. Verify MOPS/TPEx API, language and permitted bulk access. |
| South Korea | [OpenDART](https://opendart.fss.or.kr/intro/main.do). | Original XML reports, major disclosures, statements, large shareholders; API key and API-specific limits. |
| Australia | [ASX announcements search](https://www.asx.com.au/markets/trade-our-cash-market/announcements) and [ComNews](https://www.asx.com.au/connectivity-and-data/information-services/company-news). | Public PDF history; official real-time complete news feed is subscribed and includes metadata. Match price-sensitive flag and correction notice. |
| Singapore | [SGX company announcements](https://www.sgx.com/securities/company-announcements?value=Z74) and [historical data service](https://www.sgx.com/data-connectivity/historical-data). | Statements, annual reports, actions and company news. Historical/bulk delivery by order form; quote and rights. |
| Indonesia | [IDX XBRL reporting](https://www.idx.co.id/en/listed-companies/xbrl) and issuer reports. | XBRL financial reports exist; test bulk report download, language, revision and event-document coverage. |
| Malaysia | [Bursa Information Services guidelines](https://www.bursamalaysia.com/sites/5d809dcf39fba22790cad230/assets/6440f97839fba259236ba5ba/ISLA_Guidelines_V1.1_01_Apr_2023.pdf). | Public announcements; all-company CAG feed/authorized vendors require an Information Services Licence Agreement. |
| Thailand | [SET company news](https://www.set.or.th/en/market/news-and-alert/news). | Material notices, company/financial reports and actions; public portal exists, bulk feed and rights unverified. |
| Saudi Arabia | [Saudi Exchange market-data services](https://www.saudiexchange.sa/wps/portal/saudiexchange/trading/market-services/market-information-services/market-data?locale=en) and issuer announcement portal. | Reports and events are public-facing; exact historical filing API, Arabic/English completeness and vendor contract need testing. |
| United Arab Emirates | [ADX MCP plans](https://www.adx.ae/market-data-services/model-context-protocol/adx-mcp-plans) include announcements/actions/XBRL; DFM issuer portal separately. | ADX tool quotas do not cover DFM. Validate format, full history, effective dates and app rights at each venue. |
| South Africa | [JSE SENS/Company Financials Live](https://marketdataconnect.jse.co.za/pages/Company-Financials-Live). | SENS financial results and structured licensed metrics; distinguish public PDF announcement from paid structured/distribution feed. |
| Türkiye | [KAP public disclosure platform](https://www.borsaistanbul.com/en/companies/public-disclosure-platform). | Electronic signed company notices, financials and general-information form; test KAP export/API and revised disclosures. |
| Mexico | [BMV databases/web services](https://www.bmv.com.mx/en/information-products/databases). | Issuer/financial products and relevant events; identify regulator and BIVA complementary filings, priced API and history. |

## Extraction gates

For each jurisdiction, fetch a recent annual report, a restated report, an action with several dates, a governance change and a delisted issuer. Record document ID, language, format, publication timestamp, revision link, source URL, actual API/bulk limit and commercial use right. The rows above are **source leads**, not claims that this full test matrix passed. Do not convert missing routes into “no disclosure”; they are open research gaps.
