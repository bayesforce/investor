# Iron ore: sources and purchasing path

## Define the observation before the price

Iron ore is **not one deliverable metal grade**. Identify Fe content, fines/lump/pellet, moisture, impurities, dry metric tonne, port and freight basis. [Platts IODEX](https://www.spglobal.com/energy/en/pricing-benchmarks/assessments/metals/iron-ore-index-iodex-price-explained) is a physical CFR-China assessment. Its reference specification changed to **61% Fe effective 2 January 2026** ([methodology notice](https://www.spglobal.com/commodity-insights/en/pricing-benchmarks/our-methodology/subscriber-notes/070125-platts-to-update-iodex-quality-specifications-to-reflect-61-fe-effective-jan-2-2026)). A historical 62% Fe quote is not the same series without a documented splice. [SGX iron ore futures](https://www.sgx.com/research-education/derivatives) are contract prices with expiry and settlement methodology. Brazilian FOB cargo values and Chinese import unit values are different observations again.

## Ascending access ladder

| Cost/access | What to request | Time resolution, payload and limit |
| --- | --- | --- |
| **Free** | [World Bank monthly “Iron ore, cfr spot”](../evidence/world-bank-pink-sheet-metal-coverage.csv) | 803 observed months in one public workbook; printed `$/dmtu` unit must be preserved. This is monthly reference, not an OHLC bar or a guaranteed current 61% Fe assessment. |
| **Free recent futures file** | [SGX derivatives/settlement files](https://www.sgx.com/research-education/derivatives) | Past 60 trading days; next business day after 2 p.m. SGT, personal/noncommercial website use. Contract OHLC/settlement/volume/OI where offered. |
| **Free physical/quantity context** | [USGS MCS](https://www.usgs.gov/data/mineral-commodity-summaries-2026-data-release), [ANM Brazil](https://www.gov.br/anm/pt-br/assuntos/economia-mineral/plataformas-interativas/ptbr), [IBM India](https://ibm.gov.in/IBMPortal/pages/monthly-statistics-of-mineral-production---2026), [worldsteel](https://worldsteel.org/data/) | Annual/mixed mine tonnes, iron content, country/state output and monthly steel demand; no same-day seaborne grade assessment. |
| **Generic small API ($4.99–$5/month upward)** | MetalAPI/MetalpriceAPI industrial symbol; [Metals-API plan](https://metals-api.com/pricing) if symbol available | Generic `IRON`/iron-ore symbol needs **Fe %, delivery point, dry tonne and assessment method** verified. Without these, do not join it to IODEX or SGX. |
| **€740/year or €1,620/year** | [worldsteel paid Excel products](https://worldsteel.org/data/about-our-data/) | Annual history or monthly steel/iron context, respectively; **production, not iron-ore price**; internal-use restrictions. |
| **Quote/licence** | SGX longer futures history/live feed; Platts, Fastmarkets, Argus or CRU physical price assessments | Specify grade, location, time, data format, backfill, benchmark use and redistribution; no credible public universal live/unlimited list price. |

The [USGS production extract](../evidence/usgs-mcs2026-selected-production.csv) distinguishes **usable ore** from **contained iron**. [UN Comtrade](https://uncomtrade.org/docs/subscriptions/) can show ore and concentrate trade, but export values divided by tonnes mix grade, route and contract economics. [BGS](https://www.bgs.ac.uk/mineralsuk/statistics/world-mineral-statistics/world-mineral-statistics-data-download/) has a longer production route. [worldsteel](https://worldsteel.org/data/) gives steel-output demand context; its monthly paid data are not a live ore assessment.

**Initial Investor choice:** World Bank monthly benchmark for macro history; USGS/ANM/IBM and trade for flows; SGX recent EOD for research under its terms. Ask two PRAs for the exact grade/location assessment if a daily physical-price product is needed. [Full ladder](../price-ladder.md).
