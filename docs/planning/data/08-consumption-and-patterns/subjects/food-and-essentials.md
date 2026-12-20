# Food, essentials and physical consumption

Food balance sheets, household food spending and nutrition surveys answer **three different questions**. A food balance estimates supply available for human consumption after production, trade, stocks and non-food uses. A budget survey records a household's purchased and possibly own-produced food. A nutrition survey tries to measure what people actually eat.

## Free global baseline

The [FAOSTAT Food Balances bulk file](https://www.fao.org/faostat/en/#data/FBS) downloaded for this folder was updated **23 November 2026** and covers **2010–2024**. The [selected extract](../evidence/faostat-food-supply-selected-latest.csv) retains the latest nonblank year, source item and element code, value, unit and flag for ten food groups and two per-person measures. It has **3,439** rows across **181** roster geographies. The full file contains many more products and flows.

| Element | Unit | How to interpret it |
| --- | --- | --- |
| Food supply quantity | kg/person/year | Estimated product mass available for human food use, not kilos actually eaten. |
| Food supply energy | kcal/person/day | Energy implied by the food supply, not a dietary recall or person's intake. |
| Production, imports, exports, stock change, feed and processing | Tonnes or source unit | Inputs to a supply-utilization balance; they are not household purchases. |

The chosen food groups include cereals, roots, pulses, vegetables, fruits, meat, milk, oils and sugar, plus a grand total energy measure. Groups and detailed items can overlap; do not add a group to its child product. **All 3,439 selected balance rows carry flag `E` (estimated)**; keep that status visible. Tourist consumption, waste and food eaten away from home create additional differences between supply and survey figures.

FAOSTAT also releases [household survey-based apparent intake](../evidence/faostat-household-food-apparent-intake-latest.csv) and [individual dietary intake](../evidence/faostat-individual-food-intake-latest.csv). The downloaded 23 November 2026 releases yield **468** selected national food-group energy rows for **36** roster geographies and **65** rows for **five** geographies respectively. Both preserve the original survey label and year; neither is a current monthly panel. India's FAO household extract ends at a **2012** survey even though national MoSPI HCES 2023–24 exists. Brazil's selected individual intake comes from **2017–18**, while the POF 2024–25 first results are newer. Use the national source for the latest relevant detail.

## Country detail beyond the global file

- **India:** [HCES](https://esankhyiki.mospi.gov.in/catalogue-main/catalogue?product=HCES) reports state/UT, rural/urban, and food versus non-food MPCE, plus cereal quantities and values. Its [microdata portal](https://microdata.gov.in/NADA/index.php/home) supports weighted household analysis. Keep imputed values and recall windows explicit.
- **US:** [BLS Consumer Expenditure Survey](https://www.bls.gov/cex/pumd.htm) covers food at home and away, income groups and household characteristics. [USDA Food Availability](https://www.ers.usda.gov/data-products/food-availability-per-capita-data-system/) describes supply, while dietary surveys describe intake.
- **China:** NBS household expenditure and retail food/catering releases are different measures; an online-food retail growth rate is a subchannel, not all food consumed.
- **UK:** [ONS Family Spending](https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/expenditure/datasets/familyspendingworkbook1detailedexpenditureandtrends) splits food/beverages from restaurants by COICOP purpose and household income.
- **Japan:** [FIES](https://www.stat.go.jp/english/data/kakei/) publishes detailed monthly family-food items; household coverage and regional sampling matter.
- **Brazil:** [POF 2024–25](https://www.ibge.gov.br/estatisticas/sociais/populacao/48756-pof-pesquisa-de-orcamentos-familiares-2024-2025.html) first results and older POF microdata offer household food patterns; check table release stage before claiming 2024–25 microdetail.

For Investor, compare *spending share* on essentials with real income and prices, and use physical supply to explain food-sector conditions. A rise in food's budget share may be caused by price inflation, changed quantities, income shifts or survey-method changes. Preserve those explanations as separate hypotheses until the data resolve them.
