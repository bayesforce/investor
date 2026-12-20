# Logical consumption data model

This is a collection/normalization plan. Collectors and scheduling belong in **Investor**; database schema and migrations belong in **bayesforce-data**. The model must preserve the original observation before any category or currency conversion.

| Entity | Minimum fields | Why |
| --- | --- | --- |
| Source release | Publisher, dataset/table, source URL, downloaded file/hash, release/retrieval timestamps, licence, revision status | Backtesting against what was known at the time and auditing reuse. |
| Observation geography | Country/ISO, subnational area, urban/rural, consumer residence, merchant location, market region | UK survey versus GB retail, resident household versus local merchant sale and visitor spend differ. |
| Measure | National accounts, budget-survey expenditure, retail turnover/volume, food supply, payment value/count, search/visit index, confidence | A single “consumption” flag would mix cash spending with proxies and physical availability. |
| Product/purpose taxonomy | Original product code, COICOP **1999 or 2018**, NAICS/retailer class, FBS item, merchant category, versioned concordance | Category breaks and many-to-many mappings must be visible. |
| Observation | Value, original unit/currency, price basis (nominal/real/PPP), denominator (person/household/consumer unit), period, frequency, seasonal adjustment, source flag | Same number can be a USD amount, index level, percent share, kg/person or kcal/day. |
| Survey slice | Survey wave, fieldwork dates, weighting, sample population, income/consumption fractile, age/household type, recall/imputation and standard error | Distribution claims need representative weights and uncertainty. |
| Transaction-panel slice | Network, merchant category, channel, count/value, cardholder/merchant geography, coverage share, reversal/refund treatment | Payment adoption and panel selection change independently of consumption. |
| Derived metric | Formula, input observation IDs and vintages, FX/PPP/deflator source, aggregation and concordance version | Category shares and real growth must be reproducible. |

## Examples of distinct keys

- WDI: `country + WDI indicator + calendar year + source release`, e.g. nominal household+NPISH current USD versus real per-person USD. Do not overwrite 2024 data when WDI revises the series; retain vintages.
- Eurostat: `geo + COICOP version + purpose code + year + unit=PC_TOT + release`. `CP12` in COICOP 1999 does not necessarily represent the same bucket as `CP12` in COICOP 2018.
- FAOSTAT: `area code + FBS item code + element code + year + unit + flag + release`. `Food supply quantity` and `Production` have different meanings even for the same cereal item.
- Retail: `seller geography + industry/product group + month + value/volume + adjustment + base year + release`. Record whether the index level is 2022=100 or another base.
- Survey: `wave + population + region + household category + expenditure category + statistic + weight method`; separately store published table aggregates and restricted unit data.
- Payment: `rail/network + merchant category + cardholder geography + merchant geography + period + count/value + coverage`; P2P transfers remain separately typed.

## Quality gates

1. Never add household consumption to retail sales or payment volume. Their universes overlap and differ.
2. Check that the 13 broad COICOP 2018 shares total approximately 100% **within the same country and year**. Allow rounding and published missing categories, but flag a major gap. Do the same separately for 12-division COICOP 1999.
3. Flag a source/base/classification change before computing growth. A survey wave is not a monthly time series merely because respondents reported monthly spending.
4. Keep nominal and real series separate. Preserve the deflator and chain-base method for an inflation-adjusted series; do not deflate a category with headline CPI without labeling the approximation.
5. Retain survey uncertainty, weighting and imputation. A missing category is unknown, not a zero household preference.
6. Mark older evidence explicitly. The selected food-balance rows for Cuba, Nicaragua and North Korea end before 2024; some WDI latest years are 2024 even when national monthly data exist.
