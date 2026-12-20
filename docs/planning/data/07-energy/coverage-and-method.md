# Energy coverage, measurement and limits

Research snapshot: **19 December 2026**. “Measured” means the source file was downloaded and parsed. A source page or published API specification is a documented route, not a completed payload test. The [country index](countries/README.md) reports the latest **nonblank selected observation per source series**, which may be old; it does not imply that every listed country has current energy data.

## Downloaded files and measured results

| Source | Checked file and selection | Result in this folder |
| --- | --- | --- |
| [World Bank Pink Sheet monthly XLSX](https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/related/CMO-Historical-Data-Monthly.xlsx) | Energy category of the same 2 Dec 2026 workbook inventoried in folder 06 | [Nine series](evidence/world-bank-pink-sheet-energy-coverage.csv), all with nonblank November 2026 observations: crude average, Brent, Dubai, WTI, two coal and three gas/LNG references. |
| [OWID energy release, 10 Sep 2026](https://catalog.ourworldindata.org/garden/energy/2026-09-10/owid_energy/owid_energy.csv) | Complete 19,494-row, 130-column release; latest nonblank row for each of 11 selected annual variables and roster economy | [2,076 country–metric rows](evidence/owid-energy-selected-latest.csv) for **191 of 199** geographies. Latest year and history length are per metric. |
| [Ember global monthly generation CSV](https://files.ember-energy.org/public-downloads/generation/outputs/release_generation_monthly_global.csv) | 188,106 rows; latest selected generation, fuel, demand and net-import row per roster economy | [663 country–source rows](evidence/ember-monthly-electricity-selected-latest.csv) for **87 of 199** geographies. Ember's published monthly set is broader than this matched selection. |
| [JODI Oil primary and secondary annual CSVs](https://www.jodidata.org/oil/database/data-downloads.aspx) | 2026 primary **207,800** and secondary **374,754** data rows; selected production, refinery intake and refined-product-output flows in `KBD` | [477 selected country–flow rows](evidence/jodi-oil-2026-selected-latest.csv) for **71 of 199** geographies. This extract covers **2026 only**, even though JODI offers earlier annual CSVs from January 2002. |
| [JODI Gas world ZIP](https://www.jodidata.org/jodi-publisher/gas/31/GAS_world_NewFormat.zip) | World CSV of **319,331** data rows; selected `M3` production, trade, demand and stock flows | [571 selected country–flow rows](evidence/jodi-gas-selected-latest.csv) for **95 of 199** geographies, with some history back to January 2009. |
| [Country pages](countries/README.md) | Same 199-geography roster as folders 01–06; matched ISO and source names | **199 pages**. Six priority markets include specific national source and market routes. |

These counts describe **selected extracts**, not all columns, geographies or historical observations in the upstream datasets. An unrepresented roster economy may still have national data. A missing country or flow is **unknown**, not zero.

## Reproduction and crosswalk

1. Use the country/economy roster from folder 06 and identifiers from folder 01. Match OWID/Ember ISO3 and JODI ISO2 to that roster. Preserve each publisher's geographic label separately; Hong Kong SAR, Macao SAR, Kosovo and Taiwan need explicit source crosswalks where supplied.
2. For annual OWID and monthly Ember, select the last nonblank point **per country and metric**. For oil, select the last nonblank **2026** point per country, product and flow in the primary/secondary annual CSVs. For gas, select the last nonblank world-file point per country and flow in the `M3` unit. Do not replace an older selected point with the current date.
3. Retain raw units and assessment flags. JODI Oil `KBD` means thousand barrels per day; JODI Gas `M3` means million cubic metres. The [JODI Oil item guide](https://www.jodidata.org/_resources/files/downloads/oil-data/jodi-oil-wdb-item-names-ver2017.pdf) and [Gas item guide](https://jodidata.org/_resources/files/downloads/gas-data/jodi-gas-wdb-short--long-names-ver2018.pdf) map flow codes. White/assessment-code-3 observations are [not assessed](https://www.jodidata.org/_resources/files/downloads/manuals/jodi-gas-manual.pdf); they are not validated zeroes.
4. Publish the compact evidence CSVs alongside the planning pages. For production acquisition, retain complete raw files and content hashes so revisions and crosswalk changes can be audited. The temporary downloaded raw files used for this research are not packaged in this folder.

## Important interpretation limits

- **Annual versus monthly:** OWID annual energy-equivalent oil/gas production cannot be directly compared to a JODI monthly volume without conversion factors and matching scope. Electricity TWh/month is energy, whereas a grid-price value is money per MWh or kWh.
- **Nonblank history:** The OWID country pages show the first and last nonblank years and count, including source-filled zero years. An early zero is a source value, not proof that production was directly measured in that year. Use the underlying series metadata before interpreting long-run onset dates.
- **Refinery flow versus fuel supply:** `REFINOBS` is primary refinery input in the selected JODI series; `REFGROUT` is refined-product output. Output can exceed input in volume terms due to processing gain and blending. Production, imports, stocks and deliveries remain separate.
- **Source assessment:** India's selected March 2026 JODI Oil totals show zero for total primary production and refinery intake while its crude-production and refined-output rows are positive. All have assessment code 3. This is a source inconsistency, not evidence that India had no refinery activity. The [PPAC national release](https://ppac.gov.in/production/crude-processing) is the operational follow-up.
- **Latest value is not freshness:** The selected Brazil JODI Gas LNG-import row ends in 2011 and a gross-deliveries row ends in 2015. A country page labels those dates. Do not promote them into a current status tile.
- **Geography:** A European bidding zone, British GB balancing area, Brazilian submarket, Indian day-ahead market and a national annual total are different boundaries. Document any mapping before aggregation.
- **Market instruments:** A World Bank Brent monthly reference price, CME/ICE futures settlement, and an assessed physical crude grade do not represent the same contract or delivery basis. A retail electricity tariff is not a day-ahead wholesale clearing price.
- **Rights:** Publicly downloadable data, third-party data republished by OWID, free API access, internal-use paid subscription and commercial user display have different permissions. Verify the relevant licence and source entitlement before product use.

## Documented routes still requiring exact payload checks

The [source catalogue](source-catalogue.md) lists EIA, PPAC, CEA, Elexon, DESNZ, ANP, ONS, CCEE, JEPX, NBS, Eurostat, ENTSO-E, GIE and commercial feeds from their publisher documentation. We did not authenticate every endpoint, download every national file, test every historical page, check every exchange symbol, establish every country release lag, or obtain an institutional redistribution quote. Their stated API limits and prices in the [ladder](price-ladder.md) should be reconfirmed at implementation or purchase time. A website that shows a 15-minute market price does not establish a supported machine API or the right to redistribute it.
