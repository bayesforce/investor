# Household expenditure, category mix and distribution

## Three complementary measures

| Question | First free source | What to capture | Caution |
| --- | --- | --- | --- |
| How large is household demand? | [WDI annual household+NPISH indicators](../evidence/wdi-household-consumption-latest.csv), national accounts | Current local currency/USD, real volume, PPP, per capita, GDP share, revision date | Household+NPISH is not household cash spending. A PPP dollar is not a market FX dollar. |
| What does it buy? | [Eurostat COICOP 2018](../evidence/eurostat-consumption-shares-coicop2018-latest.csv), [OECD](https://data-explorer.oecd.org/), [BEA PCE product detail](https://www.bea.gov/data/consumer-spending/main), national budget tables | Food, housing, transport, health, services and discretionary category amount/share | COICOP 1999 and 2018, BEA PCE and survey-specific baskets have different mappings. |
| Who is buying? | Household expenditure surveys and [World Bank PIP](https://pip.worldbank.org/use-pip) | Income/consumption quantile, rural/urban, age, region, family type, weights and uncertainty | Surveys arrive slowly, may miss wealthy/poor extremes and include in-kind/imputed values. PIP welfare distribution is not category spending. |

The [World Bank ICP 2021](https://www.worldbank.org/en/programs/icp/data) supplies a broad cross-country benchmark at **45 published expenditure headings**. It is powerful for comparing the *structure and price level* of 2021 consumption across countries; it cannot say whether restaurant demand rose this month. The [Global Consumption Database](https://datacatalog.worldbank.org/search/dataset/0061549/global-consumption-database-2010-version-2014-03) provides income-segment and urban/rural category patterns for 92 lower/middle-income countries, but its observations are **2010**, not a live baseline.

## Six initial markets

| Market | Best category/distribution route | Frequency and unit | Specific issue |
| --- | --- | --- | --- |
| India | [HCES 2023–24](https://esankhyiki.mospi.gov.in/catalogue-main/catalogue?product=HCES) published state/UT rural/urban category tables, [NADA unit data](https://microdata.gov.in/NADA/index.php/home); MoSPI national-accounts PFCE | HCES monthly per-capita consumption expenditure for survey period; PFCE quarterly/annual | HCES 2023–24 is a survey wave, not 2026 monthly spend. Separate with/without imputation and survey fractile. |
| US | [BEA PCE](https://www.bea.gov/data/consumer-spending/main) monthly product detail and state PCE; [BLS Consumer Expenditure](https://www.bls.gov/cex/pumd.htm) tables/microdata | PCE monthly seasonally adjusted annual rates in some tables; CE annual consumer-unit observations | PCE includes imputed/non-cash items and healthcare paid on behalf; CE interview/diary weighting differs. |
| China | [NBS](https://www.stats.gov.cn/english/) household income and consumption expenditure by purpose, urban/rural | Quarterly/annual releases, yuan per person | NBS retail sales is a separate seller-based measure; translate and preserve category changes. |
| UK | [ONS Family Spending workbook](https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/expenditure/datasets/familyspendingworkbook1detailedexpenditureandtrends) | Financial-year survey, average pounds per household per week, COICOP, income deciles/age/place | Revisions and survey error: ONS corrected standard errors for earlier editions in June 2026. |
| Japan | [FIES](https://www.stat.go.jp/english/data/kakei/) monthly item spending and [National Survey of Family Income, Consumption and Wealth](https://www.stat.go.jp/english/data/zenkokukakei/index.html) | Yen per household/month and periodic deep survey | FIES coverage differs between all-household and two-or-more-person tables; use proper household weight. |
| Brazil | [IBGE POF 2024–25](https://www.ibge.gov.br/estatisticas/sociais/populacao/48756-pof-pesquisa-de-orcamentos-familiares-2024-2025.html) first results, with [2017–18 microdata](https://www.ibge.gov.br/estatisticas/sociais/saude/24786-pesquisa-de-orcamentos-familia) for historical detail | Periodic household budget survey, BRL and household/person measures | The newer wave began publishing in November 2026; check which tables and microdata are actually released before using its finer categories. |

## A sound comparison

For a category chart, store both **amount** and **share of matched total**, original currency, nominal/real convention, COICOP revision, and whether the category is observed or derived. Plot each country's own category history with a source break marker. For income groups, use the survey's weights and report uncertainty. Do not add a household's in-kind food consumption to a retail merchant's sales: that counts different transactions and populations.
