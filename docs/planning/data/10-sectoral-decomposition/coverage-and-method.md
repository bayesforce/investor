# Coverage, evidence and remaining validation

**Research snapshot: 19 December 2026.** The [WDI CSV](evidence/wdi-sector-baseline-latest.csv) is the only downloaded, country-by-country numeric evidence newly created for this folder. The other links are documented acquisition routes; they are not claims that every country or every latest industry cell has been ingested.

## Measured WDI extract

Twelve [World Bank WDI source-2](https://api.worldbank.org/v2/) series were queried for all available economies over **2000–2026**, then mapped to the **199-country/economy roster**. The CSV retains the latest non-null observation for each country–indicator, first/latest year within that query window, non-null year count, source last-update date and query URL. It has **2,275 rows** for **197** roster geographies; the source's last-update date was **16 December 2026**. An absent row means this sampled WDI query returned no non-null observation within the window, not that the activity is absent. The 199 roster comes from [folder 01](../01-real-economy-and-demographics/README.md).

The two roster entries with **no sampled WDI row** are **Holy See (`VAT`) and Taiwan (`TWN`)**. Their country pages remain in the index and point to other acquisition routes; zero is not imputed.

| Indicator family | Codes | Nonblank country rows |
| --- | --- | ---: |
| GDP at market prices | `NY.GDP.MKTP.CD` | 196 |
| Agriculture/forestry/fishing | `NV.AGR.TOTL.CD`, `.ZS` | 192 each |
| Industry including construction | `NV.IND.TOTL.CD`, `.ZS` | 194 each |
| Services | `NV.SRV.TOTL.CD`, `.ZS` | 192 each |
| Manufacturing (subset of industry) | `NV.IND.MANF.CD`, `.ZS` | 190 each |
| Modelled employment share, A/industry/services | `SL.AGR.EMPL.ZS`, `SL.IND.EMPL.ZS`, `SL.SRV.EMPL.ZS` | 181 each |

The last four GVA indicator codes are reported as share **of GDP**, not necessarily share of total GVA. Some WDI latest years differ **within a country**; a country page's latest columns therefore provide orientation, not a same-year national-accounts reconciliation. ILO employment shares are **modelled** estimates. For comparison, use a common year, source revision and a country’s actual activity breakdown. Source-published percentage precision is not economic certainty.

## What remains unmeasured here

- No complete national **A–U, two-digit or four-digit** value-added matrix has been downloaded for all six initial markets or the wider 199. Specific official routes are linked in each country page and the [source catalogue](source-catalogue.md).
- No cross-country establishment census, subnational business register, sector employment microdata, private-firm revenue universe or full company market-share matrix has been downloaded.
- NPCI MCC, UNIDO, ILOSTAT, national surveys and other specialist datasets are documented but have **not** been fetched into this folder. Their listed scope is from publisher documentation, not a measured country-cell count.
- API quotas, maximum response sizes, licences and long-term rights are unverified where the official page does not state them. An accessible page is not proof of a working bulk data export or product redistribution permission.
- There is no universal “quaternary share of GDP.” Theme mappings, product boundaries and company links remain a future, versioned research layer.

## Audit procedure for the next ingestion

Record request URL/parameters, retrieval time, HTTP result, file hash, observed row count, units, country/industry codes, earliest/latest nonblank reference periods, last release/revision and source flags. For each candidate country/activity, reconcile child GVA to the national published parent and document differences. Verify statistical territory, classification version and valuation before comparing across countries. Keep an evidence distinction between **downloaded observation**, **publisher-documented capability**, **third-party estimate** and **planned proxy**. [Data model](data-model.md) and [collection plan](free-first-collection-plan.md).
