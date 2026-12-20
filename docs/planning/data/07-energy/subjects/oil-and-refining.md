# Oil, petroleum products and refinery output

## Follow the physical chain

`Crude/condensate/NGL production → import/export and stocks → refinery feedstock intake → product output → product trade and demand.` Each arrow is a separate observation. **Crude production** does not equal refinery intake, especially in a country that imports crude. **Refinery output** is not all domestic fuel supply, because products are imported/exported, blended and stocked. The volume of finished products can differ from input volume through processing gain; product quality and density matter.

| Question | Best first free route | Frequency, payload and caveat | Deeper route |
| --- | --- | --- | --- |
| How much crude was produced? | [OWID annual production](../evidence/owid-energy-selected-latest.csv), [JODI primary CSV](../evidence/jodi-oil-2026-selected-latest.csv), [EIA](https://www.eia.gov/opendata/) and national ministries | OWID energy-equivalent TWh; JODI monthly thousand bbl/day; preserve crude versus NGL/total liquids | IEA MODS/field-by-field data, national field data, specialist estimates. |
| What crude entered refineries? | JODI `TOTCRUDE/REFINOBS`; [US EIA weekly petroleum](https://www.eia.gov/petroleum/supply/weekly/); [India PPAC](https://ppac.gov.in/production/crude-processing); [UK DESNZ ET 3.12](https://www.gov.uk/government/statistics/oil-and-oil-products-section-3-energy-trends); [Brazil ANP](https://www.gov.br/anp/pt-br/centrais-de-conteudo/dados-abertos/processamento-de-petroleo-e-producao-de-derivados) | JODI monthly country, EIA weekly US, PPAC/ANP monthly plant; India JODI March 2026 total is inconsistent and unassessed | Licensed refinery-level run estimates where official plant data are absent. |
| Which products were made? | JODI secondary `REFGROUT` for total products, gasoline, gas/diesel, jet/kerosene, LPG; EIA/PPAC/DESNZ/ANP | JODI monthly country; national files can add refinery/product detail | IEA monthly oil service and paid refinery intelligence. |
| What is operating capacity/utilization? | EIA weekly refinery input/utilization, national capacities and reports | Capacity can be calendar-day or stream-day; compare like periods | Plant-level operating/maintenance data from specialist vendors. |
| What are stocks and demand? | JODI primary/secondary, [EIA Weekly Petroleum Status](https://www.eia.gov/petroleum/supply/weekly/) | End-month stock versus within-month flow; EIA “product supplied” is a demand proxy | IEA monthly oil, commercial inventory surveys and port/ship data. |
| What are prices? | [World Bank monthly benchmarks](../evidence/world-bank-pink-sheet-energy-coverage.csv), EIA/FRED daily spot/retail where series exists | Benchmark grade and delivery basis explicit; no global universal crude price | Exchange futures, assessed physical grades, regional product prices and crack spreads. |

## Refinery-specific fields

Store refinery ID/owner and location, unit capacity, operating status, crude and non-crude feedstock input, output by product and grade, inventory, throughput period, processing gain/loss, and provisional/final release. A “crack spread” is a **derived margin proxy** from selected product and crude prices; it is not observed plant profit. A 3-2-1 crack also assumes a hypothetical yield mix. Actual net margin requires product yields, energy/transport costs, feedstock differentials, maintenance and taxes.

## Country checks

India's PPAC [plant-level crude processing](https://ppac.gov.in/production/crude-processing) and [product output](https://ppac.gov.in/production/petroleum-products) are more current than the selected JODI 2026 India rows. The US EIA's [weekly refinery survey methodology](https://www.eia.gov/petroleum/supply/weekly/pdf/wpsr-methodology.pdf) describes sampled weekly estimates and utilization. Brazil's [ANP open files](https://www.gov.br/anp/pt-br/centrais-de-conteudo/dados-abertos/processamento-de-petroleo-e-producao-de-derivados) provide monthly refinery-level data from 1990 in the current listing. UK [ET 3.12](https://www.gov.uk/government/statistics/oil-and-oil-products-section-3-energy-trends) gives monthly throughput/output. China [NBS](https://www.stats.gov.cn/english/PressRelease/202609/t20260916_1965338.html) publishes crude processed for the above-designated-size industry; Japan [METI](https://www.meti.go.jp/statistics/tyo/sekiyuka/) publishes monthly petroleum statistics. Preserve each country's industry and product boundary.

Read the [source catalogue](../source-catalogue.md) and [price ladder](../price-ladder.md) before choosing a paid refinery dataset.
