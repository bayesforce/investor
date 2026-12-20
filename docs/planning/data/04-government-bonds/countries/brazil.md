# Brazil — federal public debt and sustainable sovereign issues

Reviewed **19 December 2026**. The National Treasury Secretariat (STN/Tesouro Nacional) manages **federal public debt**. The Central Bank of Brazil/SELIC operates the domestic securities custody and auction infrastructure. Federal domestic securities, foreign-market sovereign issues, Tesouro Direto retail positions and obligations of states/municipalities need separate categories.

## 1. Observed international baseline

| Source | Result | Interpretation |
| --- | --- | --- |
| [QPSD central and general-government securities](../evidence/world-bank-qpsd-country-coverage.csv) | Both **2009Q3–2026Q2**, 68 non-null quarters | Aggregate nominal stock, not individual auction records |
| [BIS DSS central-government positions](../evidence/bis-dss-country-coverage.csv) | Quarterly **2018-Q1–2026-Q2**, 2,208 filtered rows; annual **1972–2025**, 155 rows | Multiple definitions/currency/valuation variants; pre-1994 currency regime matters |

## 2. National sources and granularity

| Stage | Official route | Available fact | Limit |
| --- | --- | --- | --- |
| Borrowing strategy | [Tesouro Transparente public debt portal](https://www.tesourotransparente.gov.br/temas/divida-publica-federal/estatisticas-e-relatorios-da-divida-publica-federal), Annual Financing Plan | Planned financing, instrument mix, maturity/risk limits, monthly report | Strategy version and planned vs executed amounts differ |
| Domestic issues/redemptions | [Emissões e Resgates da Dívida Pública Federal](https://www.tesourotransparente.gov.br/ckan/api/3/action/package_show?id=emissoes-e-resgates-divida-publica-federal) via public CKAN, plus STN/BCB auction notices | Primary-market issuance/redemption by operation type; price/yield and security where auction notice supports it | The named CKAN dataset is aggregated by operation type, **not automatically bond-by-bond**. Its [metadata](https://www.tesourotransparente.gov.br/ckan/dataset/48a31b6b-034a-473b-be7d-228be30437a1/resource/8bd48230-db6e-4e6b-8001-9117540ea32f/download/metadadosemissoeseresgatesdadpf.pdf) says about 20–30 days publication lag. |
| External sovereign issues | [Treasury CKAN external issuance dataset](https://www.tesourotransparente.gov.br/ckan/api/3/action/package_show?id=ds012) | List of sovereign external securities and characteristics from **1995** per portal description | XLSX export updated after operations; parse fields before assuming complete ISIN or cash-flow history |
| Outstanding, risk and retail | Monthly Federal Public Debt Report at [Tesouro Transparente](https://www.tesourotransparente.gov.br/temas/divida-publica-federal/estatisticas-e-relatorios-da-divida-publica-federal), [Tesouro Direto](https://www.tesourodireto.com.br/) | Stock, redemptions, average cost, holder/retail statistics and public retail prices | Retail offer/repurchase price is not a whole-market executable quote |
| Local public debt | [SICONFI/Tesouro Transparente](https://www.tesourotransparente.gov.br/) | State/municipal fiscal debt position and reporting | A subnational loan or debt figure is not proof of a tradable bond; identify actual issuer/instrument separately |

The [BCB public-debt FAQ](https://cdn-www.bcb.gov.br/conteudo/home-en/FAQs/FAQ%2006-Public%20Securities%20and%20Public%20Debt%20Management.pdf) distinguishes STN as debt manager from BCB as auction/custody operator. The domestic instrument family includes fixed, floating and inflation-linked securities; code, index, coupon formula, maturity and currency regime are required for valuation.

## 3. Why borrowed

Use the **Annual Financing Plan, monthly debt report, budget and actual financing** to explain ordinary federal issues and refinancing. Some direct placements have legally specified aims; the auction/CKAN summary alone is insufficient to assign one. Brazil's [Sovereign Sustainable Bond Framework](https://www.tesourotransparente.gov.br/publicacoes/brazils-sovereign-sustainable-bond-framework-arcabouco-brasileiro-para-titulos-soberanos-sustentaveis-ingles/2023/30), [pre-issuance indicative allocation](https://www.tesourotransparente.gov.br/publicacoes/pre-issuance-indicative-resource-allocation-report-relatorio-pre-emissao-com-alocacao-indicativa-de-recursos-ingles/2026/26) and [allocation/impact report](https://www.tesourotransparente.gov.br/publicacoes/allocation-and-impact-report-relatorio-de-alocacao-e-impacto-ingles/2025/26) give a documented route to eligible expenditure for the labelled subset. Distinguish *indicative* allocation from the later reported amount and impact.

## 4. Immediate collection sequence

1. Fetch CKAN package metadata and individual resources; parse domestic operation aggregates and external security records as separate products.
2. Add STN/BCB auction announcements/results and a security master for each domestic instrument.
3. Reconcile issuance, redemption, face/market stock and FX effects to the monthly debt report and aggregate QPSD/BIS.
4. Join sustainable issues to their framework and dated allocation/impact evidence; retain distinct state/municipal debt scope.

[Source catalogue](../source-catalogue.md) · [State/local issuer guide](../subnational-bonds.md) · [Data model](../data-model.md) · [Companion fiscal profile](../../02-monetary-fiscal-and-sovereign/brazil.md).
