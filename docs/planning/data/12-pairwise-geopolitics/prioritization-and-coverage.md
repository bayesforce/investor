# Selecting which country pairs deserve attention

**First-pass design, 19 December 2026.** The objective is to allocate research and update effort. The priority bucket is an **editorial queue**, not a forecast or a calibrated index of geopolitical risk. It must not be shown as a diplomatic “friendliness” score.

## Population of pairs

Use a sorted country/economy ID pair (`min(ISO3)–max(ISO3)`) so each unordered dyad appears once. Generate the full matrix only after the roster is fixed. Investor's existing **199** statistical geographies yield **19,701** possible unordered dyads; the user's proposed **190** would yield **17,955**. Some roster members are separately reported economies, while sources may use political or customs territories. Preserve a crosswalk instead of silently removing or merging Hong Kong, Macao, Kosovo, Taiwan, Palestine or the Holy See.

## Two independent questions

| Question | Meaning | Example of a high value |
| --- | --- | --- |
| **Salience / exposure** | How much could a change in this relationship transmit to people, output, prices, supply chains, assets or security? | Large directional trade, a single-source critical input, shared border/river, sanctions, conflict or a strategic corridor. |
| **Current relationship state** | What are the dated facts about cooperation, competition, restrictions and conflict? | A treaty and a sector-specific restriction may both be in force. Do not collapse them into “good” or “bad”. |

For screening, retain **absolute size** and **dependence on each side**. A $1 billion flow can be tiny for one economy and critical for another. Record product concentration, substitutability and time-to-replace, not just gross bilateral totals. A low goods number can miss services, finance, transshipment and third-country production chains.

## Candidate triggers and initial buckets

| Bucket | When to put a pair on the research queue | Review cadence after evidence exists |
| --- | --- | --- |
| **P0 — immediate deep profile** | Any documented high-consequence trigger: active armed conflict or major restrictions, a material single-source energy/food/technology/defence link, a large share of **either** side's trade/finance/migration, or a systemic route/chokepoint exposure. Large economies can qualify by absolute effect even when bilateral shares are modest. | Monitor primary policy/event sources as issued; refresh measurable flows at their publication cadence. |
| **P1 — standing profile** | Neighbours, key trade/investment/migration partners, formal agreement/corridor pairs or strategically consequential pairs without a current P0 trigger. | Quarterly or when a verified event changes a relationship. |
| **P2 — targeted review** | A plausible sectoral, diplomatic or regional link that general trade rankings may miss; also useful for “why does this pair matter?” examples. | Recheck when new data or events arrive. |
| **P3 candidate — possible low direct exposure** | No obvious high-priority trigger from the **initial editorial screen**. This is a **hypothesis**, not a finding of negligible relations. | Validate enough independent datasets before applying any low-direct-exposure label. |
| **Unknown** | Reporter, period or identifier gaps prevent a meaningful determination. | Improve source coverage. Never turn missing data into a zero. |

The [seed sheet](pairs/priority-seeds.csv) includes every example raised in the discussion. `IND–MNG` is deliberately **P2**, not “none”: [India's foreign ministry describes a strategic partnership](https://www.mea.gov.in/Images/CPV/38005_Final-MEA-AR-2023-English.pdf), even though the [sampled 2024 Comtrade preview](evidence/comtrade-preview-examples.csv) shows modest goods trade. `TUV–PNG` is a **regional review**, not assumed negligible. Neither a land border nor a large population is sufficient to claim a pair is cooperative; conflict can be the reason for salience.

## Evidence required before saying “low direct exposure”

For a proposed P3 pair, check at least **three comparable recent years** of bilateral goods from both reporter and mirror if available; services if published; direct/portfolio investment and banking by counterpart; migration/refugees and remittances; agreements, official restrictions and sanctions; security/aid/arms links; and critical supply or shared route/river exposure. Check both **absolute** and **relative** thresholds. Record which dimensions were unavailable. A low-direct-exposure conclusion must have a stated observation window and expiry date, because one new event can overturn it. It cannot mean “no relationship” or “no indirect economic impact.”

Do not add arbitrary point weights yet. First build separate dimension measures and flag deterministic triggers. Later, calibrate any composite ranking against **observed market/sector disruptions and reviewed case outcomes**, with transparent backtesting and false-negative analysis. The most costly false negative may be a small exporter that supplies a hard-to-replace input.

## A practical sequence

1. Fix the 190-country selection or explicitly adopt Investor's existing 199 statistical-geography roster.
2. Create an exhaustive unordered dyad manifest, then attach **directed** observations and each source's reporter/partner code mapping.
3. Start P0/P1 profiles from the seed sheet; screen remaining dyads using trade, geography, finance, migration, treaties and dated events.
4. Require a human/source review for every “low direct exposure” classification and every counterintuitive high-priority pair.
5. Join dyads to [country](../01-real-economy-and-demographics/README.md), [trade](../09-trade-and-external-flows/README.md), [sector](../10-sectoral-decomposition/README.md) and [place/route](../11-geography-and-place/README.md) data. A route or product may connect more than two countries; retain that graph structure.
