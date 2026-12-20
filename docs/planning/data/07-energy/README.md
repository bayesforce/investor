# Energy: oil, gas, electricity and refining

Research snapshot: **19 December 2026**. This is folder 07 of the [Investor country-data plan](../README.md). It separates **oil extraction, gas production and storage, electricity generation and market prices, and refinery crude intake and petroleum-product output**. The aim is to know what a number measures, where it was reported, how quickly it appears, and whether Investor may store or display it.

## Read in this order

1. [Energy primer](energy-primer.md) defines physical flows, power-market prices, units, refinery outputs and common traps.
2. [Source catalogue](source-catalogue.md) maps international files, official agencies, grid operators, exchanges and vendors.
3. [Price ladder](price-ladder.md) moves from free files and APIs through published subscriptions to institutional contracts, with quotas and rights.
4. [Oil and refining](subjects/oil-and-refining.md), [natural gas and LNG](subjects/natural-gas-and-lng.md), and [electricity](subjects/electricity.md) give subject-specific collection routes.
5. [Country index](countries/README.md) links **199 country/economy pages**. India, the US, China, UK, Japan and Brazil have deeper national routes; all pages show measured data or explicit gaps.
6. [Data model](data-model.md), [free-first plan](free-first-collection-plan.md), and [coverage/method](coverage-and-method.md) guide implementation.

## What the downloaded free files establish

| File | Measured scope | What it cannot answer |
| --- | --- | --- |
| [World Bank Pink Sheet](evidence/world-bank-pink-sheet-energy-coverage.csv) | **9 monthly oil, coal and gas reference price series**, all through November 2026 in the downloaded workbook | Daily or minute bars, local hub prices, electricity prices or refinery throughput. |
| [Our World in Data energy extract](evidence/owid-energy-selected-latest.csv) | **2,076** latest nonblank country–metric rows across **191** of the 199 roster geographies, from 11 annual oil, gas and electricity measures | A petroleum volume, a current monthly reading or a commercial licence to every underlying third-party source. |
| [Ember monthly electricity extract](evidence/ember-monthly-electricity-selected-latest.csv) | **663** latest country–source rows across **87** roster geographies | Every grid zone, a live dispatch stream, or a wholesale electricity market price. |
| [JODI Oil extract](evidence/jodi-oil-2026-selected-latest.csv) | **477** latest nonblank selected oil/refinery flow rows across **71** roster geographies in the 2026 primary/secondary CSVs | A current value for each country or refinery-level output. |
| [JODI Gas extract](evidence/jodi-gas-selected-latest.csv) | **571** selected country–flow rows across **95** roster geographies in the downloaded world ZIP | Intraday hub prices, every national gas balance, or a guaranteed one-month lag. |

The free files go far for historical macro analysis. National sources add richer, faster and more local data: [EIA](https://www.eia.gov/opendata/) for the US, [PPAC](https://ppac.gov.in/production/crude-processing) and [CEA](https://www.cea.nic.in/divisionPage/530?lang=en) for India, [DESNZ](https://www.gov.uk/government/collections/energy-trends) and [Elexon](https://developer.data.elexon.co.uk/) for the UK, [ANP](https://www.gov.br/anp/pt-br/centrais-de-conteudo/dados-abertos/processamento-de-petroleo-e-producao-de-derivados) and [CCEE](https://dadosabertos.ccee.org.br/dataset/pld_horario) for Brazil, and market/grid operators elsewhere. A paid API is useful when it supplies a named missing series with the required latency and **rights to store and show it**.

Folder [06 commodities](../06-commodities/README.md) keeps broad cross-commodity reference-price comparisons. This folder is the detailed energy route, particularly the **physical supply chain and electricity system**. Collection/scheduling code belongs in **Investor**; database schemas and migrations belong in **bayesforce-data**.
